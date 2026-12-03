import ChipsScroll from "./ChipsScroll";

/* Shared Sub Header (fixed): status bar, "‹ Home" (→ Streaming), title, chip row.
   One instance for the whole app (components/app/YuantaApp); chip taps switch panel in place.
   SHOW_TOP_BARS = false hides the status-bar mock and the "‹ Home · YUANTA Services" row
   (header = chip row only, 52px; CSS var --hdr-h). Set it to true to bring them back (143px)
   and restore --hdr-h in styles/components.css. */
const SHOW_TOP_BARS = false;
const ICON = "/assets/icons/";

export const SERVICE_TABS = [
  ["home", "Home", "/yuanta-service?screen=01-home"],
  ["research", "Research", "/yuanta-service?screen=07-research"],
  ["block-trade", "Block Trade", "/yuanta-service?screen=08-block-trade"],
  ["yt-products", "YT Products", "/yuanta-service?screen=09-yt-products"],
  ["wealth", "Wealth", "/yuanta-service?screen=10-wealth"],
] as const;

export type ServiceTab = (typeof SERVICE_TABS)[number][0] | "none";

export function StatusBar() {
  return (
    <div className="status-bar">
      <div className="status-bar__time">9:41</div>
      <div className="status-bar__right">
        <img decoding="sync" src={`${ICON}sb-signal.svg`} alt="" style={{ width: "16.5px", height: "10px" }} />
        <img decoding="sync" src={`${ICON}sb-wifi.svg`} alt="" style={{ width: "14.053px", height: "10px" }} />
        <img decoding="sync" src={`${ICON}sb-battery.svg`} alt="" style={{ width: "26.5px", height: "12px" }} />
      </div>
    </div>
  );
}

export default function SubHeader({
  active = "home",
  title = "YUANTA Services",
  back = "Home",
  chipsScroll = 0,
  noChips = false,
  glideChips = true,
}: {
  active?: ServiceTab;
  title?: string;
  back?: string;
  /** px to pre-scroll the chip row (Figma variants show it scrolled) */
  chipsScroll?: number;
  noChips?: boolean;
  /** animate the chip row to the active chip when it changes (in-app switches) */
  glideChips?: boolean;
}) {
  return (
    <header className="subheader">
      {SHOW_TOP_BARS && <StatusBar />}
      {SHOW_TOP_BARS && (
        <div className="subheader__nav">
          {/* "‹ Home" always returns to the Streaming app (entry point of the flow) */}
          <a className="subheader__back" href="/">
            <img decoding="sync" className="ico ico-20" src={`${ICON}caret-left-blue.svg`} alt="" />
            <span>{back}</span>
          </a>
          <div className="subheader__title">{title}</div>
          <div className="subheader__back subheader__back--ghost" aria-hidden="true">
            <img decoding="sync" className="ico ico-20" src={`${ICON}caret-left-hidden.svg`} alt="" />
            <span>{back}</span>
          </div>
        </div>
      )}
      {!noChips && (
        <div className="subheader__chips-row">
          <div className="ys-logo">
            <img decoding="sync" src="/assets/img/yuanta-services-icon.png" alt="YUANTA Services" />
          </div>
          <ChipsScroll scroll={chipsScroll} active={active} glide={glideChips}>
            {SERVICE_TABS.map(([key, label, href]) => (
              <a key={key} className={`chip${key === active ? " is-active" : ""}`} href={href}>
                {label}
              </a>
            ))}
          </ChipsScroll>
        </div>
      )}
    </header>
  );
}
