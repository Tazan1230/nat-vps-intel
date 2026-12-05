import raw from "@/data/intel.json";
import type { IntelItem } from "./types";

export function getIntelItems(): IntelItem[] {
  return raw as IntelItem[];
}
