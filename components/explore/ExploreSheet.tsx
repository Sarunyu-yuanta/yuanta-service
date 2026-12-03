"use client";

import { useState } from "react";
import { useAppNav } from "@/components/app/nav";

export type ExploreTab = "transactions" | "document" | "other";

const TABS: [ExploreTab, string, string][] = [
  ["transactions", "Transactions", "/yuanta-service?screen=04-explore-transactions"],
  ["document", "Document", "/yuanta-service?screen=05-explore-document"],
  ["other", "Other", "/yuanta-service?screen=06-explore-other"],
];

/* The Explore Services sheet. All three grids are rendered up front (icons already loaded)
   and the tabs switch between them in place: no page load, no page transition, no flash.
   Like the rest of the app, the URL stays the same. It opens on the tab the link asked for. */
export default function ExploreSheet({
  initial,
  grids,
}: {
  initial: ExploreTab;
  grids: Record<ExploreTab, React.ReactNode>;
}) {
  const nav = useAppNav();
  const [tab, setTab] = useState<ExploreTab>(nav?.exploreTab ?? initial);
  const [switched, setSwitched] = useState(false);

  const select = (e: React.MouseEvent<HTMLAnchorElement>, key: ExploreTab) => {
    e.preventDefault();
    if (key === tab) return;
    setTab(key);
    setSwitched(true);
  };

  return (
    <div className="ex-scrim">
      <section className="ex-sheet" role="dialog" aria-label="Explore Services">
        <div className="ex-head">
          <div className="ex-head__row">
            <p className="t-s1b nowrap">Explore Services</p>
            <a className="ex-close" href="/yuanta-service?screen=03-account" aria-label="Close">
              <img src="/assets/icons/x.svg" alt="" />
            </a>
          </div>
          <nav className="ex-tabs" role="tablist">
            {TABS.map(([key, label, href]) => (
              <a
                key={key}
                className={`ex-tab${key === tab ? " is-active" : ""}`}
                href={href}
                role="tab"
                aria-selected={key === tab}
                aria-current={key === tab ? "page" : undefined}
                // Figma (Document variant): the inactive "Other" tab is #737373
                style={tab === "document" && key === "other" ? { color: "#737373" } : undefined}
                onClick={(e) => select(e, key)}
              >
                {label}
              </a>
            ))}
            <span className="ex-tab ex-tab--fill" aria-hidden="true">
              Structured Product
            </span>
          </nav>
        </div>
        {TABS.map(([key]) => (
          <div
            key={key}
            className={`ex-panel${switched && key === tab ? " ex-panel--in" : ""}`}
            hidden={key !== tab}
            role="tabpanel"
          >
            {grids[key]}
          </div>
        ))}
      </section>
    </div>
  );
}
