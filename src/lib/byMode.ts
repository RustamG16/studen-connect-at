import { isDemo } from "@/data/store";

/** A text that differs between on-device mode and the test database. */
export type ModeText = string | { readonly demo: string; readonly online: string };

export const byMode = (text: ModeText) => (typeof text === "string" ? text : isDemo ? text.demo : text.online);
