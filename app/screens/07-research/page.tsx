import "@/styles/screen-07.css";
import SubHeader from "@/components/SubHeader";
import BottomBar from "@/components/BottomBar";
import type { Metadata } from "next";

// Generated from legacy/screens/07-research.html · Figma 6238:4630
export const metadata: Metadata = { title: "Research" };

export default function Page() {
  return (
    <>
      <SubHeader active="research" />
      <main className="frame frame--sub">
        {" "}
        {/* Morning Brief (6238:4634) */}{" "}
        <section className="section">
          {" "}
          <div className="section-head">
            {" "}
            <p className="section-head__title rs-brief-title">
              <span className="t-grad">{"Morning Brief"}</span>
              <span>{"🌤️"}</span>
            </p>{" "}
            <p className="t-cap c-mb100">{"Pre-market & overnight recap. Tap a card for full insights."}</p>{" "}
          </div>{" "}
          <div className="rs-scroller rs-brief">
            {" "}
            <article className="rs-brief-card" style={{ "--c": "#7e2a0c" } as React.CSSProperties}>
              {" "}
              <span className="tag rs-tag-s1">{"Morning Brief"}</span>{" "}
              <div className="rs-copy rs-copy--fill">
                {" "}
                <p className="t-s2">{"SET Index Poised to Open Higher on Global Tech Rally & Foreign Inflows"}</p>{" "}
                <p className="t-b2">
                  {
                    "Wall Street rebounded overnight led by AI and semiconductor stocks, while softer US bond yields support risk appetite across Asian equities ahead of today's MPC rate decision."
                  }
                </p>{" "}
              </div>{" "}
              <p className="rs-meta">
                <span>{"Yuanta Research"}</span>
                <span>{"•"}</span>
                <span>{"Today, 07:30"}</span>
              </p>{" "}
            </article>{" "}
            <article className="rs-brief-card" style={{ "--c": "var(--text-brand-strong)" } as React.CSSProperties}>
              {" "}
              <span className="tag">{"Overnight Summary"}</span>{" "}
              <div className="rs-copy">
                {" "}
                <p className="t-s2">{"US Stocks Advance as Treasury Yields Pull Back"}</p>{" "}
                <p className="t-b2">
                  {
                    " S&P 500 and Nasdaq closed in positive territory after benign inflation prints eased near-term rate hike concerns."
                  }
                </p>{" "}
              </div>{" "}
              <div className="rs-tags">
                {" "}
                <span className="tag">
                  {"S&P 500"}
                  <span className="sb c-green">{"+1.15%"}</span>
                </span>{" "}
                <span className="tag">
                  {"NASDAQ"}
                  <span className="sb c-green">{"+1.85%"}</span>
                </span>{" "}
              </div>{" "}
              <p className="rs-meta">{"Today, 06:30"}</p>{" "}
            </article>{" "}
            <article className="rs-brief-card" style={{ "--c": "var(--mb-400)" } as React.CSSProperties}>
              {" "}
              <span className="tag">{"Commodities & FX"}</span>{" "}
              <div className="rs-copy">
                {" "}
                <p className="t-s2">{"Brent Crude Steadies Above US$76; Baht Strengthens to 33.40"}</p>{" "}
                <p className="t-b2">
                  {
                    "Oil prices held gains on tighter inventory forecasts while the Thai Baht firmed alongside regional currencies on softer USD momentum."
                  }
                </p>{" "}
              </div>{" "}
              <div className="rs-tags">
                {" "}
                <span className="tag">
                  {"BRENT"}
                  <span className="sb c-green">{"+0.90%"}</span>
                </span>{" "}
                <span className="tag">
                  {"USD/THB"}
                  <span className="sb">{"33.40"}</span>
                </span>{" "}
              </div>{" "}
              <p className="rs-meta">{"Today, 06:15"}</p>{" "}
            </article>{" "}
            <article className="rs-brief-card" style={{ "--c": "var(--mb-200)" } as React.CSSProperties}>
              {" "}
              <span className="tag">{"Thai Market Outlook"}</span>{" "}
              <div className="rs-copy">
                {" "}
                <p className="t-s2">{"Today’s SET Strategy: Accumulate Domestic Consumption & Tourism Plays"}</p>{" "}
                <p className="t-b2">
                  {
                    "Expect SET Index to trade within the 1,455–1,475 range, supported by year-end stimulus expectations and strong foreign arrival numbers."
                  }
                </p>{" "}
              </div>{" "}
              <div className="rs-tags">
                {" "}
                <span className="tag">
                  {"BRENT"}
                  <span className="sb c-green">{"+0.90%"}</span>
                </span>{" "}
                <span className="tag">
                  {"USD/THB"}
                  <span className="sb">{"33.40"}</span>
                </span>{" "}
              </div>{" "}
              <p className="rs-meta">{"Today, 07:00"}</p>{" "}
            </article>{" "}
          </div>{" "}
        </section>{" "}
        {/* Strategy (6238:4721) */}{" "}
        <section className="section section--round rs-strat-sec">
          {" "}
          <div className="section-head">
            {" "}
            <p className="section-head__title t-grad nowrap" style={{ alignSelf: "flex-start" } as React.CSSProperties}>
              {"Strategy"}
            </p>{" "}
            <p className="t-cap c-mb200">{"Portfolio Positioning & Thematic Calls"}</p>{" "}
          </div>{" "}
          <div className="rs-scroller rs-strat" id="rs-strat">
            {" "}
            <article className="rs-strat-card">
              {" "}
              <span className="tag tag--grad">{"Daily Strategy"}</span>{" "}
              <div className="rs-copy">
                {" "}
                <p className="t-s2">{"Navigating Q4 Window Dressing: High-Conviction Dividend & Laggard Picks"}</p>{" "}
                <p className="t-b2">
                  {
                    "Institutional flows typically favor high-visibility earnings and dividend yielders entering year-end; we screen 8 names aligned with your holdings and watchlist."
                  }
                </p>{" "}
              </div>{" "}
              <div className="rs-strat-foot">
                {" "}
                <p className="rs-meta">
                  <span>{"Strategy Desk"}</span>
                  <span>{"•"}</span>
                  <span>{"Today, 08:30"}</span>
                </p>{" "}
                <a className="rs-btn-xs" href="#">
                  {"Read Report "}
                  <img className="ico ico-16" src="/assets/icons/caret-right-blue-16.svg" alt="" />
                </a>{" "}
              </div>{" "}
            </article>{" "}
            <article className="rs-strat-card">
              {" "}
              <span className="tag tag--grad">{"Sector Allocation"}</span>{" "}
              <div className="rs-copy">
                {" "}
                <p className="t-s2">{"Overweight Healthcare & Commerce on Resilient Domestic Demand"}</p>{" "}
                <p className="t-b2">
                  {
                    "Hospital operators and modern retail chains show superior margin protection and steady traffic heading into peak seasonal demand."
                  }
                </p>{" "}
              </div>{" "}
              <div className="rs-tags">
                {" "}
                <span className="tag">{"OVERWEIGHT"}</span>
                <span className="tag">{"DEFENSIVE"}</span> <span className="t-cap c-mb200">{"•"}</span>
                <span className="t-cap c-mb200">{"Yesterday"}</span>{" "}
              </div>{" "}
            </article>{" "}
            <article className="rs-strat-card">
              {" "}
              <span className="tag tag--grad">{"Portfolio Strategy"}</span>{" "}
              <div className="rs-copy">
                {" "}
                <p className="t-s2">
                  {"Yield-Hunting Playbook: Locking in 5%+ Dividend Yields Ahead of Rate Cuts"}
                </p>{" "}
                <p className="t-b2">
                  {
                    "Highlighting banking, energy, and REIT counters offering strong free cash flow coverage and attractive forward dividend yields."
                  }
                </p>{" "}
              </div>{" "}
              <div className="rs-tags">
                {" "}
                <span className="tag">
                  {"DIVIDEND YIELD"}
                  <span className="sb">{"> 5.0%"}</span>
                </span>{" "}
                <span className="t-cap c-mb200">{"•"}</span>
                <span className="t-cap c-mb200">{"Nov 28"}</span>{" "}
              </div>{" "}
            </article>{" "}
            <article className="rs-strat-card rs-strat-card--tight">
              {" "}
              <span className="tag tag--grad">{"Global Market"}</span>{" "}
              <div className="rs-copy">
                {" "}
                <p className="t-s2">{"US & China Tech Divergence: Tactical Rebalancing for Global Accounts"}</p>{" "}
                <p className="t-b2">
                  {
                    "Comparing valuation multiples and earnings revisions between US mega-cap tech and Asian semiconductor supply chains."
                  }
                </p>{" "}
              </div>{" "}
              <div className="rs-tags">
                {" "}
                <span className="tag">{"TACTICAL"}</span>
                <span className="tag">{"GLOBAL"}</span> <span className="t-cap c-mb200">{"•"}</span>
                <span className="t-cap c-mb200">{"Nov 27"}</span>{" "}
              </div>{" "}
            </article>{" "}
          </div>{" "}
          <div className="rs-dots" data-dots-for="rs-strat">
            <span className="is-active"></span>
            <span></span>
            <span></span>
          </div>{" "}
        </section>{" "}
        {/* Company (6243:7323) */}{" "}
        <section className="section rs-co-sec">
          {" "}
          <div className="section-head">
            {" "}
            <p className="section-head__title t-grad nowrap" style={{ alignSelf: "flex-start" } as React.CSSProperties}>
              {"Company"}
            </p>{" "}
            <p className="t-cap c-mb200">{"Single-Stock Updates & Earnings Notes"}</p>{" "}
          </div>{" "}
          <div className="rs-co-card">
            {" "}
            <p className="t-s2">{"Company Update"}</p>{" "}
            <div className="rs-line">
              <img src="/assets/icons/divider-256.svg" alt="" />
            </div>{" "}
            <div className="rs-co-scroller" id="rs-co">
              {" "}
              <article className="rs-co-item">
                {" "}
                <span className="tag rs-tick">{"CPALL"}</span>{" "}
                <div className="rs-copy">
                  {" "}
                  <p className="t-s2">{"Same-Store Sales Growth Accelerates in Q4"}</p>{" "}
                  <p className="t-b2">
                    {
                      "Maintained BUY rating with updated target price reflecting stronger high-margin ready-to-eat product mix and Makro synergy gains."
                    }
                  </p>{" "}
                </div>{" "}
                <div className="rs-tags">
                  {" "}
                  <span className="tag tag--dark">
                    <span className="sb c-green">{"BUY"}</span>
                    <span>{"•"}</span>
                    <span>{"TP: 72.00"}</span>
                  </span>{" "}
                  <span className="t-cap c-mb200">{"•"}</span>
                  <span className="t-cap c-mb200">{"Today, 09:10"}</span>{" "}
                </div>{" "}
              </article>{" "}
              <article className="rs-co-item">
                {" "}
                <span className="tag rs-tick">{"SCB"}</span>{" "}
                <div className="rs-copy">
                  {" "}
                  <p className="t-s2">{"Attractive 7.5% Dividend Yield Cushions Rate Cut Headwinds"}</p>{" "}
                  <p className="t-b2">
                    {
                      "Asset quality remains manageable with stable credit costs, while capital return policy continues to underpin total shareholder return."
                    }
                  </p>{" "}
                </div>{" "}
                <div className="rs-tags">
                  {" "}
                  <span className="tag tag--dark">
                    <span className="sb c-green">{"BUY"}</span>
                    <span>{"•"}</span>
                    <span>{"TP: 124.00"}</span>
                  </span>{" "}
                  <span className="t-cap c-mb200">{"•"}</span>
                  <span className="t-cap c-mb200">{"Yesterday"}</span>{" "}
                </div>{" "}
              </article>{" "}
              <article className="rs-co-item">
                {" "}
                <span className="tag rs-tick">{"PTT"}</span>{" "}
                <div className="rs-copy">
                  {" "}
                  <p className="t-s2">{"Steady Cash Flow Outlook Amid Normalized Refining Margins"}</p>{" "}
                  <p className="t-b2">
                    {
                      "Gas business recovery offsets softer petrochemical spreads; valuation remains undemanding at 0.8x PBV."
                    }
                  </p>{" "}
                </div>{" "}
                <div className="rs-tags">
                  {" "}
                  <span className="tag tag--dark">
                    <span className="sb" style={{ color: "var(--accent-orange)" } as React.CSSProperties}>
                      {"HOLD"}
                    </span>
                    <span>{"•"}</span>
                    <span>{"TP: 36.00"}</span>
                  </span>{" "}
                  <span className="t-cap c-mb200">{"•"}</span>
                  <span className="t-cap c-mb200">{"Yesterday"}</span>{" "}
                </div>{" "}
              </article>{" "}
            </div>{" "}
            <div className="rs-dots" data-dots-for="rs-co">
              <span className="is-active"></span>
              <span></span>
              <span></span>
            </div>{" "}
          </div>{" "}
          <article className="rs-earn">
            {" "}
            <span className="tag">{"Earnings Review"}</span>{" "}
            <div className="rs-copy">
              {" "}
              <p className="t-s2">{"Same-Store Sales Growth Accelerates in Q4"}</p>{" "}
              <p className="t-b2">
                {
                  "Maintained BUY rating with updated target price reflecting stronger high-margin ready-to-eat product mix and Makro synergy gains."
                }
              </p>{" "}
            </div>{" "}
            <div className="rs-tags">
              {" "}
              <span className="tag tag--dark">
                <span className="sb c-green">{"BUY"}</span>
                <span>{"•"}</span>
                <span>{"TP: 34.50"}</span>
              </span>{" "}
              <span className="t-cap c-mb200">{"•"}</span>
              <span className="t-cap c-mb200">{"Today, 08:45"}</span>{" "}
            </div>{" "}
          </article>{" "}
        </section>{" "}
        {/* All Research (6243:7420) */}{" "}
        <section className="section section--round rs-all-sec">
          {" "}
          <div className="section-head rs-all-head">
            {" "}
            <div className="rs-all-head__title">
              {" "}
              <p className="t-s1b nowrap">{"All Research"}</p>{" "}
              <img className="ico ico-16" src="/assets/icons/caret-down-white.svg" alt="" />{" "}
            </div>{" "}
            <p className="t-cap c-mb100">{"Tap any card for full research insights."}</p>{" "}
          </div>{" "}
          <div id="rs-list" style={{ display: "contents" } as React.CSSProperties}>
            <article className="rs-item">
              {" "}
              <div className="rs-item__tags">
                {" "}
                <span className="rs-pill rs-pill--hot">
                  <img src="/assets/icons/fire-simple.svg" alt="" />
                  {"อันดับ 1"}
                </span>{" "}
                <span className="rs-pill">{"หุ้นไทย"}</span> <span className="rs-pill">{"หุ้นต่างประเทศ"}</span>{" "}
                <span className="rs-pill rs-pill--purple">{"สินทรัพย์ของฉัน"}</span>{" "}
              </div>{" "}
              <div className="rs-item__body">
                {" "}
                <div className="rs-thumb">
                  <img src="/assets/img/research-thumb.png" alt="" />
                </div>{" "}
                <div className="rs-item__text">
                  {" "}
                  <div className="rs-item__row">
                    {" "}
                    <p className="t-b2 rs-item__title">
                      {"TRADING (Maintain) โดย YUANTA | บริษัท บางกอก เชน ฮอสปิทอล จำกัด (มหาชน) (BCH)"}
                    </p>{" "}
                    <img className="ico ico-16" src="/assets/icons/dots-three-vertical.svg" alt="More" />{" "}
                  </div>{" "}
                  <p className="rs-item__date">{"Today, 15:15"}</p>{" "}
                </div>{" "}
              </div>{" "}
            </article>
            <div className="rs-line">
              <img src="/assets/icons/divider-254.svg" alt="" />
            </div>
            <article className="rs-item">
              {" "}
              <div className="rs-item__tags">
                {" "}
                <span className="rs-pill rs-pill--hot">
                  <img src="/assets/icons/fire-simple.svg" alt="" />
                  {"อันดับ 1"}
                </span>{" "}
                <span className="rs-pill">{"หุ้นไทย"}</span> <span className="rs-pill">{"หุ้นต่างประเทศ"}</span>{" "}
                <span className="rs-pill rs-pill--purple">{"สินทรัพย์ของฉัน"}</span>{" "}
              </div>{" "}
              <div className="rs-item__body">
                {" "}
                <div className="rs-thumb">
                  <img src="/assets/img/research-thumb.png" alt="" />
                </div>{" "}
                <div className="rs-item__text">
                  {" "}
                  <div className="rs-item__row">
                    {" "}
                    <p className="t-b2 rs-item__title">
                      {"BUY (Upgrade) โดย YUANTA | บริษัท ปูนซิเมนต์ไทย จำกัด(มหาชน) (SCC)"}
                    </p>{" "}
                    <img className="ico ico-16" src="/assets/icons/dots-three-vertical.svg" alt="More" />{" "}
                  </div>{" "}
                  <p className="rs-item__date">{"Today, 12:55"}</p>{" "}
                </div>{" "}
              </div>{" "}
            </article>
            <div className="rs-line">
              <img src="/assets/icons/divider-254.svg" alt="" />
            </div>
            <article className="rs-item">
              {" "}
              <div className="rs-item__tags">
                {" "}
                <span className="rs-pill rs-pill--hot">
                  <img src="/assets/icons/fire-simple.svg" alt="" />
                  {"อันดับ 1"}
                </span>{" "}
                <span className="rs-pill">{"หุ้นไทย"}</span> <span className="rs-pill">{"หุ้นต่างประเทศ"}</span>{" "}
                <span className="rs-pill rs-pill--purple">{"สินทรัพย์ของฉัน"}</span>{" "}
              </div>{" "}
              <div className="rs-item__body">
                {" "}
                <div className="rs-thumb">
                  <img src="/assets/img/research-thumb.png" alt="" />
                </div>{" "}
                <div className="rs-item__text">
                  {" "}
                  <div className="rs-item__row">
                    {" "}
                    <p className="t-b2 rs-item__title">
                      {"Chart perspective Afternoon | บทวิเคราะห์ประจำวันที่ 30 พฤศจิกายน"}
                    </p>{" "}
                    <img className="ico ico-16" src="/assets/icons/dots-three-vertical.svg" alt="More" />{" "}
                  </div>{" "}
                  <p className="rs-item__date">{"Today, 12:55"}</p>{" "}
                </div>{" "}
              </div>{" "}
            </article>
            <div className="rs-line">
              <img src="/assets/icons/divider-254.svg" alt="" />
            </div>
            <article className="rs-item">
              {" "}
              <div className="rs-item__tags">
                {" "}
                <span className="rs-pill rs-pill--hot">
                  <img src="/assets/icons/fire-simple.svg" alt="" />
                  {"อันดับ 1"}
                </span>{" "}
                <span className="rs-pill">{"หุ้นไทย"}</span> <span className="rs-pill">{"หุ้นต่างประเทศ"}</span>{" "}
                <span className="rs-pill rs-pill--purple">{"สินทรัพย์ของฉัน"}</span>{" "}
              </div>{" "}
              <div className="rs-item__body rs-item__body--top">
                {" "}
                <div className="rs-thumb">
                  <img src="/assets/img/research-thumb.png" alt="" />
                </div>{" "}
                <div className="rs-item__text">
                  {" "}
                  <div className="rs-item__row">
                    {" "}
                    <p className="t-b2 rs-item__title">{"Chart perspective Morning"}</p>{" "}
                    <img className="ico ico-16" src="/assets/icons/dots-three-vertical.svg" alt="More" />{" "}
                  </div>{" "}
                  <p className="rs-item__date">{"Today, 12:49"}</p>{" "}
                </div>{" "}
              </div>{" "}
            </article>
            <div className="rs-line">
              <img src="/assets/icons/divider-254.svg" alt="" />
            </div>
            <article className="rs-item">
              {" "}
              <div className="rs-item__tags">
                {" "}
                <span className="rs-pill rs-pill--hot">
                  <img src="/assets/icons/fire-simple.svg" alt="" />
                  {"อันดับ 1"}
                </span>{" "}
                <span className="rs-pill">{"หุ้นไทย"}</span> <span className="rs-pill">{"หุ้นต่างประเทศ"}</span>{" "}
                <span className="rs-pill rs-pill--purple">{"สินทรัพย์ของฉัน"}</span>{" "}
              </div>{" "}
              <div className="rs-item__body rs-item__body--top">
                {" "}
                <div className="rs-thumb">
                  <img src="/assets/img/research-thumb.png" alt="" />
                </div>{" "}
                <div className="rs-item__text">
                  {" "}
                  <div className="rs-item__row">
                    {" "}
                    <p className="t-b2 rs-item__title">{"Wealth designs"}</p>{" "}
                    <img className="ico ico-16" src="/assets/icons/dots-three-vertical.svg" alt="More" />{" "}
                  </div>{" "}
                  <p className="rs-item__date">{"Today, 12:49"}</p>{" "}
                </div>{" "}
              </div>{" "}
            </article>
          </div>{" "}
          <a className="btn-plain" href="#">
            {"Discover More "}
            <img className="ico ico-18" src="/assets/icons/caret-right-blue.svg" alt="" />
          </a>{" "}
        </section>{" "}
      </main>
      <BottomBar />
    </>
  );
}
