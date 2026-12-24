/**
 * The same interface on Supabase (schema: supabase/schema.sql). Used only when both VITE_SUPABASE_* keys exist.
 * The invented examples are merged in, read-only and badged, so an empty test database is not an empty site.
 * Not run against a real project yet.
 */
import { sampleFlats, samplePosts, sampleProfiles } from "../sample";
import type { Flat, Group, Post, Report, RoommateProfile, Role, ServiceRequest, Tracker, UserAccount, MatchView } from "../types";
import { SignInRequired, type DataStore } from "./api";
import { assertListing, assertPost, assertProfile, filterDeck, filterFlats, groupView, newId, withoutContact } from "./shared";
import { supabase } from "./supabaseClient";

const BUCKET = "photos";
const db = () => supabase!;

async function sessionUser() {
  const { data } = await db().auth.getSession();
  return data.session?.user ?? null;
}
async function uid(): Promise<string> {
  const user = await sessionUser();
  if (!user) throw new SignInRequired();
  return user.id;
}
function check<T>(result: { data: T; error: { message: string } | null }): T {
  if (result.error) throw new Error(result.error.message);
  return result.data;
}

interface DocRow {
  id: string;
  owner_id: string;
  data: Record<string, unknown>;
  created_at: string;
}
const toFlat = (r: DocRow) => ({ ...(r.data as object), id: r.id, ownerId: r.owner_id, createdAt: r.created_at, isExample: false }) as Flat;
const toPost = (r: DocRow) => ({ ...(r.data as object), id: r.id, ownerId: r.owner_id, createdAt: r.created_at, isExample: false }) as Post;

async function allFlats(): Promise<Flat[]> {
  const rows = (await sessionUser()) ? check(await db().from("flats").select("*")) : [];
  return [...(rows as DocRow[]).map(toFlat), ...sampleFlats];
}
async function allPosts(): Promise<Post[]> {
  const rows = (await sessionUser()) ? check(await db().from("posts").select("*")) : [];
  return [...(rows as DocRow[]).map(toPost), ...samplePosts];
}

/* Photos are stored as "storage:<path>" and signed when read. */
async function signed(profile: RoommateProfile): Promise<RoommateProfile> {
  if (!profile.photo?.startsWith("storage:")) return profile;
  const { data } = await db().storage.from(BUCKET).createSignedUrl(profile.photo.slice(8), 3600);
  return { ...profile, photo: data?.signedUrl };
}
interface ProfileRow {
  user_id: string;
  hidden: boolean;
  data: Record<string, unknown>;
}
const toProfile = (r: ProfileRow) => ({ ...(r.data as object), id: r.user_id, hidden: r.hidden, isExample: false }) as RoommateProfile;

async function rawProfile(id: string): Promise<RoommateProfile | null> {
  const row = check(await db().from("roommate_profiles").select("*").eq("user_id", id).maybeSingle()) as ProfileRow | null;
  return row ? toProfile(row) : null;
}
async function findProfile(id: string): Promise<RoommateProfile | null> {
  const sample = sampleProfiles.find((p) => p.id === id);
  if (sample) return sample;
  const profile = await rawProfile(id);
  return profile ? signed(profile) : null;
}

/* Contacts live in their own table: row-level security gives them to the owner and to matches only. */
async function contactOf(id: string): Promise<string | undefined> {
  const row = check(await db().from("roommate_contacts").select("contact").eq("user_id", id).maybeSingle()) as { contact: string } | null;
  return row?.contact;
}

interface SwipeRow {
  target_id: string;
  liked: boolean;
  created_at: string;
}
async function swipes(): Promise<SwipeRow[]> {
  return check(await db().from("swipes").select("*").eq("user_id", await uid()).order("created_at")) as SwipeRow[];
}
async function blockedIds(): Promise<Set<string>> {
  const rows = check(await db().from("blocks").select("profile_id").eq("user_id", await uid())) as { profile_id: string }[];
  return new Set(rows.map((r) => r.profile_id));
}
async function swipe(profileId: string, liked: boolean) {
  check(await db().from("swipes").upsert({ user_id: await uid(), target_id: profileId, liked, created_at: new Date().toISOString() }));
}
async function matchRows(): Promise<{ user_a: string; user_b: string; created_at: string }[]> {
  return check(await db().from("matches").select("*")) as { user_a: string; user_b: string; created_at: string }[];
}

interface GroupRow {
  id: string;
  owner_id: string;
  name: string;
  member_ids: string[];
  flat_ids: string[];
}
const toGroup = (r: GroupRow): Group => ({ id: r.id, ownerId: r.owner_id, name: r.name, memberIds: r.member_ids, flatIds: r.flat_ids });

async function myGroup(): Promise<Group | null> {
  const id = await uid();
  const rows = check(await db().from("groups").select("*")) as GroupRow[];
  const row = rows.find((r) => r.owner_id === id) ?? rows.find((r) => r.member_ids.includes(id));
  return row ? toGroup(row) : null;
}
async function viewOf(group: Group) {
  const id = await uid();
  const blocked = await blockedIds();
  const self = (await rawProfile(id)) ?? { id, name: (await account()).name, isAdult: true, hidden: true, isExample: false };
  const others = await Promise.all(group.memberIds.filter((m) => m !== id && !blocked.has(m)).map(findProfile));
  return groupView(group, [await signed(self), ...others.filter((p): p is RoommateProfile => !!p)].map(withoutContact));
}
async function changeGroup(change: (group: Group) => void) {
  const id = await uid();
  const group = (await myGroup()) ?? { id: newId(), ownerId: id, name: "My group", memberIds: [id], flatIds: [] };
  if (group.ownerId !== id) throw new Error("only-the-group-owner-can-change-it");
  change(group);
  check(await db().from("groups").upsert({ id: group.id, owner_id: group.ownerId, name: group.name, member_ids: group.memberIds, flat_ids: group.flatIds }));
  return viewOf(group);
}

async function account(): Promise<UserAccount> {
  const user = await sessionUser();
  if (!user) throw new SignInRequired();
  const row = check(await db().from("accounts").select("*").eq("id", user.id).maybeSingle()) as
    | { name: string; role: Role; city: UserAccount["city"] | null; university: string | null }
    | null;
  return {
    id: user.id,
    email: user.email ?? "",
    name: row?.name ?? (user.user_metadata?.name as string | undefined) ?? (user.email ?? "").split("@")[0],
    role: row?.role ?? "student",
    city: row?.city ?? undefined,
    university: row?.university ?? undefined,
  };
}

async function userRows<T>(table: "trackers" | "service_requests"): Promise<T[]> {
  if (!(await sessionUser())) return [];
  const rows = check(await db().from(table).select("id,data").eq("user_id", await uid()).order("created_at")) as { id: string; data: object }[];
  return rows.map((r) => ({ ...r.data, id: r.id }) as T);
}
async function updateTracker(id: string, stepId: string, doneAt: string | null, byApp = false): Promise<Tracker> {
  const tracker = (await userRows<Tracker>("trackers")).find((t) => t.id === id);
  if (!tracker) throw new Error("tracker-not-found");
  tracker.steps = tracker.steps.map((s) => (s.id === stepId ? { ...s, doneAt, tickedByApp: byApp } : s));
  check(await db().from("trackers").update({ data: tracker }).eq("id", id));
  return tracker;
}

async function removePhotos(id: string) {
  const { data } = await db().storage.from(BUCKET).list(id);
  if (data?.length) await db().storage.from(BUCKET).remove(data.map((f) => `${id}/${f.name}`));
}

export const supabaseStore: DataStore = {
  flats: {
    async list(filters) {
      return filterFlats(await allFlats(), filters);
    },
    async get(id) {
      return (await allFlats()).find((f) => f.id === id) ?? null;
    },
    async create(input) {
      const owner = await uid();
      assertListing(input);
      return toFlat(check(await db().from("flats").insert({ owner_id: owner, data: input }).select().single()) as DocRow);
    },
    async update(id, patch) {
      const current = await this.get(id);
      if (!current || current.ownerId !== (await uid())) throw new Error("flat-not-yours");
      const { id: _id, ownerId: _o, createdAt: _c, isExample: _e, ...rest } = current;
      const data = { ...rest, ...patch };
      assertListing(data);
      return toFlat(check(await db().from("flats").update({ data }).eq("id", id).select().single()) as DocRow);
    },
    async remove(id) {
      check(await db().from("flats").delete().eq("id", id).eq("owner_id", await uid()));
    },
  },
  posts: {
    async list(filters) {
      return (await allPosts())
        .filter((p) => !filters?.ownerId || p.ownerId === filters.ownerId)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    },
    async get(id) {
      return (await allPosts()).find((p) => p.id === id) ?? null;
    },
    async create(input) {
      const owner = await uid();
      assertPost(input);
      return toPost(check(await db().from("posts").insert({ owner_id: owner, data: input }).select().single()) as DocRow);
    },
    async update(id, patch) {
      const current = await this.get(id);
      if (!current || current.ownerId !== (await uid())) throw new Error("post-not-yours");
      const data = { title: current.title, body: current.body, flatIds: current.flatIds, authorName: current.authorName, ...patch };
      assertPost(data);
      return toPost(check(await db().from("posts").update({ data }).eq("id", id).select().single()) as DocRow);
    },
    async remove(id) {
      check(await db().from("posts").delete().eq("id", id).eq("owner_id", await uid()));
    },
  },
  saved: {
    async list() {
      if (!(await sessionUser())) return [];
      const rows = check(await db().from("saved_flats").select("flat_id").eq("user_id", await uid())) as { flat_id: string }[];
      return rows.map((r) => r.flat_id);
    },
    async toggle(flatId) {
      const user_id = await uid();
      if ((await this.list()).includes(flatId)) {
        check(await db().from("saved_flats").delete().eq("user_id", user_id).eq("flat_id", flatId));
        return false;
      }
      check(await db().from("saved_flats").insert({ user_id, flat_id: flatId }));
      return true;
    },
  },
  profiles: {
    async mine() {
      if (!(await sessionUser())) return null;
      const id = await uid();
      const profile = await rawProfile(id);
      return profile ? { ...(await signed(profile)), contact: await contactOf(id) } : null;
    },
    async get(id) {
      const profile = await findProfile(id);
      return profile && withoutContact(profile);
    },
    async save(patch) {
      const id = await uid();
      const stored = await rawProfile(id);
      const current = stored ?? { id, name: (await account()).name, isAdult: false, hidden: false, isExample: false };
      const next: RoommateProfile = { ...current, ...patch, id };
      assertProfile(next, stored);
      // A signed URL coming back from the form means "unchanged".
      if (patch.photo?.startsWith("http")) next.photo = current.photo;
      if (patch.photo?.startsWith("data:")) {
        await removePhotos(id);
        const path = `${id}/profile-${Date.now()}.jpg`;
        const blob = await (await fetch(patch.photo)).blob();
        check(await db().storage.from(BUCKET).upload(path, blob, { contentType: "image/jpeg" }));
        next.photo = `storage:${path}`;
      }
      if ("photo" in patch && !patch.photo) {
        await removePhotos(id);
        next.photo = undefined;
      }
      const { id: _id, hidden, isExample: _e, contact, ...data } = next;
      check(await db().from("roommate_profiles").upsert({ user_id: id, hidden, data }));
      if ("contact" in patch) {
        if (contact) check(await db().from("roommate_contacts").upsert({ user_id: id, contact }));
        else check(await db().from("roommate_contacts").delete().eq("user_id", id));
      }
      return signed(next);
    },
    async setHidden(hidden) {
      check(await db().from("roommate_profiles").update({ hidden }).eq("user_id", await uid()));
    },
    async remove() {
      const id = await uid();
      await removePhotos(id);
      check(await db().from("roommate_profiles").delete().eq("user_id", id));
      check(await db().from("roommate_contacts").delete().eq("user_id", id));
      check(await db().from("swipes").delete().eq("user_id", id));
    },
  },
  deck: {
    async list(filters) {
      const id = await uid();
      const seen = new Set((await swipes()).map((s) => s.target_id));
      const blocked = await blockedIds();
      const rows = check(await db().from("roommate_profiles").select("*").neq("user_id", id).eq("hidden", false)) as ProfileRow[];
      const open = filterDeck([...rows.map(toProfile), ...sampleProfiles], filters).filter((p) => !seen.has(p.id) && !blocked.has(p.id));
      return Promise.all(open.map(withoutContact).map(signed));
    },
    async like(profileId) {
      await swipe(profileId, true);
      const createdAt = new Date().toISOString();
      const sample = sampleProfiles.find((p) => p.id === profileId);
      const matched = sample ? sample.likesBack : (await matchRows()).some((m) => m.user_a === profileId || m.user_b === profileId);
      return { match: matched ? { id: `m-${profileId}`, profileId, createdAt } : null };
    },
    async pass(profileId) {
      await swipe(profileId, false);
    },
    async undo() {
      const last = (await swipes()).pop();
      if (!last) return null;
      check(await db().from("swipes").delete().eq("user_id", await uid()).eq("target_id", last.target_id));
      return last.target_id;
    },
  },
  matches: {
    async list() {
      const id = await uid();
      const blocked = await blockedIds();
      const real = (await matchRows()).map((m) => ({ profileId: m.user_a === id ? m.user_b : m.user_a, createdAt: m.created_at }));
      const examples = (await swipes())
        .filter((s) => s.liked && sampleProfiles.some((p) => p.id === s.target_id && p.likesBack))
        .map((s) => ({ profileId: s.target_id, createdAt: s.created_at }));
      const views = await Promise.all(
        [...real, ...examples]
          .filter((m) => !blocked.has(m.profileId))
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
          .map(async (m) => {
            const found = await findProfile(m.profileId);
            const profile = found && !found.isExample ? { ...found, contact: await contactOf(m.profileId) } : found;
            return profile ? ({ match: { id: `m-${m.profileId}`, ...m }, profile } as MatchView) : null;
          }),
      );
      return views.filter((v): v is MatchView => !!v);
    },
  },
  groups: {
    async mine() {
      if (!(await sessionUser())) return null;
      const group = await myGroup();
      return group ? viewOf(group) : null;
    },
    async create(name) {
      if (name) assertProfile({ name }, null);
      return changeGroup((g) => {
        if (name) g.name = name;
      });
    },
    async addMember(profileId) {
      return changeGroup((g) => {
        if (!g.memberIds.includes(profileId)) g.memberIds.push(profileId);
      });
    },
    async removeMember(profileId) {
      return changeGroup((g) => {
        g.memberIds = g.memberIds.filter((m) => m !== profileId);
      });
    },
    async leave() {
      const group = await myGroup();
      if (!group) return;
      if (group.ownerId === (await uid())) check(await db().from("groups").delete().eq("id", group.id));
      else check(await db().rpc("leave_group", { group_id: group.id }));
    },
    async addFlat(flatId) {
      return changeGroup((g) => {
        if (!g.flatIds.includes(flatId)) g.flatIds.push(flatId);
      });
    },
    async removeFlat(flatId) {
      return changeGroup((g) => {
        g.flatIds = g.flatIds.filter((f) => f !== flatId);
      });
    },
  },
  reports: {
    async add(input) {
      const report: Report = { ...input, id: newId(), createdAt: new Date().toISOString() };
      check(await db().from("reports").insert({ id: report.id, user_id: await uid(), data: report }));
      return report;
    },
    async list() {
      if (!(await sessionUser())) return [];
      const rows = check(await db().from("reports").select("data").eq("user_id", await uid())) as { data: Report }[];
      return rows.map((r) => r.data);
    },
  },
  blocks: {
    async list() {
      if (!(await sessionUser())) return [];
      const rows = check(await db().from("blocks").select("*").eq("user_id", await uid())) as { profile_id: string; created_at: string }[];
      return rows.map((r) => ({ profileId: r.profile_id, createdAt: r.created_at }));
    },
    async add(profileId) {
      check(await db().from("blocks").upsert({ user_id: await uid(), profile_id: profileId }));
    },
    async remove(profileId) {
      check(await db().from("blocks").delete().eq("user_id", await uid()).eq("profile_id", profileId));
    },
  },
  trackers: {
    list: () => userRows<Tracker>("trackers"),
    async add(input) {
      const user_id = await uid();
      const existing = (await userRows<Tracker>("trackers")).find((t) => t.kind === input.kind && t.refId === input.refId);
      if (existing) return existing;
      const tracker: Tracker = { ...input, id: newId(), createdAt: new Date().toISOString(), steps: input.steps.map((s) => ({ ...s, doneAt: null })) };
      check(await db().from("trackers").insert({ id: tracker.id, user_id, data: tracker }));
      return tracker;
    },
    tick: (id, stepId, byApp) => updateTracker(id, stepId, new Date().toISOString(), byApp),
    untick: (id, stepId) => updateTracker(id, stepId, null),
    async remove(id) {
      check(await db().from("trackers").delete().eq("id", id).eq("user_id", await uid()));
    },
  },
  checklist: {
    async all() {
      if (!(await sessionUser())) return {};
      const rows = check(await db().from("checklist").select("item_id,done").eq("user_id", await uid())) as { item_id: string; done: boolean }[];
      return Object.fromEntries(rows.map((r) => [r.item_id, r.done]));
    },
    async set(itemId, done) {
      check(await db().from("checklist").upsert({ user_id: await uid(), item_id: itemId, done }));
    },
  },
  services: {
    list: () => userRows<ServiceRequest>("service_requests"),
    async add(serviceId) {
      const user_id = await uid();
      const existing = (await userRows<ServiceRequest>("service_requests")).find((r) => r.serviceId === serviceId);
      if (existing) return existing;
      const request: ServiceRequest = { id: newId(), serviceId, status: "email-opened", createdAt: new Date().toISOString() };
      check(await db().from("service_requests").insert({ id: request.id, user_id, data: request }));
      return request;
    },
    async remove(id) {
      check(await db().from("service_requests").delete().eq("id", id).eq("user_id", await uid()));
    },
  },
  account: {
    async get() {
      return (await sessionUser()) ? account() : null;
    },
    async save(patch) {
      const current = await account();
      if (patch.name) assertProfile({ name: patch.name }, { name: current.name });
      const next = { ...current, ...patch };
      check(await db().from("accounts").upsert({ id: next.id, name: next.name, role: next.role, city: next.city ?? null, university: next.university ?? null }));
      if (patch.name) {
        const profile = await rawProfile(next.id);
        if (profile) await supabaseStore.profiles.save({ name: patch.name });
      }
      return next;
    },
    async deleteAccount() {
      await removePhotos(await uid());
      check(await db().rpc("delete_my_account"));
    },
  },
};
