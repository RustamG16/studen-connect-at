/** Which cities the people of a group look in. Someone without a city does not count as different. */
import type { City, RoommateProfile } from "@/data/types";

type Person = Pick<RoommateProfile, "id" | "name" | "city">;

export function groupCities(people: Person[]): { cities: City[]; byCity: [City, Person[]][]; without: Person[] } {
  const byCity = new Map<City, Person[]>();
  for (const p of people) if (p.city) byCity.set(p.city, [...(byCity.get(p.city) ?? []), p]);
  return { cities: [...byCity.keys()], byCity: [...byCity], without: people.filter((p) => !p.city) };
}

/** The cities of `group` when `other` looks in none of them; null when there is nothing to say. */
export function otherCities(other: Person, group: Person[]): City[] | null {
  const { cities } = groupCities(group.filter((p) => p.id !== other.id));
  return other.city && cities.length && !cities.includes(other.city) ? cities : null;
}
