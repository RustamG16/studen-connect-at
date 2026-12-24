/** The default adapter: everything lives in this browser ("saved on this device (demo)"). */
import { sampleFlats, samplePosts, sampleProfiles } from "../sample";
import type {
  Block, Flat, Group, Like, Post, Report, RoommateProfile, ServiceRequest, Tracker, UserAccount, Role,
} from "../types";
import { SignInRequired, type DataStore } from "./api";
import { assertListing, assertPost, assertProfile, filterDeck, filterFlats, groupView, newId, withoutContact } from "./shared";

const P = "c4s.v2.";
export const SESSION_KEY = "user";

function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(P + key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
const write = (key: string, value: unknown) => window.localStorage.setItem(P + key, JSON.stringify(value));
const drop = (key: string) => window.localStorage.removeItem(P + key);

interface Session {
  id: string;
  email: string;
  name?: string;
}
function session(): Session | null {
  try {
    return JSON.parse(window.localStorage.getItem(SESSION_KEY) ?? "null");
  } catch {
    return null;
  }
}
function me(): Session {
  const user = session();
  if (!user) throw new SignInRequired();
  return user;
}
const mine = (name: string, uid = me().id) => `u.${uid}.${name}`;

/* Flats and posts are seeded once from the sample data so that realtor edits stick. */
function flats(): Flat[] {
  const stored = read<Flat[] | null>("flats", null);
  /* Examples seeded before they had pictures get them now. */
  if (stored) return stored.map((f) => (f.isExample && !f.photos.length ? { ...f, photos: sampleFlats.find((s) => s.id === f.id)?.photos ?? [] } : f));
  write("flats", sampleFlats);
  return [...sampleFlats];
}
function posts(): Post[] {
  const stored = read<Post[] | null>("posts", null);
  if (stored) return stored;
  write("posts", samplePosts);
  return [...samplePosts];
}

const myProfile = () => {
  const user = session();
  return user ? read<RoommateProfile | null>(mine("profile", user.id), null) : null;
};
const swipes = () => (session() ? read<Like[]>(mine("swipes"), []) : []);
const blocks = () => (session() ? read<Block[]>(mine("blocks"), []) : []);
const trackers = () => (session() ? read<Tracker[]>(mine("trackers"), []) : []);
const blockedIds = () => new Set(blocks().map((b) => b.profileId));
const findProfile = (id: string) => sampleProfiles.find((p) => p.id === id) ?? null;

function account(): UserAccount {
  const user = me();
  const stored = read<Partial<UserAccount>>(mine("account"), {});
  return { id: user.id, email: user.email, name: user.name ?? user.email.split("@")[0], role: (read<Role>("role", "student")), ...stored };
}

function selfAsMember(): RoommateProfile {
  return myProfile() ?? { id: me().id, name: account().name, isAdult: true, hidden: true, isExample: false };
}

function viewOf(group: Group) {
  const others = group.memberIds.filter((id) => id !== me().id && !blockedIds().has(id));
  return groupView(group, [selfAsMember(), ...others.map(findProfile).filter((p): p is RoommateProfile => !!p)].map(withoutContact));
}

function currentGroup(): Group {
  return read<Group | null>(mine("group"), null) ?? { id: newId(), ownerId: me().id, name: "My group", memberIds: [me().id], flatIds: [] };
}
function saveGroup(group: Group) {
  write(mine("group"), group);
  return viewOf(group);
}

function updateTracker(id: string, stepId: string, doneAt: string | null, byApp = false): Tracker {
  const all = trackers();
  const tracker = all.find((t) => t.id === id);
  if (!tracker) throw new Error("tracker-not-found");
  tracker.steps = tracker.steps.map((s) => (s.id === stepId ? { ...s, doneAt, tickedByApp: byApp } : s));
  write(mine("trackers"), all);
  return tracker;
}

export const localStore: DataStore = {
  flats: {
    async list(filters) {
      return filterFlats(flats(), filters);
    },
    async get(id) {
      return flats().find((f) => f.id === id) ?? null;
    },
    async create(input) {
      const user = me();
      assertListing(input);
      const flat: Flat = { ...input, id: newId(), ownerId: user.id, isExample: false, createdAt: new Date().toISOString() };
      write("flats", [flat, ...flats()]);
      return flat;
    },
    async update(id, patch) {
      const user = me();
      const all = flats();
      const index = all.findIndex((f) => f.id === id && f.ownerId === user.id);
      if (index < 0) throw new Error("flat-not-yours");
      const next = { ...all[index], ...patch };
      assertListing(next);
      all[index] = next;
      write("flats", all);
      return next;
    },
    async remove(id) {
      const user = me();
      write("flats", flats().filter((f) => !(f.id === id && f.ownerId === user.id)));
    },
  },
  posts: {
    async list(filters) {
      return posts()
        .filter((p) => !filters?.ownerId || p.ownerId === filters.ownerId)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    },
    async get(id) {
      return posts().find((p) => p.id === id) ?? null;
    },
    async create(input) {
      const user = me();
      assertPost(input);
      const post: Post = { ...input, id: newId(), ownerId: user.id, isExample: false, createdAt: new Date().toISOString() };
      write("posts", [post, ...posts()]);
      return post;
    },
    async update(id, patch) {
      const user = me();
      const all = posts();
      const index = all.findIndex((p) => p.id === id && p.ownerId === user.id);
      if (index < 0) throw new Error("post-not-yours");
      const next = { ...all[index], ...patch };
      assertPost(next);
      all[index] = next;
      write("posts", all);
      return next;
    },
    async remove(id) {
      const user = me();
      write("posts", posts().filter((p) => !(p.id === id && p.ownerId === user.id)));
    },
  },
  saved: {
    async list() {
      return session() ? read<string[]>(mine("saved"), []) : [];
    },
    async toggle(flatId) {
      const list = read<string[]>(mine("saved"), []);
      const has = list.includes(flatId);
      write(mine("saved"), has ? list.filter((id) => id !== flatId) : [...list, flatId]);
      return !has;
    },
  },
  profiles: {
    async mine() {
      return myProfile();
    },
    async get(id) {
      if (id === session()?.id) return myProfile();
      const profile = findProfile(id);
      return profile && withoutContact(profile);
    },
    async save(patch) {
      const user = me();
      const current = myProfile() ?? { id: user.id, name: account().name, isAdult: false, hidden: false, isExample: false };
      const next: RoommateProfile = { ...current, ...patch, id: user.id };
      assertProfile(next, myProfile());
      write(mine("profile"), next);
      return next;
    },
    async setHidden(hidden) {
      const current = myProfile();
      if (current) write(mine("profile"), { ...current, hidden });
    },
    async remove() {
      drop(mine("profile"));
      drop(mine("swipes"));
    },
  },
  deck: {
    async list(filters) {
      const seen = new Set(swipes().map((s) => s.to));
      const blocked = blockedIds();
      return filterDeck(sampleProfiles, filters).filter((p) => !seen.has(p.id) && !blocked.has(p.id)).map(withoutContact);
    },
    async like(profileId) {
      const uid = me().id;
      const createdAt = new Date().toISOString();
      write(mine("swipes"), [...swipes().filter((s) => s.to !== profileId), { from: uid, to: profileId, liked: true, createdAt }]);
      const match = findProfile(profileId)?.likesBack ? { id: `m-${profileId}`, profileId, createdAt } : null;
      return { match };
    },
    async pass(profileId) {
      const uid = me().id;
      write(mine("swipes"), [...swipes().filter((s) => s.to !== profileId), { from: uid, to: profileId, liked: false, createdAt: new Date().toISOString() }]);
    },
    async undo() {
      const all = swipes();
      const last = all.pop();
      if (!last) return null;
      write(mine("swipes"), all);
      return last.to;
    },
  },
  matches: {
    async list() {
      const blocked = blockedIds();
      return swipes()
        .filter((s) => s.liked && !blocked.has(s.to))
        .flatMap((s) => {
          const profile = findProfile(s.to);
          return profile?.likesBack ? [{ match: { id: `m-${s.to}`, profileId: s.to, createdAt: s.createdAt }, profile }] : [];
        })
        .reverse();
    },
  },
  groups: {
    async mine() {
      if (!session()) return null;
      const group = read<Group | null>(mine("group"), null);
      return group ? viewOf(group) : null;
    },
    async create(name) {
      if (name) assertProfile({ name }, null);
      const group = currentGroup();
      if (name) group.name = name;
      return saveGroup(group);
    },
    async addMember(profileId) {
      const group = currentGroup();
      if (!group.memberIds.includes(profileId)) group.memberIds.push(profileId);
      return saveGroup(group);
    },
    async removeMember(profileId) {
      const group = currentGroup();
      group.memberIds = group.memberIds.filter((id) => id !== profileId);
      return saveGroup(group);
    },
    async leave() {
      drop(mine("group"));
    },
    async addFlat(flatId) {
      const group = currentGroup();
      if (!group.flatIds.includes(flatId)) group.flatIds.push(flatId);
      return saveGroup(group);
    },
    async removeFlat(flatId) {
      const group = currentGroup();
      group.flatIds = group.flatIds.filter((id) => id !== flatId);
      return saveGroup(group);
    },
  },
  reports: {
    async add(input) {
      me();
      const report: Report = { ...input, id: newId(), createdAt: new Date().toISOString() };
      write("reports", [...read<Report[]>("reports", []), report]);
      return report;
    },
    async list() {
      return read<Report[]>("reports", []);
    },
  },
  blocks: {
    async list() {
      return blocks();
    },
    async add(profileId) {
      me();
      if (!blockedIds().has(profileId)) write(mine("blocks"), [...blocks(), { profileId, createdAt: new Date().toISOString() }]);
    },
    async remove(profileId) {
      me();
      write(mine("blocks"), blocks().filter((b) => b.profileId !== profileId));
    },
  },
  trackers: {
    async list() {
      return trackers();
    },
    async add(input) {
      me();
      const existing = trackers().find((t) => t.kind === input.kind && t.refId === input.refId);
      if (existing) return existing;
      const tracker: Tracker = { ...input, id: newId(), createdAt: new Date().toISOString(), steps: input.steps.map((s) => ({ ...s, doneAt: null })) };
      write(mine("trackers"), [...trackers(), tracker]);
      return tracker;
    },
    async tick(id, stepId, byApp) {
      return updateTracker(id, stepId, new Date().toISOString(), byApp);
    },
    async untick(id, stepId) {
      return updateTracker(id, stepId, null);
    },
    async remove(id) {
      me();
      write(mine("trackers"), trackers().filter((t) => t.id !== id));
    },
  },
  checklist: {
    async all() {
      return session() ? read<Record<string, boolean>>(mine("checklist"), {}) : {};
    },
    async set(itemId, done) {
      write(mine("checklist"), { ...read<Record<string, boolean>>(mine("checklist"), {}), [itemId]: done });
    },
  },
  services: {
    async list() {
      return session() ? read<ServiceRequest[]>(mine("services"), []) : [];
    },
    async add(serviceId) {
      me();
      const all = read<ServiceRequest[]>(mine("services"), []);
      const existing = all.find((r) => r.serviceId === serviceId);
      if (existing) return existing;
      const request: ServiceRequest = { id: newId(), serviceId, status: "email-opened", createdAt: new Date().toISOString() };
      write(mine("services"), [...all, request]);
      return request;
    },
    async remove(id) {
      write(mine("services"), read<ServiceRequest[]>(mine("services"), []).filter((r) => r.id !== id));
    },
  },
  account: {
    async get() {
      return session() ? account() : null;
    },
    async save(patch) {
      const user = me();
      if (patch.name) assertProfile({ name: patch.name }, { name: account().name });
      const next = { ...account(), ...patch };
      write(mine("account"), next);
      if (patch.name) {
        window.localStorage.setItem(SESSION_KEY, JSON.stringify({ ...user, name: patch.name }));
        const profile = myProfile();
        if (profile) write(mine("profile"), { ...profile, name: patch.name });
      }
      return next;
    },
    async deleteAccount() {
      const uid = me().id;
      write("flats", flats().filter((f) => f.ownerId !== uid));
      write("posts", posts().filter((p) => p.ownerId !== uid));
      const prefix = `${P}u.${uid}.`;
      Object.keys(window.localStorage)
        .filter((key) => key.startsWith(prefix))
        .forEach((key) => window.localStorage.removeItem(key));
    },
  },
};
