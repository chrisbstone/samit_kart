import { GEAR } from "./content";

export type OutfitId = keyof typeof GEAR;
export type Outfit = {
  id: OutfitId;
  name: string;
  tagline: string;
  costume: "plaid" | "tiger" | "trash-can";
};

// Cosmetic only: nothing here may affect kart handling or lap times.
// The chase camera mostly sees Samit's head, so costumes need a bold silhouette.
export const OUTFITS: readonly Outfit[] = [
  { id: "red-plaid", ...GEAR["red-plaid"], costume: "plaid" },
  { id: "bengali-tiger", ...GEAR["bengali-tiger"], costume: "tiger" },
  { id: "samity-samit", ...GEAR["samity-samit"], costume: "trash-can" },
];
export const DEFAULT_OUTFIT = OUTFITS[0];

const STORAGE_KEY = "samit-kart:outfit";
type Store = Pick<Storage, "getItem" | "setItem">;

export function findOutfit(id: string | null | undefined): Outfit {
  return OUTFITS.find((outfit) => outfit.id === id) ?? DEFAULT_OUTFIT;
}
// Storage can be blocked by browser settings, even when merely accessed.
// The race must still load, so callers pass a getter and failures are ignored.
export function loadOutfit(store: () => Store): Outfit {
  try {
    return findOutfit(store().getItem(STORAGE_KEY));
  } catch {
    return DEFAULT_OUTFIT;
  }
}
export function saveOutfit(store: () => Store, outfit: Outfit) {
  try {
    store().setItem(STORAGE_KEY, outfit.id);
  } catch {
    // The choice still applies until the page is closed.
  }
}
