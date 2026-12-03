import type { ExploreTab } from "@/components/explore/ExploreSheet";

/* Panels of the YUANTA Services app. Everything lives on one page and switches in place.
   (Plain module: shared by the server route wrapper and the client app.) */
export type PanelKey = "home" | "chat" | "account" | "explore" | "research" | "block-trade" | "yt-products" | "wealth";

export const APP_PATH = "/yuanta-service";

/* Screen ids (one per Figma frame) → panel. In-app links are /yuanta-service?screen=<id>;
   the /dev shell and /dev/compare open screens the same way. */
export const ROUTES: Record<string, [PanelKey, ExploreTab?]> = {
  "01-home": ["home"],
  "02-ai-assistant": ["chat"],
  "03-account": ["account"],
  "04-explore-transactions": ["explore", "transactions"],
  "05-explore-document": ["explore", "document"],
  "06-explore-other": ["explore", "other"],
  "07-research": ["research"],
  "08-block-trade": ["block-trade"],
  "09-yt-products": ["yt-products"],
  "10-wealth": ["wealth"],
};

/* URL of a screen: Streaming is "/", everything else is a panel of the app. */
export function screenHref(file: string): string {
  return file === "00-streaming" ? "/" : `${APP_PATH}?screen=${file}`;
}

export function screenFile(k: PanelKey, tab: ExploreTab): string {
  if (k === "explore") return tab === "document" ? "05-explore-document" : tab === "other" ? "06-explore-other" : "04-explore-transactions";
  return Object.keys(ROUTES).find((f) => ROUTES[f][0] === k)!;
}
