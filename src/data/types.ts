export type Role = "student" | "realtor";

export const CITIES = ["Klagenfurt", "Graz", "Vienna"] as const;
export type City = (typeof CITIES)[number];

export const ENERGY_CLASSES = ["A++", "A+", "A", "B", "C", "D", "E", "F", "G"] as const;
export type EnergyClass = (typeof ENERGY_CLASSES)[number];

/** Fixed list: only the exemptions confirmed in FACTS.md. A lawyer completes it before launch. */
export const ENERGY_EXEMPTIONS = ["holiday-home", "small-detached"] as const;
export type EnergyExemption = (typeof ENERGY_EXEMPTIONS)[number];

export const HABITS = ["early-riser", "night-owl", "non-smoker", "smoker", "quiet-home", "social-home", "cooks-often", "tidy", "pets-ok"] as const;
export type Habit = (typeof HABITS)[number];

export interface RealtorDetails {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  address: string;
  /** Trade register or licence note, given voluntarily. */
  registration?: string;
}

export interface Flat {
  id: string;
  ownerId: string;
  title: string;
  city: City;
  district?: string;
  /** Monthly rent without running costs, EUR. */
  rent: number;
  /** Monthly running costs, EUR. */
  costs: number;
  deposit?: number;
  /** Square metres. */
  size: number;
  rooms: number;
  /** ISO date (yyyy-mm-dd). */
  availableFrom: string;
  description: string;
  features: string[];
  photos: string[];
  firstHere: boolean;
  /** ISO timestamp: paid placement ("Sponsored") until then. In this test build nothing is charged. */
  boostedUntil?: string;
  hwb?: number;
  /** Final energy demand, kWh/m² per year. */
  eeb?: number;
  fgee?: number;
  energyClass?: EnergyClass;
  energyExemption?: EnergyExemption;
  realtor: RealtorDetails;
  isExample: boolean;
  createdAt: string;
}
export type FlatInput = Omit<Flat, "id" | "ownerId" | "isExample" | "createdAt">;

export interface Post {
  id: string;
  ownerId: string;
  title: string;
  body: string;
  flatIds: string[];
  authorName: string;
  isExample: boolean;
  createdAt: string;
}
export type PostInput = Pick<Post, "title" | "body" | "flatIds" | "authorName">;

export interface RoommateProfile {
  /** Equals the user id. */
  id: string;
  name: string;
  age?: number;
  city?: City;
  university?: string;
  /** Own share per month, EUR. */
  budget?: number;
  /** ISO date. */
  moveIn?: string;
  about?: string;
  /** Email or phone, optional. Stored only with the owner's consent; the store hands it to matches only. */
  contact?: string;
  /** Image URL or data URL. Optional: initials are shown without it. */
  photo?: string;
  habits?: Habit[];
  /** The 18+ confirmation. */
  isAdult: boolean;
  hidden: boolean;
  isExample: boolean;
  /** Sample data only: this example student likes you back, so a match can happen. */
  likesBack?: boolean;
}

export interface Like {
  from: string;
  to: string;
  liked: boolean;
  createdAt: string;
}

export interface Match {
  id: string;
  /** The other person's profile id. */
  profileId: string;
  createdAt: string;
}
export interface MatchView {
  match: Match;
  profile: RoommateProfile;
}

export interface Group {
  id: string;
  ownerId: string;
  name: string;
  memberIds: string[];
  /** Flats added with "Look for this with my group". */
  flatIds: string[];
}
export interface GroupView {
  group: Group;
  /** Includes you. */
  members: RoommateProfile[];
  totalBudget: number;
  /** Member count, used as the room count filter. */
  size: number;
}

export type ReportTarget = "flat" | "post" | "profile";
export type ReportReason = "scam" | "discrimination" | "wrong" | "offensive" | "other";
export interface Report {
  id: string;
  targetType: ReportTarget;
  targetId: string;
  reason: ReportReason;
  details?: string;
  createdAt: string;
}

export interface Block {
  profileId: string;
  createdAt: string;
}

export type TrackerKind = "bonus" | "service" | "flat-search" | "roommate-search";

export interface TrackerStep {
  id: string;
  label: string;
  /** ISO timestamp when ticked, null when open. */
  doneAt: string | null;
  /** True when the site ticked it itself, after the student did the step here. */
  tickedByApp?: boolean;
  /** Where the next-step button goes: an app route or an external page. */
  action?: { label: string; to?: string; href?: string };
  /** Steps of a paid coaching that staff confirmed (none yet). */
  confirmedByStaff?: boolean;
}

export interface Tracker {
  id: string;
  kind: TrackerKind;
  /** Bonus id, service id, or "default". */
  refId: string;
  title: string;
  officialUrl?: string;
  steps: TrackerStep[];
  createdAt: string;
}
export type NewTracker = Pick<Tracker, "kind" | "refId" | "title" | "officialUrl"> & {
  steps: Array<Omit<TrackerStep, "doneAt">>;
};

/** A request the student started by email. Nothing is sent by the site, so there is no "sent" state. */
export interface ServiceRequest {
  id: string;
  serviceId: string;
  status: "email-opened";
  createdAt: string;
}

export interface UserAccount {
  id: string;
  email: string;
  name: string;
  role: Role;
  city?: City;
  university?: string;
}
