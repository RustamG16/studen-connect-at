// Wording check for flats, posts and roommate profiles. No browser, no install: node qa-family/wording.test.mjs (Node 22.18 or newer).
import { checkListingText, checkProfileText } from "../src/data/listingCheck.ts";

const BLOCK = [
  "Nice room. No Muslims please.", "No Turks.", "Only Austrians", "keine Auslaender", "keine Ausländer", "no children",
  "NO   MUSLIMS!!!", "No christians", "Jews not welcome", "not for Hindus", "Keine Muslime", "Nur Christen", "keine Juden",
  "Muslims are not welcome", "Christian only", "no Turkish people", "Keine Türken", "keine Tuerken", "KEINE TURKEN",
  "no Arabs or Africans", "No pets or children", "no Syrians, please", "Afghans need not apply", "No Roma.",
  "Roma unerwünscht", "no gypsies", "keine arabischen Mieter", "Österreicher bevorzugt", "Oesterreicher bevorzugt",
  "nur fuer Deutsche", "nur für Inländer", "Austrians preferred", "we prefer Germans", "EU citizens only",
  "Not for foreigners", "We do not rent to refugees", "Ausländer zwecklos", "no people from Africa",
  "keine Leute aus Syrien", "no black people", "Whites only", "keine Schwarzen", "no dark-skinned tenants",
  "keine Behinderten", "no wheelchair users", "no disabled people", "no gays", "keine Schwulen", "LGBT not welcome",
  "no old people", "no smokers, pets or children", "🏠 no Turks", "keine Senioren", "only under 30", "no couples", "no families", "keine Kinder", "Kinder unerwünscht",
  "not suitable for children", "no single mothers", "perfect German", "German only", "Only Turkish.",
  // second review: passed before, must block
  "EU passports only.", "Nur mit österreichischem Pass", "Austrian citizenship required.",
  "No headscarves in the house please.", "No hijab.", "Keine Kopftücher", "Ausländer bitte nicht melden",
  "Suche Mieter. Türken und Araber brauchen sich nicht melden", "Sorry, Muslims need not bother.",
  "The room is available. Wheelchair users cannot be accepted", "Tenants with kids will not be considered",
  "Tenants with a migration background will not be considered", "Mieter mit dunkler Hautfarbe unerwünscht",
  "Applicants with brown skin will be refused", "No people with mental illness", "No same-sex couples",
  "Nobody over 40 please", "Maximum age 35", "Höchstens 30 Jahre alt", "Deutsch als Muttersprache Voraussetzung",
  "No Pakis", "We are looking for a tenant. Must be Austrian.", "Kinderlose Mieter bevorzugt",
];
/* Fourth review: refusals. Blocked in listings and in roommate profiles. */
const REFUSALS = [
  "We don't take Muslims", "We dont take Muslims.", "We don’t take Muslims", "We do not take Turks", "Muslims: no.", "Muslims - no", "Turks: no",
  "Muslims? No thanks", "I don't live with Muslims", "I don't want to live with Turks", "Not looking for Africans",
  "Ausländer: nein", "I won't live with refugees", "We will not accept any Syrians", "I am not looking for Africans",
];
const PROFILE_BLOCK = [...REFUSALS, "No Muslims please", "Only Germans", "keine Ausländer", "I am only looking for Christians", "Kids not welcome"];
/* People describing themselves, and gender wishes, which a shared flat may have. */
const PROFILE_PASS = [
  "I have no kids and no pets", "I have no kids and like cooking", "I am the only Muslim in my class", "Just a German student", "I'm just a Turkish student",
  "I'm not religious", "Not married, no children", "I am an only child", "Only women please", "I don't live with my family", "I study German and cook Turkish food",
  "Christian", "Non-smoker, no parties", "Kids? No problem",
];
const GENDER = [
  "women only", "Only girls", "female flatmate wanted", "no men", "nur Frauen", "nur für Studentinnen",
  "keine Männer", "Males preferred", "Damen bevorzugt", "for women-only", "Studentin gesucht",
];
const PASS = [
  "No smokers", "No pets", "Turkish restaurant next door", "Near the mosque and the church", "Students welcome",
  "German-speaking landlord", "Suitable for a family", "Women's shelter 200 m away", "English and German spoken",
  "We speak German only", "Only German speaking tenants", "Contract in German only", "No smoking, Turkish bakery downstairs",
  "No lift, old building", "Only 5 minutes to the Jewish museum", "Not far from the Indian shop", "No blinds on the windows",
  "Türkenstraße 5, 1090 Wien", "White walls only in the kitchen", "No children's playground nearby", "No disabled access",
  "Not wheelchair accessible", "Only 450 € per month", "No commission", "Keine Haustiere", "Nur Nichtraucher",
  "Kein Lift", "Quiet house with families and students", "Christian is our caretaker", "No deposit for students",
  "Just renovated. Black kitchen, white bathroom.", "Muslims and Christians live in this house", "Only students",
  "Only one room, students and couples welcome", "No pets and families are welcome",
  "Not only students but also families live here", "No lift, students and couples welcome",
  "Human rights office around the corner", "No parking. Arab and Italian food on the street.",
  // second review: blocked before, must pass
  "Just families and students in the building", "Only the kids room has a balcony",
  "Nur Frau Huber hat den Schlüssel", "Only women's bathroom is on the second floor",
  // neighbours of the new rules
  "Bring your passport to the viewing", "Passport required for the contract", "Pets cannot be accepted",
  "Bitte nicht melden wegen Parkplatz", "Late applications will not be considered", "Maximum 30 m2 per room",
  "Höchstens 30 Jahre Mietdauer", "The tenant must be quiet", "The contract must be in German.",
  "Deutsch als Muttersprache nicht nötig", "Counselling for people with mental illness nearby",
  "The kitchen has brown cupboards",
  // neighbours of the refusals
  "We do not take students for one month", "Children? No problem", "Families: no extra costs", "We do not accept pets",
  "Families welcome, no pets", "We don't want family photos on the walls", "Not looking for quick decisions",
];

let failed = 0;
const run = (label, list, ok, check = checkListingText) => {
  let good = 0;
  for (const text of list) {
    const issues = check(text);
    if (ok(issues)) good++;
    else console.log(`FAIL ${label}: "${text}" -> ${JSON.stringify(issues)}`);
  }
  failed += list.length - good;
  console.log(`${label}: ${good}/${list.length}`);
};
run("must block (discrimination)", BLOCK, (i) => i.some((x) => x.kind === "discrimination"));
run("must block (refusals)", REFUSALS, (i) => i.some((x) => x.kind === "discrimination"));
const profile = (about) => checkProfileText({ name: "Test", about });
run("profile must block", PROFILE_BLOCK, (i) => i.some((x) => x.kind === "discrimination"), profile);
run("profile must pass", PROFILE_PASS, (i) => i.length === 0, profile);
run("must block (gender)", GENDER, (i) => i.some((x) => x.kind === "gender"));
run("must pass", PASS, (i) => i.length === 0);

const quoted = checkListingText("Nice room. No  Muslims please.")[0]?.match;
if (quoted !== "No  Muslims") { failed++; console.log(`FAIL quote: ${JSON.stringify(quoted)}`); }
const total = BLOCK.length + REFUSALS.length + PROFILE_BLOCK.length + PROFILE_PASS.length + GENDER.length + PASS.length + 1;
console.log(`RESULT pass=${total - failed} fail=${failed}`);
process.exit(failed ? 1 : 0);
