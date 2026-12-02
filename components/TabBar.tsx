/* App tab bar (code layer measured from the Figma bar): 6 × 60px items from x=7.5,
   24px icons (1.7px stroke, currentColor) + label. Only "Home" has a destination. */
type TabKey = "home" | "market" | "quote" | "navi" | "portfolio" | "trade";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const ICONS: Record<TabKey, React.ReactNode> = {
  home: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path fill="currentColor" d="M10.55 2.86a2.1 2.1 0 0 1 2.9 0l7.4 6.86c.48.45.75 1.07.75 1.73v8.3a1.95 1.95 0 0 1-1.95 1.95h-4.1a.9.9 0 0 1-.9-.9v-4.6a1.1 1.1 0 0 0-1.1-1.1h-1.1a1.1 1.1 0 0 0-1.1 1.1v4.6a.9.9 0 0 1-.9.9h-4.1a1.95 1.95 0 0 1-1.95-1.95v-8.3c0-.66.27-1.28.75-1.73z" />
    </svg>
  ),
  market: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round">
      <circle cx="10.6" cy="10.6" r="7.6" />
      <path d="m16.2 16.2 5.2 5.4" />
    </svg>
  ),
  quote: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" {...stroke}>
      <path d="M14.6 3.3H6.6a2.4 2.4 0 0 0-2.4 2.4v12.6a2.4 2.4 0 0 0 2.4 2.4h10.8a2.4 2.4 0 0 0 2.4-2.4V8.4z" />
      <path d="M8.6 11.3h4.2M8.6 15.2h6.8" />
    </svg>
  ),
  portfolio: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" {...stroke}>
      <path d="M11 4.7A8.4 8.4 0 1 0 19.4 13" />
      <path d="M14 2.9a7.1 7.1 0 0 1 7.1 7.1H14z" />
    </svg>
  ),
  trade: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" {...stroke}>
      <path d="M20.2 7.6H3.8m0 0 3.6-3.6M3.8 7.6l3.6 3.6M3.8 16.6h16.4m0 0-3.6-3.6m3.6 3.6-3.6 3.6" />
    </svg>
  ),
  navi: <img decoding="sync" src="/assets/img/navi-logo.png" width={24} height={24} alt="" />,
};

const TABS: [TabKey, string, string][] = [
  ["home", "Home", "/screens/00-streaming"],
  ["market", "Market", "#"],
  ["quote", "Quote", "#"],
  ["navi", "NAVI", "#"],
  ["portfolio", "Portfolio", "#"],
  ["trade", "Trade", "#"],
];

export default function TabBar({ active = "home" }: { active?: TabKey }) {
  return (
    <nav className="tabbar" aria-label="App navigation">
      {TABS.map(([key, label, href]) => (
        <a
          key={key}
          className={`tabbar__item${key === active ? " is-active" : ""}`}
          href={href}
          aria-current={key === active ? "page" : undefined}
        >
          <span className="tabbar__icon">{ICONS[key]}</span>
          <span className="tabbar__label">{label}</span>
        </a>
      ))}
    </nav>
  );
}
