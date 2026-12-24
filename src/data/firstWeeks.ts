/** Official pages behind /first-weeks (FACTS.md "First weeks in Austria"). Texts: i18n/en/firstWeeks.ts, same ids. */
export type FirstWeeksStep = "address" | "insurance" | "bank";

export const FIRST_WEEKS_CHECKED = "2026-12-24";

export const firstWeeksLinks: Record<FirstWeeksStep, string> = {
  address: "https://www.oesterreich.gv.at/en/themen/persoenliche_dokumente_und_bestaetigungen/an__abmeldung_des_wohnsitzes/Seite.1180200",
  insurance: "https://www.oesterreich.gv.at/de/themen/bildung_und_ausbildung/hochschulen/universitaet/4/1/Seite.160809",
  bank: "https://wien.arbeiterkammer.at/beratung/konsumentenschutz/geld/konto/Bankkonto_fuer_Jedermann.html",
};
