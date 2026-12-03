"use client";

import { Activity, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import SubHeader, { type ServiceTab } from "@/components/SubHeader";
import BottomBar from "@/components/BottomBar";
import type { ExploreTab } from "@/components/explore/ExploreSheet";
import { askChat } from "@/lib/chat";
import { initDots } from "@/lib/proto";
import { AppNavContext, type GoOptions } from "./nav";
import { APP_PATH, ROUTES, screenFile, type PanelKey } from "./routes";

/* "/yuanta-service": the YUANTA Services app as one page, like a native app. The header (chips)
   and the ask bar stay put, and only the content panel changes. No page load, no URL change.
   - Every panel is rendered once and then kept alive in a hidden <Activity>, so switching back
     keeps its DOM, its state (chat conversation, simulator, tabs) and its scroll position.
   - Explore (a sheet over Account) is the exception: it mounts fresh each time it opens.
   - In-app links are written /yuanta-service?screen=07-research (so they still work when opened
     on their own); a click on one is caught and switches panel in place.
   - Each switch adds a history entry at the same URL, so Back returns to the previous panel.
   - It opens on Home. ?screen=… opens another panel (used by the /dev tools). */

const ORDER: PanelKey[] = ["home", "research", "block-trade", "yt-products", "wealth", "account", "chat", "explore"];
const CHIP: Partial<Record<PanelKey, ServiceTab>> = {
  home: "home",
  research: "research",
  "block-trade": "block-trade",
  "yt-products": "yt-products",
  wealth: "wealth",
};

function PanelView({ k, children }: { k: PanelKey; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  // Runs whenever the panel becomes visible (Activity re-runs effects on show).
  useEffect(() => initDots(ref.current!), []);
  return (
    <div data-panel-root={k} ref={ref}>
      {children}
    </div>
  );
}

export default function YuantaApp({ panels }: { panels: Record<PanelKey, React.ReactNode> }) {
  const [active, setActive] = useState<PanelKey>("home");
  const [exploreTab, setExploreTab] = useState<ExploreTab>("transactions");
  const activeRef = useRef<PanelKey>("home");
  const startRef = useRef<[PanelKey, ExploreTab?]>(["home"]);
  const scrolls = useRef<Partial<Record<PanelKey, number>>>({});
  // false until the opening panel is settled, so the chip row starts as in Figma (no glide)
  const [started, setStarted] = useState(false);
  useEffect(() => setStarted(true), []);

  // Opening panel: Home, or ?screen=… (before the first paint, no transition).
  useLayoutEffect(() => {
    const r = ROUTES[new URLSearchParams(location.search).get("screen") ?? ""];
    if (r) {
      startRef.current = r;
      activeRef.current = r[0];
      setActive(r[0]);
      if (r[1]) setExploreTab(r[1]);
    }
    document.documentElement.dataset.ysPanel = activeRef.current;
    // Leaving the app (Back to Streaming hides this route): no panel is showing any more.
    return () => { delete document.documentElement.dataset.ysPanel; };
  }, []);

  const go = useCallback((key: PanelKey, { push = true, tab, q }: GoOptions = {}) => {
    const from = activeRef.current;
    if (key === from) {
      // Tapping the tab you are on scrolls it back to the top (iOS behaviour).
      if (push && !q) scrollTo({ top: 0, behavior: "smooth" });
      if (q) askChat(q);
      return;
    }
    scrolls.current[from] = scrollY;
    (document.activeElement as HTMLElement | null)?.blur?.();

    const update = () => {
      flushSync(() => {
        activeRef.current = key;
        setActive(key);
        if (tab) setExploreTab(tab);
      });
      document.documentElement.dataset.ysPanel = key;
      scrollTo(0, key === "explore" ? 0 : (scrolls.current[key] ?? 0));
    };

    if (push) history.pushState({ ysPanel: key, ysTab: tab }, "");
    if (document.startViewTransition) {
      const t = document.startViewTransition(update);
      // The chat starts typing once the slide-in has settled (lib/chat.ts waits for this).
      window.__vtDone = t.finished.catch(() => {});
    } else {
      window.__vtDone = Promise.resolve();
      update();
    }
    if (q) askChat(q);
  }, []);

  // In-app links (/yuanta-service?screen=…) → switch panel in place. Bubble phase, so handlers that already
  // took care of a click (preventDefault, e.g. the Explore sheet's own tabs) win.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]");
      if (!a || (a.target && a.target !== "_self")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname !== APP_PATH) return;
      const r = ROUTES[url.searchParams.get("screen") ?? "01-home"];
      if (!r) return;
      e.preventDefault();
      go(r[0], { tab: r[1], q: url.searchParams.get("q")?.trim() || undefined });
    };
    const onPop = (e: PopStateEvent) => {
      const s = e.state as { ysPanel?: PanelKey; ysTab?: ExploreTab } | null;
      const [k, tab] = s?.ysPanel ? [s.ysPanel, s.ysTab] : startRef.current;
      go(k, { push: false, tab });
    };
    document.addEventListener("click", onClick);
    addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick);
      removeEventListener("popstate", onPop);
    };
  }, [go]);

  // Keep the desktop prototype shell (iframe parent) in step; it remembers the screen itself.
  // (Not written here: on a phone "/" must keep opening at Streaming, the entry to the app.)
  useEffect(() => {
    const file = screenFile(active, exploreTab);
    if (window.parent !== window) window.parent.postMessage({ type: "screen", file }, "*");
  }, [active, exploreTab]);

  const nav = useMemo(() => ({ go, exploreTab }), [go, exploreTab]);
  const chip = CHIP[active] ?? "none";

  return (
    <AppNavContext.Provider value={nav}>
      <SubHeader active={chip} chipsScroll={active === "wealth" ? 57 : 0} glideChips={started} />
      {ORDER.map((k) =>
        k === "explore" ? (
          active === "explore" && <PanelView key={k} k={k}>{panels[k]}</PanelView>
        ) : (
          <Activity key={k} mode={k === active ? "visible" : "hidden"}>
            <PanelView k={k}>{panels[k]}</PanelView>
          </Activity>
        ),
      )}
      <BottomBar chat={active === "chat"} onOpenChat={() => go("chat")} />
    </AppNavContext.Provider>
  );
}
