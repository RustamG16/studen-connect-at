import { asset } from "@/lib/asset";
import manifest from "../../../public/flats/examples/manifest.json";

export interface Credit {
  alt: string;
  photographer: string;
  sourceUrl: string;
}

const items = manifest.items as Record<string, Credit>;

/** The example pictures come in two sizes and carry their alt text and credit. Uploaded photos have neither. */
export function photoInfo(path: string) {
  const name = /flats\/examples\/(.+)-1152\.webp$/.exec(path)?.[1];
  const item = name ? items[name] : undefined;
  return {
    src: asset(path),
    srcSet: item ? `${asset(path.replace("-1152.webp", "-600.webp"))} 600w, ${asset(path)} 1152w` : undefined,
    item,
  };
}

export const allCredits: Credit[] = Object.values(items);
