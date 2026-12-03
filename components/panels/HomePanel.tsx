
// Panel content (header + ask bar live in components/app/YuantaApp). Generated from legacy/screens/01-home.html · Figma 6103:93687

export default function HomePanel() {
  return (
    <>
      <main className="frame frame--sub">
        {" "}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" } as React.CSSProperties}>
          {" "}
          {/* Greeting + reward cards */}{" "}
          <section className="qb-hero">
            {" "}
            <div className="qb-hero__greet">
              {" "}
              <p className="t-h5 nowrap">{"Afternoon🌤️, Mr. Anuphan!"}</p>{" "}
              <p className="t-b2">{"Good to see you! Here's your status and points."}</p>{" "}
            </div>{" "}
            <div className="qb-hero__cards">
              {" "}
              <div className="reward-card">
                {" "}
                <div className="reward-card__texture">
                  <div>
                    <img src="/assets/img/texture-silk.png" alt="" />
                  </div>
                </div>{" "}
                <div className="reward-card__row">
                  {" "}
                  <img
                    src="/assets/icons/points-color.svg"
                    alt=""
                    style={{ width: "35px", height: "35px", flex: "none" } as React.CSSProperties}
                  />{" "}
                  <div className="reward-card__text">
                    {" "}
                    <p
                      className="reward-card__value"
                      style={{ color: "var(--text-brand-strong)" } as React.CSSProperties}
                    >
                      {"12,450"}
                    </p>{" "}
                    <p className="reward-card__sub">{"คะแนนใช้ได้ถึง 25/12/69"}</p>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              <div className="reward-card reward-card--bronze">
                {" "}
                <div className="reward-card__texture">
                  <div>
                    <img src="/assets/img/texture-silk.png" alt="" />
                  </div>
                </div>{" "}
                <div className="reward-card__row">
                  {" "}
                  <div className="tier-logo">
                    <img src="/assets/icons/tier-bronze.svg" alt="" />
                  </div>{" "}
                  <div className="reward-card__text">
                    {" "}
                    <p
                      className="reward-card__value nowrap"
                      style={{ color: "var(--text-brand-secondary-strong)" } as React.CSSProperties}
                    >
                      {"Bronze"}
                    </p>{" "}
                    <p className="reward-card__sub">{"ระดับสมาชิก (840 RC)"}</p>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <p className="t-cap c-mb300" style={{ textAlign: "center" } as React.CSSProperties}>
              {"Latest update as of 3:30 PM"}
            </p>{" "}
          </section>{" "}
          {/* AI Daily Briefing */}{" "}
          <section className="section section--round qb-brief">
            {" "}
            <div className="qb-brief__head">
              {" "}
              <img className="ico ico-20" src="/assets/icons/sparkle-gradient.svg" alt="" />{" "}
              <div className="qb-brief__head-text">
                {" "}
                <p
                  className="section-head__title t-grad nowrap"
                  style={{ alignSelf: "flex-start" } as React.CSSProperties}
                >
                  {"AI Daily Briefing"}
                </p>{" "}
                <div className="qb-brief__meta">
                  {" "}
                  <p className="t-cap c-mb200 nowrap">{"AI summary (3:30 PM). Accuracy may vary."}</p>{" "}
                  <img className="ico ico-16" src="/assets/icons/caret-down.svg" alt="" />{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div className="qb-story">
              {" "}
              <div className="qb-story__title">
                {" "}
                <p className="t-s2">{"Today's Market Story"}</p>{" "}
                <img
                  src="/assets/icons/speaker-high.svg"
                  alt=""
                  style={{ width: "18px", height: "18px", flex: "none" } as React.CSSProperties}
                />{" "}
              </div>{" "}
              <p className="t-b2">
                {
                  "US technology stocks continued to outperform as AI spending remains resilient. Thai tourism-related sectors are benefiting from stronger visitor arrivals while bond markets are increasingly pricing rate cuts for late Q3."
                }
              </p>{" "}
              <p className="t-s2">{"What Matters To You"}</p>{" "}
              <div className="qb-point">
                {" "}
                <span
                  className="noti-dot"
                  style={{ "--dot": "var(--accent-orange)" } as React.CSSProperties}
                ></span>{" "}
                <p className="t-b2" style={{ flex: "1 0 0", minWidth: "1px" } as React.CSSProperties}>
                  <b>{"CPALL"}</b>
                  {" upgraded to 'Buy' in recent Yuanta Research note regarding domestic consumption recovery."}
                </p>{" "}
              </div>{" "}
              <div className="qb-point">
                {" "}
                <span className="noti-dot" style={{ "--dot": "var(--accent-blue)" } as React.CSSProperties}></span>{" "}
                <p className="t-b2" style={{ flex: "1 0 0", minWidth: "1px" } as React.CSSProperties}>
                  {"Your "}
                  <b>{"Global Bond Portfolio"}</b>
                  {" generated income this week. Consider reinvesting."}
                </p>{" "}
              </div>{" "}
            </div>{" "}
            <div className="qb-feedback">
              {" "}
              <button>
                <img className="ico ico-18" src="/assets/icons/thumbs-up.svg" alt="Like" />
              </button>{" "}
              <button>
                <img className="ico ico-18" src="/assets/icons/thumbs-down.svg" alt="Dislike" />
              </button>{" "}
              <button>
                <img className="ico ico-18" src="/assets/icons/arrows-clockwise.svg" alt="Regenerate" />
              </button>{" "}
              <button>
                <img className="ico ico-18" src="/assets/icons/copy.svg" alt="Copy" />
              </button>{" "}
            </div>{" "}
            <a className="btn-plain" href="/yuanta-service?screen=02-ai-assistant" data-nav="">
              {"Read Full Brief "}
              <img className="ico ico-18" src="/assets/icons/caret-right-blue.svg" alt="" />
            </a>{" "}
            <div className="divider"></div>{" "}
            <div className="qb-actions">
              {" "}
              <div className="qb-actions__head">
                {" "}
                <div style={{ display: "flex", gap: "8px", alignItems: "center" } as React.CSSProperties}>
                  {" "}
                  <img className="ico ico-20" src="/assets/icons/magic-wand.svg" alt="" />{" "}
                  <p className="section-head__title t-grad nowrap">{"Quick Actions"}</p>{" "}
                </div>{" "}
                <img className="ico ico-18" src="/assets/icons/caret-right-section.svg" alt="" />{" "}
              </div>{" "}
              <div className="qb-actions__menus">
                {" "}
                <a className="menu" href="/yuanta-service?screen=04-explore-transactions" data-nav="">
                  {" "}
                  <span className="menu__icon">
                    <img src="/assets/icons/wallet-plus.svg" alt="" />
                  </span>{" "}
                  <span className="menu__label">{"Deposit"}</span>{" "}
                </a>{" "}
                <a className="menu" href="/yuanta-service?screen=02-ai-assistant" data-nav="">
                  {" "}
                  <span
                    className="menu__icon"
                    style={{ border: "1px solid var(--border-default)" } as React.CSSProperties}
                  >
                    <img src="/assets/icons/robot.svg" alt="" />
                  </span>{" "}
                  <span className="menu__label">{"Ask AI"}</span>{" "}
                </a>{" "}
                <a className="menu" href="/yuanta-service?screen=07-research" data-nav="">
                  {" "}
                  <span
                    className="menu__icon"
                    style={{ border: "1px solid var(--border-default)" } as React.CSSProperties}
                  >
                    <img src="/assets/icons/robot.svg" alt="" />
                  </span>{" "}
                  <span className="menu__label">{"Research"}</span>{" "}
                </a>{" "}
                <a className="menu" href="/yuanta-service?screen=10-wealth" data-nav="">
                  {" "}
                  <span
                    className="menu__icon"
                    style={{ border: "1px solid var(--border-default)" } as React.CSSProperties}
                  >
                    <img src="/assets/icons/robot.svg" alt="" />
                  </span>{" "}
                  <span className="menu__label">{"Wealth"}</span>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
          </section>{" "}
        </div>{" "}
        {/* Key Opportunities Today */}{" "}
        <section className="section section--round qb-opps">
          {" "}
          <div className="section-head" style={{ minHeight: "48px" } as React.CSSProperties}>
            {" "}
            <p className="t-s1b nowrap">
              {"Key Opportunities Today"}
            </p>{" "}
            <p className="t-cap c-mb100">{"Tap any card for full research insights."}</p>{" "}
          </div>{" "}
          <div className="opp-scroller">
            {" "}
            <a className="opp-card" href="/yuanta-service?screen=07-research" data-nav="">
              {" "}
              <div className="opp-card__text">
                {" "}
                <p className="t-s2">{"Dividend plays in Thai Energy sector"}</p>{" "}
                <p className="t-b2">
                  {"High yield opportunities amidst stable oil prices and upcoming dividend season."}
                </p>{" "}
              </div>{" "}
              <div className="opp-card__tags">
                <span className="tag tag--grad">{"Research Idea"}</span>
                <span className="tag">{"PTTEP"}</span>
                <span className="tag">{"TOP"}</span>
              </div>{" "}
            </a>{" "}
            <a className="opp-card" href="/yuanta-service?screen=09-yt-products" data-nav="">
              {" "}
              <div className="opp-card__text">
                {" "}
                <p className="t-s2">{"Capture Japanese Market Growth"}</p>{" "}
                <p className="t-b2">{"Invest in top Japanese companies directly through Thai baht with JAPAN19."}</p>{" "}
              </div>{" "}
              <div className="opp-card__tags">
                <span className="tag tag--grad">{"DR19 Theme"}</span>
                <span className="tag">{"JAPAN19"}</span>
              </div>{" "}
            </a>{" "}
          </div>{" "}
        </section>{" "}
        {/* Block Trade Hub */}{" "}
        <section className="section section--round" style={{ background: "var(--bg-app)" } as React.CSSProperties}>
          {" "}
          <div className="section-head">
            {" "}
            <p className="section-head__title t-grad nowrap" style={{ alignSelf: "flex-start" } as React.CSSProperties}>
              {"Block Trade Hub"}
            </p>{" "}
            <p className="t-cap c-mb200">{"Trade rising and falling markets with leverage."}</p>{" "}
          </div>{" "}
          <div className="stat-pair">
            {" "}
            <div className="stat-box">
              {" "}
              <p className="t-cap ellipsis">{"Market Sentiment"}</p>{" "}
              <div className="stat-box__value">
                <img className="ico ico-24" src="/assets/icons/trend-up.svg" alt="" />
                <span>{"Bullish"}</span>
              </div>{" "}
            </div>{" "}
            <div className="stat-box stat-box--tight">
              {" "}
              <p className="t-cap ellipsis">{"Active Ideas"}</p>{" "}
              <div className="stat-box__value">
                <span>{"12"}</span>
                <span>{"Opportunities"}</span>
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <a className="row-link" href="/yuanta-service?screen=08-block-trade" data-nav="">
            {" "}
            <div className="row-link__body">
              {" "}
              <img className="ico ico-24" src="/assets/icons/calculator.svg" alt="" />{" "}
              <div className="row-link__text">
                {" "}
                <p className="t-s2">{"Margin Calculator"}</p>{" "}
                <p className="t-cap c-ph">{"Estimate margin and profit/loss for Long/Short positions."}</p>{" "}
              </div>{" "}
            </div>{" "}
            <img className="ico ico-18" src="/assets/icons/caret-right.svg" alt="" />{" "}
          </a>{" "}
          <a className="row-link" href="/yuanta-service?screen=08-block-trade" data-nav="">
            {" "}
            <div className="row-link__body">
              {" "}
              <img className="ico ico-24" src="/assets/icons/book-open-user.svg" alt="" />{" "}
              <div className="row-link__text">
                {" "}
                <p className="t-s2">{"Learning Center"}</p>{" "}
                <p className="t-cap c-ph">{"Video tutorials and beginner guides on block trading and leverage."}</p>{" "}
              </div>{" "}
            </div>{" "}
            <img className="ico ico-18" src="/assets/icons/caret-right.svg" alt="" />{" "}
          </a>{" "}
          <a className="btn-plain" href="/yuanta-service?screen=08-block-trade" data-nav="">
            {"Discover More "}
            <img className="ico ico-18" src="/assets/icons/caret-right-blue.svg" alt="" />
          </a>{" "}
        </section>{" "}
        {/* Wealth Solutions */}{" "}
        <section className="section section--round" style={{ background: "var(--bg-app)" } as React.CSSProperties}>
          {" "}
          <div className="section-head">
            {" "}
            <p className="section-head__title t-grad nowrap" style={{ alignSelf: "flex-start" } as React.CSSProperties}>
              {"Wealth Solutions"}
            </p>{" "}
            <p className="t-cap c-mb200">{"Tailored strategies to grow and protect your wealth."}</p>{" "}
          </div>{" "}
          <div className="tag-grid">
            {" "}
            <div className="tag-grid__row">
              {" "}
              <a className="tag tag--outline" href="/yuanta-service?screen=10-wealth" data-nav="">
                <img
                  className="ico ico-18"
                  src="/assets/icons/structured-products.svg"
                  alt=""
                  style={{ padding: "0.75px" } as React.CSSProperties}
                />
                {"Structured Notes"}
              </a>{" "}
              <a className="tag tag--outline" href="/yuanta-service?screen=10-wealth" data-nav="">
                <img
                  className="ico ico-18"
                  src="/assets/icons/global.svg"
                  alt=""
                  style={{ padding: "0.86px 0.75px" } as React.CSSProperties}
                />
                {"Global Bonds"}
              </a>{" "}
            </div>{" "}
            <div className="tag-grid__row">
              {" "}
              <a className="tag tag--outline" href="/yuanta-service?screen=10-wealth" data-nav="">
                <img
                  className="ico ico-18"
                  src="/assets/icons/fund.svg"
                  alt=""
                  style={{ padding: "0.75px 1.215px" } as React.CSSProperties}
                />
                {"Mutual Funds"}
              </a>{" "}
              <a className="tag tag--outline" href="/yuanta-service?screen=10-wealth" data-nav="">
                <img
                  className="ico ico-18"
                  src="/assets/icons/margin.svg"
                  alt=""
                  style={{ padding: "0.75px 0.93px" } as React.CSSProperties}
                />
                {"Private Fund"}
              </a>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        {/* YT Products Hub */}{" "}
        <section className="section" style={{ background: "var(--bg-app)" } as React.CSSProperties}>
          {" "}
          <div className="section-head">
            {" "}
            <p className="section-head__title t-grad nowrap" style={{ alignSelf: "flex-start" } as React.CSSProperties}>
              {"YT Products Hub"}
            </p>{" "}
            <p className="t-cap c-mb200">{"Global themes via DR19, tactical leverage via DW19."}</p>{" "}
          </div>{" "}
          <div className="yt-split">
            {" "}
            <div className="yt-split__col">
              {" "}
              <p className="t-cap ellipsis">{"Top Global DR"}</p>{" "}
              <div className="yt-split__val">
                <span className="name">{"TAIWAN19"}</span>
                <span className="c-green nowrap">{"+1.2%"}</span>
              </div>{" "}
            </div>{" "}
            <div className="yt-split__sep"></div>{" "}
            <div className="yt-split__col" style={{ justifyContent: "flex-start" } as React.CSSProperties}>
              {" "}
              <p className="t-cap ellipsis">{"Hot DW Underlying"}</p>{" "}
              <div className="yt-split__val" style={{ gap: "4px" } as React.CSSProperties}>
                <span className="name">{"DELTA"}</span>
                <span className="c-green nowrap">{"+4.1%"}</span>
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div className="theme-card">
            {" "}
            <p className="t-s2">{"Trending Global Themes "}</p>{" "}
            <div className="divider" style={{ borderColor: "var(--mb-400)" } as React.CSSProperties}></div>{" "}
            <a className="theme-row" href="/yuanta-service?screen=09-yt-products" data-nav="">
              {" "}
              <div className="theme-row__body">
                {" "}
                <div className="theme-row__line">
                  <p className="t-s2">{"AI & Semiconductor"}</p>
                  <p className="t-s2 c-green nowrap">{"+12.4% YTD"}</p>
                </div>{" "}
                <div className="theme-row__line">
                  {" "}
                  <p className="t-cap c-ph" style={{ flex: "1 0 0", minWidth: "1px" } as React.CSSProperties}>
                    {"15.2k Investors"}
                  </p>{" "}
                  <span className="tag tag--dark tag--sm">
                    <img
                      className="ico ico-12"
                      src="/assets/icons/flag-taiwan.svg"
                      alt=""
                      style={{ padding: "0.75px" } as React.CSSProperties}
                    />
                    {"Taiwan Market "}
                  </span>{" "}
                </div>{" "}
              </div>{" "}
              <img className="ico ico-18" src="/assets/icons/caret-right.svg" alt="" />{" "}
            </a>{" "}
            <a className="theme-row" href="/yuanta-service?screen=09-yt-products" data-nav="">
              {" "}
              <div className="theme-row__body">
                {" "}
                <div className="theme-row__line">
                  <p className="t-s2">{"Corporate Recovery "}</p>
                  <p className="t-s2 c-green nowrap">{"+8.1% YTD"}</p>
                </div>{" "}
                <div className="theme-row__line">
                  {" "}
                  <p className="t-cap c-ph" style={{ flex: "1 0 0", minWidth: "1px" } as React.CSSProperties}>
                    {"12.8k Investors"}
                  </p>{" "}
                  <span className="tag tag--dark tag--sm">
                    <img
                      className="ico ico-12"
                      src="/assets/icons/flag-japan.svg"
                      alt=""
                      style={{ padding: "0.75px" } as React.CSSProperties}
                    />
                    {"Japan Market "}
                  </span>{" "}
                </div>{" "}
              </div>{" "}
              <img className="ico ico-18" src="/assets/icons/caret-right.svg" alt="" />{" "}
            </a>{" "}
          </div>{" "}
          <a className="row-link" href="/yuanta-service?screen=09-yt-products" data-nav="">
            {" "}
            <div className="row-link__body">
              {" "}
              <img className="ico ico-24" src="/assets/icons/book-open-user.svg" alt="" />{" "}
              <div className="row-link__text">
                {" "}
                <p className="t-s2">{"Learning Center"}</p>{" "}
                <p className="t-cap c-ph">{"Master global investing and leverage with quick videos and guides."}</p>{" "}
              </div>{" "}
            </div>{" "}
            <img className="ico ico-18" src="/assets/icons/caret-right.svg" alt="" />{" "}
          </a>{" "}
          <a className="btn-plain" href="/yuanta-service?screen=09-yt-products" data-nav="">
            {"Discover More "}
            <img className="ico ico-18" src="/assets/icons/caret-right-blue.svg" alt="" />
          </a>{" "}
        </section>{" "}
      </main>
    </>
  );
}
