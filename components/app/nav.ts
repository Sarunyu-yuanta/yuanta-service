"use client";

import { createContext, useContext } from "react";
import type { ExploreTab } from "@/components/explore/ExploreSheet";
import type { PanelKey } from "./routes";

export type GoOptions = { push?: boolean; tab?: ExploreTab; q?: string };

/* Lets panels switch panel / know which Explore tab to open with. */
export const AppNavContext = createContext<{ go: (k: PanelKey, o?: GoOptions) => void; exploreTab: ExploreTab } | null>(null);
export const useAppNav = () => useContext(AppNavContext);
