/**
 * Invented example data. Every item carries isExample and is shown with an "Example" badge. No real people,
 * no real addresses, no origin or nationality. Flat photos are stock pictures
 * (credits in .olympus/photo-credits.md), not the flats described. Profiles have no photo: cards draw initials.
 */
import type { Flat, Post, RoommateProfile, City, Habit, EnergyClass } from "./types";

const REALTORS = [
  { name: "Example Realtor A", company: "Lakeside Example Homes", email: "realtor-a@example.com", address: "Example street 1, 9020 Klagenfurt" },
  { name: "Example Realtor B", company: "Green City Example", email: "realtor-b@example.com", address: "Example street 2, 8010 Graz" },
  { name: "Example Realtor C", company: "Ring Example Living", email: "realtor-c@example.com", address: "Example street 3, 1090 Vienna" },
];

type Row = [id: string, title: string, city: City, district: string, rent: number, costs: number, size: number, rooms: number, from: string, firstHere: boolean, hwb: number, cls: EnergyClass, owner: number, features: string[]];

const rows: Row[] = [
  ["f01", "Bright room in a shared flat near the lake", "Klagenfurt", "Waidmannsdorf", 310, 90, 18, 1, "2027-02-01", true, 48, "B", 0, ["Furnished", "Bike storage"]],
  ["f02", "Two rooms with balcony by the university", "Klagenfurt", "Waidmannsdorf", 540, 160, 54, 2, "2027-03-01", false, 62, "C", 0, ["Balcony", "Fitted kitchen"]],
  ["f03", "Three-room flat for a small group", "Klagenfurt", "St. Ruprecht", 690, 220, 78, 3, "2027-02-15", true, 75, "C", 0, ["Three separate bedrooms", "Washing machine"]],
  ["f04", "Compact studio close to the centre", "Klagenfurt", "Innere Stadt", 420, 110, 29, 1, "2027-01-15", false, 90, "D", 0, ["Furnished"]],
  ["f05", "Room in a quiet four-person flat", "Graz", "Geidorf", 340, 100, 16, 1, "2027-02-01", false, 55, "B", 1, ["Shared kitchen", "Fast internet"]],
  ["f06", "Sunny two-room flat near the park", "Graz", "Lend", 610, 170, 51, 2, "2027-03-01", true, 44, "B", 1, ["Lift", "Cellar"]],
  ["f07", "Four rooms for a group, old building", "Graz", "Gries", 1040, 320, 108, 4, "2027-04-01", false, 118, "E", 1, ["High ceilings", "Washing machine"]],
  ["f08", "Studio with desk and built-in storage", "Graz", "Jakomini", 450, 115, 31, 1, "2027-01-15", false, 68, "C", 1, ["Furnished"]],
  ["f09", "Room in a shared flat near the tram", "Vienna", "Alsergrund", 420, 120, 17, 1, "2027-02-01", true, 70, "C", 2, ["Shared kitchen"]],
  ["f10", "Two-room flat in a side street", "Vienna", "Favoriten", 720, 190, 48, 2, "2027-03-01", false, 96, "D", 2, ["Fitted kitchen"]],
  ["f11", "Three rooms with a shared living room", "Vienna", "Brigittenau", 980, 290, 82, 3, "2027-02-15", false, 52, "B", 2, ["Lift", "Bike storage"]],
  ["f12", "Five rooms for a large group", "Vienna", "Ottakring", 1650, 460, 138, 5, "2027-04-01", true, 39, "A", 2, ["Two bathrooms", "Balcony"]],
];

/* First name is the cover. Files: public/flats/examples/<name>-1152.webp */
const PHOTOS: Record<string, string[]> = {
  f01: ["bright-room", "shared-kitchen", "bathroom"],
  f02: ["room-balcony", "two-room-living", "small-kitchen", "bathroom"],
  f03: ["two-room-living", "shared-kitchen", "bedroom", "old-hallway"],
  f04: ["small-studio", "bathroom"],
  f05: ["attic-room", "shared-kitchen", "desk-corner", "bathroom"],
  f06: ["bedroom", "small-kitchen", "desk-corner"],
  f07: ["shared-kitchen", "old-hallway", "bright-room", "attic-room", "bathroom"],
  f08: ["desk-corner", "small-studio", "small-kitchen"],
  f09: ["street-view", "bright-room", "shared-kitchen"],
  f10: ["small-kitchen", "two-room-living", "bedroom", "street-view"],
  f11: ["old-hallway", "two-room-living", "bedroom", "small-kitchen"],
  f12: ["bathroom", "room-balcony", "shared-kitchen", "attic-room", "bedroom", "bright-room", "street-view"],
};

/* Invented, like the rows above. Each one says first that it is an example. */
const DESCRIPTIONS: Record<string, string> = {
  f01: "Example listing, not for rent. A furnished room in a shared flat, with a shared kitchen and a bathroom. There is a place to store a bike.",
  f02: "Example listing, not for rent. Two rooms with a balcony and a fitted kitchen. It could suit one student who wants space, or two who share.",
  f03: "Example listing, not for rent. Three separate bedrooms, so nobody sleeps in the living space. The washing machine is in the flat.",
  f04: "Example listing, not for rent. A small furnished studio for one person. Cooking, studying and sleeping happen in one room.",
  f05: "Example listing, not for rent. One room in a flat for four, with a shared kitchen and fast internet. It suits someone who likes company at dinner.",
  f06: "Example listing, not for rent. A light two-room flat in a house with a lift. A cellar space holds the things you do not need every day.",
  f07: "Example listing, not for rent. Four rooms with high ceilings in an old building, meant for a group. There is a washing machine; check the energy values before you decide.",
  f08: "Example listing, not for rent. A furnished studio with a desk and built-in storage. It suits one person who studies at home.",
  f09: "Example listing, not for rent. A single room in a shared flat, close to a tram stop. The kitchen is shared.",
  f10: "Example listing, not for rent. Two rooms with a fitted kitchen in a side street. One room can be for sleeping and one for work.",
  f11: "Example listing, not for rent. Three rooms and a living room that everybody shares. The house has a lift and a place for bikes.",
  f12: "Example listing, not for rent. Five rooms for a large group, with two bathrooms and a balcony. Agree on house rules early.",
};

export const sampleFlats: Flat[] = rows.map(([id, title, city, district, rent, costs, size, rooms, availableFrom, firstHere, hwb, energyClass, owner, features], i) => ({
  id: `sample-${id}`,
  ownerId: `sample-realtor-${owner}`,
  title,
  city,
  district,
  rent,
  costs,
  deposit: rent * 3,
  size,
  rooms,
  availableFrom,
  description: DESCRIPTIONS[id],
  features,
  photos: PHOTOS[id].map((name) => `/flats/examples/${name}-1152.webp`),
  firstHere,
  hwb,
  eeb: hwb + 45,
  energyClass,
  realtor: REALTORS[owner],
  isExample: true,
  createdAt: new Date(Date.UTC(2026, 11, 22 - i)).toISOString(),
}));

export const samplePosts: Post[] = [
  { id: "sample-p1", ownerId: "sample-realtor-0", title: "New rooms near the university for spring", body: "Example post: two places come free for the summer semester. Viewings by appointment.", flatIds: ["sample-f01", "sample-f02"], authorName: "Lakeside Example Homes", isExample: true, createdAt: "2026-12-22T09:00:00.000Z" },
  { id: "sample-p2", ownerId: "sample-realtor-1", title: "A flat that fits four", body: "Example post: an old-building flat with four separate rooms, good for a group that searches together.", flatIds: ["sample-f07"], authorName: "Green City Example", isExample: true, createdAt: "2026-12-20T09:00:00.000Z" },
  { id: "sample-p3", ownerId: "sample-realtor-2", title: "First here: room by the tram", body: "Example post: shown here first. Ask about the move-in date.", flatIds: ["sample-f09"], authorName: "Ring Example Living", isExample: true, createdAt: "2026-12-18T09:00:00.000Z" },
  { id: "sample-p4", ownerId: "sample-realtor-2", title: "Large flat for five from April", body: "Example post: five rooms, two bathrooms, one balcony.", flatIds: ["sample-f12", "sample-f11"], authorName: "Ring Example Living", isExample: true, createdAt: "2026-12-15T09:00:00.000Z" },
];

type P = [n: number, name: string, age: number, city: City, budget: number, moveIn: string, habits: Habit[], about: string, likesBack: boolean];

const people: P[] = [
  [1, "Alex", 21, "Klagenfurt", 380, "2027-02-01", ["early-riser", "tidy", "non-smoker"], "Studies informatics and likes a calm kitchen in the morning.", true],
  [2, "Sam", 23, "Klagenfurt", 420, "2027-03-01", ["cooks-often", "social-home"], "Cooks on Sundays and is happy to share.", true],
  [3, "Robin", 25, "Klagenfurt", 350, "2027-02-15", ["night-owl", "quiet-home"], "Writing a thesis, mostly at night.", false],
  [4, "Kim", 20, "Graz", 400, "2027-02-01", ["non-smoker", "pets-ok"], "First year, looking for people rather than just a room.", true],
  [5, "Noor", 22, "Graz", 450, "2027-03-01", ["tidy", "quiet-home"], "Likes clear house rules.", false],
  [6, "Jo", 24, "Graz", 390, "2027-04-01", ["social-home", "cooks-often"], "Wants a shared dinner once a week.", true],
  [7, "Mika", 19, "Vienna", 480, "2027-02-01", ["early-riser", "non-smoker"], "Runs before lectures.", false],
  [8, "Toni", 26, "Vienna", 560, "2027-02-15", ["night-owl", "social-home"], "Works part time in the evenings.", true],
  [9, "Charlie", 23, "Vienna", 430, "2027-03-01", ["tidy", "cooks-often", "non-smoker"], "Looking to take a bigger flat with two or three others.", true],
  [10, "Ezra", 21, "Klagenfurt", 370, "2027-01-15", ["quiet-home", "pets-ok"], "Plays guitar, quietly.", false],
  [11, "Luca", 22, "Klagenfurt", 400, "2027-02-01", ["tidy", "cooks-often"], "Likes a shared shopping list.", true],
  [12, "Nika", 24, "Klagenfurt", 450, "2027-03-01", ["early-riser", "quiet-home"], "Has early lectures and goes to bed on time.", false],
  [13, "Andi", 23, "Graz", 370, "2027-02-15", ["night-owl", "non-smoker"], "Studies late and keeps the headphones on.", true],
  [14, "Pat", 20, "Graz", 420, "2027-02-01", ["early-riser", "tidy"], "Wants a cleaning plan from day one.", false],
  [15, "Elia", 25, "Graz", 480, "2027-03-01", ["pets-ok", "social-home"], "Likes board games in the evening.", true],
  [16, "Kai", 22, "Vienna", 450, "2027-02-01", ["quiet-home", "non-smoker"], "Reads more than watches.", true],
  [17, "Sascha", 24, "Vienna", 520, "2027-03-01", ["cooks-often", "social-home"], "Happy to cook for the whole flat once a week.", false],
  [18, "Luan", 20, "Vienna", 400, "2027-04-01", ["early-riser", "tidy"], "First year, would like a calm flat.", true],
];

const SHARED = [2, 4, 8, 11, 13, 16];

export const sampleProfiles: RoommateProfile[] = people.map(([n, name, age, city, budget, moveIn, habits, about, likesBack]) => ({
  id: `sample-s${n}`,
  name,
  age,
  city,
  budget,
  moveIn,
  habits,
  about,
  isAdult: true,
  hidden: false,
  isExample: true,
  likesBack,
  /* Some examples shared a contact (@example.com addresses that reach nobody), so "Say hello" can be tried in every city. */
  ...(SHARED.includes(n) ? { contact: `${name.toLowerCase()}@example.com` } : {}),
}));
