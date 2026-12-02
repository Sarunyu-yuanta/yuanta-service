"use client";

import { useState } from "react";

export type ExploreTab = "transactions" | "document" | "other";

const TABS: [ExploreTab, string, string][] = [
  ["transactions", "Transactions", "/screens/04-explore-transactions"],
  ["document", "Document", "/screens/05-explore-document"],
  ["other", "Other", "/screens/06-explore-other"],
];

/* The Explore Services sheet. All three grids are rendered up front (icons already loaded)
   and the tabs switch between them in place: no page load, no page transition, no flash.
   The URL follows the tab (replaceState) so a refresh / shared link opens the same tab. */
export default function ExploreSheet({
  initial,
  grids,
}: {
  initial: ExploreTab;
  grids: Record<ExploreTab, React.ReactNode>;
}) {
  const [tab, setTab] = useState<ExploreTab>(initial);
  const [switched, setSwitched] = useState(false);

  const select = (e: React.MouseEvent<HTMLAnchorElement>, key: ExploreTab, label: string, href: string) => {
    e.preventDefault();
    if (key === tab) return;
    setTab(key);
    setSwitched(true);
    window.history.replaceState(null, "", href);
    document.title = `Explore Services · ${label} · YSinvest prototype`;
  };

  return (
    <div className="ex-scrim">
      <section className="ex-sheet" role="dialog" aria-label="Explore Services">
        <div className="ex-head">
          <div className="ex-head__row">
            <p className="t-s1b nowrap">Explore Services</p>
            <a className="ex-close" href="/screens/03-account" aria-label="Close">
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
                onClick={(e) => select(e, key, label, href)}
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
