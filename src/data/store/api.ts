/** The one interface both adapters implement. Pages use it through useStore() from ./index. */
import type {
  Block, City, Flat, FlatInput, GroupView, MatchView, Post, PostInput, Report, RoommateProfile,
  ServiceRequest, Tracker, NewTracker, UserAccount, Match,
} from "../types";

export interface FlatFilters {
  /** Searches title, district, city and description. */
  q?: string;
  city?: City;
  /** Rent plus running costs, per month. */
  maxTotal?: number;
  /** Minimum number of rooms. */
  rooms?: number;
  /** ISO date: available on or before. */
  moveInBy?: string;
  firstHere?: boolean;
  ownerId?: string;
  sort?: "newest" | "rent-asc" | "rent-desc";
}

export interface DeckFilters {
  city?: City;
  maxBudget?: number;
  minBudget?: number;
}

export type ProfilePatch = Partial<Omit<RoommateProfile, "id" | "isExample" | "likesBack">>;

export interface DataStore {
  flats: {
    list(filters?: FlatFilters): Promise<Flat[]>;
    get(id: string): Promise<Flat | null>;
    /** Throws ListingError when the listing fails the wording or energy check. */
    create(input: FlatInput): Promise<Flat>;
    update(id: string, patch: Partial<FlatInput>): Promise<Flat>;
    remove(id: string): Promise<void>;
  };
  posts: {
    list(filters?: { ownerId?: string }): Promise<Post[]>;
    get(id: string): Promise<Post | null>;
    create(input: PostInput): Promise<Post>;
    update(id: string, patch: Partial<PostInput>): Promise<Post>;
    remove(id: string): Promise<void>;
  };
  saved: {
    /** Saved flat ids; empty when signed out. */
    list(): Promise<string[]>;
    /** Returns true when the flat is saved afterwards. */
    toggle(flatId: string): Promise<boolean>;
  };
  profiles: {
    mine(): Promise<RoommateProfile | null>;
    get(id: string): Promise<RoommateProfile | null>;
    save(patch: ProfilePatch): Promise<RoommateProfile>;
    setHidden(hidden: boolean): Promise<void>;
    /** Deletes the profile, photo included, and its likes. */
    remove(): Promise<void>;
  };
  deck: {
    /** Profiles not yet swiped, not blocked, not hidden, not you. */
    list(filters?: DeckFilters): Promise<RoommateProfile[]>;
    like(profileId: string): Promise<{ match: Match | null }>;
    pass(profileId: string): Promise<void>;
    /** Takes back the last like or pass; returns that profile id, or null. */
    undo(): Promise<string | null>;
  };
  matches: {
    list(): Promise<MatchView[]>;
  };
  groups: {
    mine(): Promise<GroupView | null>;
    create(name?: string): Promise<GroupView>;
    /** Creates the group first if there is none. */
    addMember(profileId: string): Promise<GroupView>;
    removeMember(profileId: string): Promise<GroupView>;
    leave(): Promise<void>;
    /** Creates the group first if there is none. */
    addFlat(flatId: string): Promise<GroupView>;
    removeFlat(flatId: string): Promise<GroupView>;
  };
  reports: {
    add(report: Omit<Report, "id" | "createdAt">): Promise<Report>;
    list(): Promise<Report[]>;
  };
  blocks: {
    list(): Promise<Block[]>;
    add(profileId: string): Promise<void>;
    remove(profileId: string): Promise<void>;
  };
  trackers: {
    list(): Promise<Tracker[]>;
    /** Adding the same kind and refId again returns the existing tracker. */
    add(tracker: NewTracker): Promise<Tracker>;
    tick(trackerId: string, stepId: string, byApp?: boolean): Promise<Tracker>;
    untick(trackerId: string, stepId: string): Promise<Tracker>;
    remove(trackerId: string): Promise<void>;
  };
  checklist: {
    all(): Promise<Record<string, boolean>>;
    set(itemId: string, done: boolean): Promise<void>;
  };
  services: {
    list(): Promise<ServiceRequest[]>;
    /** Notes that the request email was opened. It was not sent by the site. */
    add(serviceId: string): Promise<ServiceRequest>;
    remove(id: string): Promise<void>;
  };
  account: {
    get(): Promise<UserAccount | null>;
    save(patch: Partial<Pick<UserAccount, "name" | "city" | "university" | "role">>): Promise<UserAccount>;
    /** Removes the account's data: profile, flats, posts, trackers and the rest. */
    deleteAccount(): Promise<void>;
  };
}

export class SignInRequired extends Error {
  constructor() {
    super("sign-in-required");
    this.name = "SignInRequired";
  }
}
