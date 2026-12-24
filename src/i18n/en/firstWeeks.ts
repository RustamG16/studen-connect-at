/** Texts of /first-weeks. Every rule and figure is in .olympus/FACTS.md, "First weeks in Austria". */
export const firstWeeksText = {
  title: "Your first weeks in Austria",
  lead: "Three things to sort out after you arrive, in this order. Free to read, no account needed.",
  libi: "Unpack the kettle first. Then the forms.",
  status: "General information, not legal advice. Rules and prices can change, so open the official page too.",
  start: "Start with step 1",
  stepsTitle: "Three things, in this order",
  stepLabel: (n: number) => `Step ${n}`,
  bring: "What to bring",
  steps: [
    {
      id: "address",
      title: "Register your address",
      text: "You have 3 days after you move in. Go to the registration office of your town: in Vienna the Magistratisches Bezirksamt, elsewhere the Gemeindeamt or Magistrat.",
      points: [
        "The form is called Meldezettel. Each person needs their own.",
        "The person who gives you the room has to sign it, for example the owner or the main tenant.",
      ],
      bring: ["The signed Meldezettel", "Your passport or another travel document", "Papers with your name, date and place of birth and nationality, for example your birth certificate"],
      link: "Official page about registration",
    },
    {
      id: "insurance",
      title: "Get health insurance",
      text: "First check if you are already insured in Austria. If not, students can insure themselves with the health insurance fund ÖGK (studentische Selbstversicherung).",
      points: [
        "It costs €78.84 per month in 2026. Check the price for 2027.",
        "You must be enrolled and normally live in Austria.",
        "There are limits for your income and your study time. Read them on the official page.",
      ],
      bring: [],
      link: "Official page about student insurance (in German)",
    },
    {
      id: "bank",
      title: "Open a bank account",
      text: "If you live legally in the EU, you have a right to a basic bank account. In German it is called Basiskonto.",
      points: [
        "The bank must open it or refuse within 10 business days after your complete application.",
        "The bank can refuse if you already have an account in Austria that you can use.",
        "If the bank refuses, it must tell you why in writing.",
      ],
      bring: [],
      link: "Chamber of Labour: the basic account (in German)",
    },
  ],
  nextTitle: "Then: a home and a budget",
  nextLead: "You can start these at any time, also before you arrive.",
  next: [
    { to: "/flats", title: "Flats", text: "Look at the flats board. For now it shows examples.", action: "Find a flat" },
    { to: "/roommates", title: "Roommates", text: "Look for people to share a flat with.", action: "Find roommates" },
    { to: "/bonuses", title: "Bonuses", text: "Five questions show what may be open to you.", action: "Check bonuses" },
  ],
  helpTitle: "Stuck on a form?",
  helpText: "The student union (ÖH) gives free advice, for example on leases and residence permits.",
  help: "See who can help",
} as const;
