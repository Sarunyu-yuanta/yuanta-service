import "@/styles/screen-08.css";
import SubHeader from "@/components/SubHeader";
import BottomBar from "@/components/BottomBar";
import BlockTradeClient from "@/components/BlockTradeClient";
import type { Metadata } from "next";

// Generated from legacy/screens/09-yt-products.html · Figma 6296:7127
export const metadata: Metadata = { title: "YT Products" };

export default function Page() {
  return (
    <>
      <SubHeader active="yt-products" />
      <main className="frame frame--sub bt-frame bt-frame--09">
        {" "}
        <div
          data-tabs-scope=""
          style={{ display: "flex", flexDirection: "column", alignItems: "center" } as React.CSSProperties}
        >
          {" "}
          {/* YT Products Hub */}{" "}
          <section className="bt-hero">
            {" "}
            <div className="bt-head">
              {" "}
              <p
                className="section-head__title t-grad nowrap"
                style={{ alignSelf: "flex-start" } as React.CSSProperties}
              >
                {"YT Products Hub"}
              </p>{" "}
              <p className="t-cap">{"Global themes via DR19, tactical leverage via DW19."}</p>{" "}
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
          </section>{" "}
          {/* DR19 / DW19 tabs + Trending themes */}{" "}
          <section className="bt-block bt-block--tabs">
            {" "}
            <div className="bt-tabs">
              {" "}
              <div className="bt-tabs__row" data-tabs="">
                {" "}
                <button data-tab="dr" className="is-active">
                  {"DR19 Global"}
                </button>{" "}
                <button data-tab="dw">{"DW19 Tactical"}</button>{" "}
              </div>{" "}
              <div className="bt-tabs__track">
                <span className="bt-tabs__bar"></span>
              </div>{" "}
            </div>{" "}
            <div className="theme-card bt-theme" data-panel="dr">
              {" "}
              <p className="t-s2">{"Trending Global Themes "}</p> <div className="bt-line"></div>{" "}
              <a className="theme-row" href="#">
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
              <a className="theme-row" href="#">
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
            <div className="theme-card bt-theme" data-panel="dw" hidden>
              {" "}
              <p className="t-s2">{"Hot DW Underlyings "}</p> <div className="bt-line"></div>{" "}
              <a className="theme-row" href="#">
                {" "}
                <div className="theme-row__body">
                  {" "}
                  <div className="theme-row__line">
                    <p className="t-s2">{"DELTA"}</p>
                    <p className="t-s2 c-green nowrap">{"+4.1% Today"}</p>
                  </div>{" "}
                  <div className="theme-row__line">
                    {" "}
                    <p className="t-cap c-ph" style={{ flex: "1 0 0", minWidth: "1px" } as React.CSSProperties}>
                      {"24 DW series available"}
                    </p>{" "}
                    <span className="tag tag--dark tag--sm">{"Call / Put"}</span>{" "}
                  </div>{" "}
                </div>{" "}
                <img className="ico ico-18" src="/assets/icons/caret-right.svg" alt="" />{" "}
              </a>{" "}
              <a className="theme-row" href="#">
                {" "}
                <div className="theme-row__body">
                  {" "}
                  <div className="theme-row__line">
                    <p className="t-s2">{"SET50 Index"}</p>
                    <p className="t-s2 c-red nowrap">{"-0.8% Today"}</p>
                  </div>{" "}
                  <div className="theme-row__line">
                    {" "}
                    <p className="t-cap c-ph" style={{ flex: "1 0 0", minWidth: "1px" } as React.CSSProperties}>
                      {"18 DW series available"}
                    </p>{" "}
                    <span className="tag tag--dark tag--sm">{"Call / Put"}</span>{" "}
                  </div>{" "}
                </div>{" "}
                <img className="ico ico-18" src="/assets/icons/caret-right.svg" alt="" />{" "}
              </a>{" "}
            </div>{" "}
          </section>{" "}
          {/* Featured products */}{" "}
          <section className="bt-block bt-block--list">
            {" "}
            <div data-panel="dr" style={{ display: "contents" } as React.CSSProperties}>
              {" "}
              <div className="bt-rowhead">
                {" "}
                <p className="t-s2">{"Featured DR19 Products "}</p>{" "}
                <a className="bt-viewall" href="#">
                  {"View All"}
                  <img className="ico ico-16" src="/assets/icons/caret-right-blue-16.svg" alt="" />
                </a>{" "}
              </div>{" "}
              <div className="bt-chips" data-chip-group="">
                {" "}
                <button className="chip is-active">
                  {"Market"}
                  <img src="/assets/icons/caret-down-14-white.svg" alt="" />
                </button>{" "}
                <button className="chip">
                  {"Theme"}
                  <img src="/assets/icons/caret-down-14-grey.svg" alt="" />
                </button>{" "}
                <button className="chip">{"High Growth"}</button>{" "}
                <button className="chip">{"Income / Dividend"}</button>{" "}
              </div>{" "}
              <div className="bt-card">
                {" "}
                <div className="bt-card__top bt-card__top--tight">
                  {" "}
                  <div className="bt-card__name">
                    <p>{"TAIWAN19"}</p>
                    <span className="bt-chg">{"+1.25% "}</span>
                  </div>{" "}
                  <div className="bt-card__sub">
                    <span>{"Yuanta Taiwan Top 50 ETF DR "}</span>
                    <span>{"฿ 42.50 "}</span>
                  </div>{" "}
                </div>{" "}
                <div style={{ display: "flex", gap: "4px", alignItems: "center" } as React.CSSProperties}>
                  <span className="tag">{"Taiwan"}</span>
                  <span className="tag">{"Tech & Semi "}</span>
                  <span className="tag">{"Div Yield ~3.5%"}</span>
                </div>{" "}
                <div className="bt-actions bt-actions--full">
                  {" "}
                  <a className="bt-btn bt-btn--outline" href="/screens/07-research" data-nav="">
                    <img src="/assets/icons/book-open-text.svg" alt="" />
                    {"Research"}
                  </a>{" "}
                  <a className="bt-btn bt-btn--grad bt-btn--fill" href="#">
                    {"Trade Now"}
                  </a>{" "}
                </div>{" "}
              </div>{" "}
              <div className="bt-card">
                {" "}
                <div className="bt-card__top bt-card__top--tight">
                  {" "}
                  <div className="bt-card__name">
                    <p>{"TAIWAN19"}</p>
                    <span className="bt-chg">{"+1.25% "}</span>
                  </div>{" "}
                  <div className="bt-card__sub">
                    <span>{"Yuanta Taiwan Top 50 ETF DR "}</span>
                    <span>{"฿ 42.50 "}</span>
                  </div>{" "}
                </div>{" "}
                <div style={{ display: "flex", gap: "4px", alignItems: "center" } as React.CSSProperties}>
                  <span className="tag">{"Taiwan"}</span>
                  <span className="tag">{"Tech & Semi "}</span>
                  <span className="tag">{"Div Yield ~3.5%"}</span>
                </div>{" "}
                <div className="bt-actions bt-actions--full">
                  {" "}
                  <a className="bt-btn bt-btn--outline" href="/screens/07-research" data-nav="">
                    <img src="/assets/icons/book-open-text.svg" alt="" />
                    {"Research"}
                  </a>{" "}
                  <a className="bt-btn bt-btn--grad bt-btn--fill" href="#">
                    {"Trade Now"}
                  </a>{" "}
                </div>{" "}
              </div>{" "}
              <div className="bt-card">
                {" "}
                <div className="bt-card__top bt-card__top--tight">
                  {" "}
                  <div className="bt-card__name">
                    <p>{"TAIWAN19"}</p>
                    <span className="bt-chg">{"+1.25% "}</span>
                  </div>{" "}
                  <div className="bt-card__sub">
                    <span>{"Yuanta Taiwan Top 50 ETF DR "}</span>
                    <span>{"฿ 42.50 "}</span>
                  </div>{" "}
                </div>{" "}
                <div style={{ display: "flex", gap: "4px", alignItems: "center" } as React.CSSProperties}>
                  <span className="tag">{"Taiwan"}</span>
                  <span className="tag">{"Tech & Semi "}</span>
                  <span className="tag">{"Div Yield ~3.5%"}</span>
                </div>{" "}
                <div className="bt-actions bt-actions--full">
                  {" "}
                  <a className="bt-btn bt-btn--outline" href="/screens/07-research" data-nav="">
                    <img src="/assets/icons/book-open-text.svg" alt="" />
                    {"Research"}
                  </a>{" "}
                  <a className="bt-btn bt-btn--grad bt-btn--fill" href="#">
                    {"Trade Now"}
                  </a>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div data-panel="dw" style={{ display: "contents" } as React.CSSProperties} hidden>
              {" "}
              <div className="bt-rowhead">
                {" "}
                <p className="t-s2">{"Featured DW19 Products "}</p>{" "}
                <a className="bt-viewall" href="#">
                  {"View All"}
                  <img className="ico ico-16" src="/assets/icons/caret-right-blue-16.svg" alt="" />
                </a>{" "}
              </div>{" "}
              <div className="bt-chips" data-chip-group="">
                {" "}
                <button className="chip is-active">
                  {"Underlying"}
                  <img src="/assets/icons/caret-down-14-white.svg" alt="" />
                </button>{" "}
                <button className="chip">
                  {"Type"}
                  <img src="/assets/icons/caret-down-14-grey.svg" alt="" />
                </button>{" "}
                <button className="chip">{"Near Expiry"}</button> <button className="chip">{"High Gearing"}</button>{" "}
              </div>{" "}
              <div className="bt-card">
                {" "}
                <div className="bt-card__top bt-card__top--tight">
                  {" "}
                  <div className="bt-card__name">
                    <p>{"DELTA19C2601A"}</p>
                    <span className="bt-chg">{"+4.10%"}</span>
                  </div>{" "}
                  <div className="bt-card__sub">
                    <span>{"Call DW on DELTA · Exp 15/01/26"}</span>
                    <span>{"฿ 0.86"}</span>
                  </div>{" "}
                </div>{" "}
                <div style={{ display: "flex", gap: "4px", alignItems: "center" } as React.CSSProperties}>
                  <span className="tag">{"Call"}</span>
                  <span className="tag">{"Gearing 6.2x"}</span>
                  <span className="tag">{"Sensitivity Low"}</span>
                </div>{" "}
                <div className="bt-actions bt-actions--full">
                  {" "}
                  <a className="bt-btn bt-btn--outline" href="/screens/07-research" data-nav="">
                    <img src="/assets/icons/book-open-text.svg" alt="" />
                    {"Research"}
                  </a>{" "}
                  <a className="bt-btn bt-btn--grad bt-btn--fill" href="#">
                    {"Trade Now"}
                  </a>{" "}
                </div>{" "}
              </div>{" "}
              <div className="bt-card">
                {" "}
                <div className="bt-card__top bt-card__top--tight">
                  {" "}
                  <div className="bt-card__name">
                    <p>{"SET5019P2512B"}</p>
                    <span className="bt-chg bt-chg--down">{"-2.40%"}</span>
                  </div>{" "}
                  <div className="bt-card__sub">
                    <span>{"Put DW on SET50 Index · Exp 30/12/25"}</span>
                    <span>{"฿ 0.42"}</span>
                  </div>{" "}
                </div>{" "}
                <div style={{ display: "flex", gap: "4px", alignItems: "center" } as React.CSSProperties}>
                  <span className="tag">{"Put"}</span>
                  <span className="tag">{"Gearing 9.8x"}</span>
                  <span className="tag">{"Hedge"}</span>
                </div>{" "}
                <div className="bt-actions bt-actions--full">
                  {" "}
                  <a className="bt-btn bt-btn--outline" href="/screens/07-research" data-nav="">
                    <img src="/assets/icons/book-open-text.svg" alt="" />
                    {"Research"}
                  </a>{" "}
                  <a className="bt-btn bt-btn--grad bt-btn--fill" href="#">
                    {"Trade Now"}
                  </a>{" "}
                </div>{" "}
              </div>{" "}
              <div className="bt-card">
                {" "}
                <div className="bt-card__top bt-card__top--tight">
                  {" "}
                  <div className="bt-card__name">
                    <p>{"AOT19C2602A"}</p>
                    <span className="bt-chg">{"+3.05%"}</span>
                  </div>{" "}
                  <div className="bt-card__sub">
                    <span>{"Call DW on AOT · Exp 20/02/26"}</span>
                    <span>{"฿ 0.55"}</span>
                  </div>{" "}
                </div>{" "}
                <div style={{ display: "flex", gap: "4px", alignItems: "center" } as React.CSSProperties}>
                  <span className="tag">{"Call"}</span>
                  <span className="tag">{"Gearing 7.4x"}</span>
                  <span className="tag">{"Tourism"}</span>
                </div>{" "}
                <div className="bt-actions bt-actions--full">
                  {" "}
                  <a className="bt-btn bt-btn--outline" href="/screens/07-research" data-nav="">
                    <img src="/assets/icons/book-open-text.svg" alt="" />
                    {"Research"}
                  </a>{" "}
                  <a className="bt-btn bt-btn--grad bt-btn--fill" href="#">
                    {"Trade Now"}
                  </a>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </section>{" "}
        </div>{" "}
        {/* Ask YSinvest AI */}{" "}
        <section className="bt-block bt-block--ai">
          {" "}
          <div className="bt-ai">
            {" "}
            <img className="ico ico-20" src="/assets/icons/sparkle-gradient.svg" alt="" />{" "}
            <div className="bt-ai__body">
              {" "}
              <div className="bt-head">
                {" "}
                <p
                  className="section-head__title t-grad nowrap"
                  style={{ alignSelf: "flex-start" } as React.CSSProperties}
                >
                  {"Ask YSinvest AI"}
                </p>{" "}
                <p className="t-cap">{"Suggested questions to explore"}</p>{" "}
              </div>{" "}
              <div className="bt-ai__tags">
                {" "}
                <a href="/screens/02-ai-assistant" data-nav="">
                  {"Compare AOT vs DELTA setup "}
                </a>{" "}
                <a href="/screens/02-ai-assistant" data-nav="">
                  {"Explain margin call risks"}
                </a>{" "}
                <a href="/screens/02-ai-assistant" data-nav="">
                  {"How does Shorting work?"}
                </a>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        {/* Learning Center */}{" "}
        <section className="bt-block">
          {" "}
          <div className="bt-head">
            {" "}
            <p className="section-head__title t-grad nowrap" style={{ alignSelf: "flex-start" } as React.CSSProperties}>
              {"Learning Center"}
            </p>{" "}
            <p className="t-cap">{"Video tutorials and beginner guides on block trading and leverage."}</p>{" "}
          </div>{" "}
          <div className="bt-chips" data-chip-group="">
            {" "}
            <button className="chip is-active">{"Video Tutorial"}</button>{" "}
            <button className="chip">{"Beginner Guide"}</button>{" "}
          </div>{" "}
          <div className="bt-video">
            {" "}
            <div className="bt-video__thumb">
              <img src="/assets/img/video-thumb-mega-wealth.jpg" alt="" />
              <span className="bt-video__dur">{"1:26:36"}</span>
            </div>{" "}
            <div className="bt-video__info">
              {" "}
              <div className="bt-video__text">
                {" "}
                <p className="bt-video__title">
                  {
                    "Yuanta Mega Wealth 2025 : ปรับสมดุลพอร์ต ให้ปลอดภัยจากความผันผวน ด้วย DR (Balancing on the tightrope)"
                  }
                </p>{" "}
                <div className="bt-video__meta">
                  <p>{"Yuanta Securities"}</p>
                  <p>{"Steamed 14mins ago"}</p>
                </div>{" "}
              </div>{" "}
              <img className="ico ico-16" src="/assets/icons/dots-three-vertical.svg" alt="More" />{" "}
            </div>{" "}
          </div>{" "}
          <div className="bt-video">
            {" "}
            <div className="bt-video__thumb">
              <img src="/assets/img/video-thumb-mega-wealth.jpg" alt="" />
              <span className="bt-video__dur">{"1:26:36"}</span>
            </div>{" "}
            <div className="bt-video__info">
              {" "}
              <div className="bt-video__text">
                {" "}
                <p className="bt-video__title">
                  {
                    "Yuanta Mega Wealth 2025 : ปรับสมดุลพอร์ต ให้ปลอดภัยจากความผันผวน ด้วย DR (Balancing on the tightrope)"
                  }
                </p>{" "}
                <div className="bt-video__meta">
                  <p>{"Yuanta Securities"}</p>
                  <p>{"Steamed 14mins ago"}</p>
                </div>{" "}
              </div>{" "}
              <img className="ico ico-16" src="/assets/icons/dots-three-vertical.svg" alt="More" />{" "}
            </div>{" "}
          </div>{" "}
          <div className="bt-video">
            {" "}
            <div className="bt-video__thumb">
              <img src="/assets/img/video-thumb-mega-wealth.jpg" alt="" />
              <span className="bt-video__dur">{"1:26:36"}</span>
            </div>{" "}
            <div className="bt-video__info">
              {" "}
              <div className="bt-video__text">
                {" "}
                <p className="bt-video__title">
                  {
                    "Yuanta Mega Wealth 2025 : ปรับสมดุลพอร์ต ให้ปลอดภัยจากความผันผวน ด้วย DR (Balancing on the tightrope)"
                  }
                </p>{" "}
                <div className="bt-video__meta">
                  <p>{"Yuanta Securities"}</p>
                  <p>{"Steamed 14mins ago"}</p>
                </div>{" "}
              </div>{" "}
              <img className="ico ico-16" src="/assets/icons/dots-three-vertical.svg" alt="More" />{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
      </main>
      <BottomBar />
      <BlockTradeClient />
    </>
  );
}
