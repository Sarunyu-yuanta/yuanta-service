import "@/styles/screen-08.css";
import SubHeader from "@/components/SubHeader";
import BottomBar from "@/components/BottomBar";
import BlockTradeClient from "@/components/BlockTradeClient";
import type { Metadata } from "next";

// Generated from legacy/screens/08-block-trade.html · Figma 6243:7791
export const metadata: Metadata = { title: "Block Trade" };

export default function Page() {
  return (
    <>
      <SubHeader active="block-trade" />
      <main className="frame frame--sub bt-frame bt-frame--08">
        {" "}
        <div
          data-tabs-scope=""
          style={{ display: "flex", flexDirection: "column", alignItems: "center" } as React.CSSProperties}
        >
          {" "}
          {/* Opportunity Center */}{" "}
          <section className="bt-hero">
            {" "}
            <div className="bt-head">
              {" "}
              <p
                className="section-head__title t-grad nowrap"
                style={{ alignSelf: "flex-start" } as React.CSSProperties}
              >
                {"Opportunity Center "}
              </p>{" "}
              <p className="t-cap">{"Discover leveraged opportunities in rising and falling markets."}</p>{" "}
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
          </section>{" "}
          {/* Long / Short ideas tabs + filter chips */}{" "}
          <section className="bt-block bt-block--tabs">
            {" "}
            <div className="bt-tabs">
              {" "}
              <div className="bt-tabs__row" data-tabs="">
                {" "}
                <button data-tab="long" className="is-active">
                  {"Long Ideas"}
                </button>{" "}
                <button data-tab="short">{"Short Ideas"}</button>{" "}
              </div>{" "}
              <div className="bt-tabs__track">
                <span className="bt-tabs__bar"></span>
              </div>{" "}
            </div>{" "}
            <div data-panel="long">
              {" "}
              <div className="bt-chips" data-chip-group="">
                {" "}
                <button className="chip is-active">{"Tourism Recovery"}</button>{" "}
                <button className="chip">{"AI & Data Center"}</button>{" "}
                <button className="chip">{"High Dividend "}</button> <button className="chip">{"Taiwan Tech"}</button>{" "}
              </div>{" "}
            </div>{" "}
            <div data-panel="short" hidden>
              {" "}
              <div className="bt-chips" data-chip-group="">
                {" "}
                <button className="chip is-active">{"Rate-Cut Losers"}</button>{" "}
                <button className="chip">{"Petrochem Glut"}</button> <button className="chip">{"Weak Consumer"}</button>{" "}
                <button className="chip">{"Overvalued Tech"}</button>{" "}
              </div>{" "}
            </div>{" "}
          </section>{" "}
          {/* Top Market Movers */}{" "}
          <section className="bt-block bt-block--list">
            {" "}
            <div className="bt-rowhead">
              {" "}
              <p className="t-s2">{"Top Market Movers"}</p>{" "}
              <a className="bt-viewall" href="#">
                {"View All"}
                <img className="ico ico-16" src="/assets/icons/caret-right-blue-16.svg" alt="" />
              </a>{" "}
            </div>{" "}
            <div data-panel="long" style={{ display: "contents" } as React.CSSProperties}>
              {" "}
              <div className="bt-card">
                {" "}
                <div className="bt-card__top">
                  {" "}
                  <div className="bt-card__name">
                    <p>{"AOT"}</p>
                    <span className="bt-chg">{"+2.45% "}</span>
                  </div>{" "}
                  <p className="bt-card__desc">
                    {
                      "Strong international arrival momentum continuing into Q4 high season, supported by visa-free policies. Breakout above resistance level."
                    }
                  </p>{" "}
                </div>{" "}
                <div className="bt-card__foot">
                  {" "}
                  <div className="bt-meta">
                    {" "}
                    <div className="bt-meta__lev">
                      <span>{"Est. Leverage"}</span>
                      <b>{"~ 8.5x"}</b>
                    </div>{" "}
                    <span className="bt-dot"></span>{" "}
                    <span className="bt-meter">
                      <img src="/assets/icons/meter-3.svg" alt="" />
                    </span>
                    <span>{"Risk 2"}</span>{" "}
                  </div>{" "}
                  <div className="bt-actions">
                    {" "}
                    <button className="bt-iconbtn" data-sim-stock="AOT" aria-label="Simulate AOT">
                      <img src="/assets/icons/calculator-blue-soft.svg" alt="" />
                    </button>{" "}
                    <a className="bt-btn bt-btn--grad" href="#">
                      {"Trade Now"}
                    </a>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              <div className="bt-card">
                {" "}
                <div className="bt-card__top">
                  {" "}
                  <div className="bt-card__name">
                    <p>{"DELTA"}</p>
                    <span className="bt-chg">{"+2.45% "}</span>
                  </div>{" "}
                  <p className="bt-card__desc">
                    {
                      "Benefiting from global tech sector rotation and sustained data center infrastructure spending globally."
                    }
                  </p>{" "}
                </div>{" "}
                <div className="bt-card__foot">
                  {" "}
                  <div className="bt-meta">
                    {" "}
                    <div className="bt-meta__lev">
                      <span>{"Est. Leverage"}</span>
                      <b>{"~ 5.0x "}</b>
                    </div>{" "}
                    <span className="bt-dot"></span>{" "}
                    <span className="bt-meter">
                      <img src="/assets/icons/meter-4.svg" alt="" />
                    </span>
                    <span>{"Risk 3"}</span>{" "}
                  </div>{" "}
                  <div className="bt-actions">
                    {" "}
                    <button className="bt-iconbtn" data-sim-stock="DELTA" aria-label="Simulate DELTA">
                      <img src="/assets/icons/calculator-blue-soft.svg" alt="" />
                    </button>{" "}
                    <a className="bt-btn bt-btn--grad" href="#">
                      {"Trade Now"}
                    </a>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              <div className="bt-card">
                {" "}
                <div className="bt-card__top">
                  {" "}
                  <div className="bt-card__name">
                    <p>{"MINT"}</p>
                    <span className="bt-chg">{"+1.85%"}</span>
                  </div>{" "}
                  <p className="bt-card__desc">
                    {
                      "Higher European hotel occupancy rates and strong domestic dining recovery driving steady Q4 revenue growth."
                    }
                  </p>{" "}
                </div>{" "}
                <div className="bt-card__foot">
                  {" "}
                  <div className="bt-meta">
                    {" "}
                    <div className="bt-meta__lev">
                      <span>{"Est. Leverage"}</span>
                      <b>{"~ 6.0x"}</b>
                    </div>{" "}
                    <span className="bt-dot"></span>{" "}
                    <span className="bt-meter">
                      <img src="/assets/icons/meter-3.svg" alt="" />
                    </span>
                    <span>{"Risk 3"}</span>{" "}
                  </div>{" "}
                  <div className="bt-actions">
                    {" "}
                    <button className="bt-iconbtn" data-sim-stock="MINT" aria-label="Simulate MINT">
                      <img src="/assets/icons/calculator-blue-soft.svg" alt="" />
                    </button>{" "}
                    <a className="bt-btn bt-btn--grad" href="#">
                      {"Trade Now"}
                    </a>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div data-panel="short" style={{ display: "contents" } as React.CSSProperties} hidden>
              {" "}
              <div className="bt-card">
                {" "}
                <div className="bt-card__top">
                  {" "}
                  <div className="bt-card__name">
                    <p>{"KBANK"}</p>
                    <span className="bt-chg bt-chg--down">{"-1.85%"}</span>
                  </div>{" "}
                  <p className="bt-card__desc">
                    {
                      "Net interest margin pressure expected as rate cuts approach; rising provisions for SME loans weigh on earnings outlook."
                    }
                  </p>{" "}
                </div>{" "}
                <div className="bt-card__foot">
                  {" "}
                  <div className="bt-meta">
                    {" "}
                    <div className="bt-meta__lev">
                      <span>{"Est. Leverage"}</span>
                      <b>{"~ 7.0x"}</b>
                    </div>{" "}
                    <span className="bt-dot"></span>{" "}
                    <span className="bt-meter">
                      <img src="/assets/icons/meter-3.svg" alt="" />
                    </span>
                    <span>{"Risk 2"}</span>{" "}
                  </div>{" "}
                  <div className="bt-actions">
                    {" "}
                    <button className="bt-iconbtn" data-sim-stock="KBANK" aria-label="Simulate KBANK">
                      <img src="/assets/icons/calculator-blue-soft.svg" alt="" />
                    </button>{" "}
                    <a className="bt-btn bt-btn--grad" href="#">
                      {"Trade Now"}
                    </a>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              <div className="bt-card">
                {" "}
                <div className="bt-card__top">
                  {" "}
                  <div className="bt-card__name">
                    <p>{"PTTGC"}</p>
                    <span className="bt-chg bt-chg--down">{"-2.30%"}</span>
                  </div>{" "}
                  <p className="bt-card__desc">
                    {
                      "Weak petrochemical spreads and Chinese oversupply continue to pressure margins. Breakdown below key support level."
                    }
                  </p>{" "}
                </div>{" "}
                <div className="bt-card__foot">
                  {" "}
                  <div className="bt-meta">
                    {" "}
                    <div className="bt-meta__lev">
                      <span>{"Est. Leverage"}</span>
                      <b>{"~ 5.5x"}</b>
                    </div>{" "}
                    <span className="bt-dot"></span>{" "}
                    <span className="bt-meter">
                      <img src="/assets/icons/meter-4.svg" alt="" />
                    </span>
                    <span>{"Risk 3"}</span>{" "}
                  </div>{" "}
                  <div className="bt-actions">
                    {" "}
                    <button className="bt-iconbtn" data-sim-stock="PTTGC" aria-label="Simulate PTTGC">
                      <img src="/assets/icons/calculator-blue-soft.svg" alt="" />
                    </button>{" "}
                    <a className="bt-btn bt-btn--grad" href="#">
                      {"Trade Now"}
                    </a>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              <div className="bt-card">
                {" "}
                <div className="bt-card__top">
                  {" "}
                  <div className="bt-card__name">
                    <p>{"HMPRO"}</p>
                    <span className="bt-chg bt-chg--down">{"-1.40%"}</span>
                  </div>{" "}
                  <p className="bt-card__desc">
                    {
                      "Slowing home-improvement demand and soft consumer sentiment point to flat same-store sales into Q4."
                    }
                  </p>{" "}
                </div>{" "}
                <div className="bt-card__foot">
                  {" "}
                  <div className="bt-meta">
                    {" "}
                    <div className="bt-meta__lev">
                      <span>{"Est. Leverage"}</span>
                      <b>{"~ 6.0x"}</b>
                    </div>{" "}
                    <span className="bt-dot"></span>{" "}
                    <span className="bt-meter">
                      <img src="/assets/icons/meter-3.svg" alt="" />
                    </span>
                    <span>{"Risk 3"}</span>{" "}
                  </div>{" "}
                  <div className="bt-actions">
                    {" "}
                    <button className="bt-iconbtn" data-sim-stock="HMPRO" aria-label="Simulate HMPRO">
                      <img src="/assets/icons/calculator-blue-soft.svg" alt="" />
                    </button>{" "}
                    <a className="bt-btn bt-btn--grad" href="#">
                      {"Trade Now"}
                    </a>{" "}
                  </div>{" "}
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
        {/* Interactive Simulator */}{" "}
        <section className="bt-block bt-block--sim" data-sim="">
          {" "}
          <div className="bt-head">
            {" "}
            <p className="section-head__title">{"Interactive Simulator"}</p>{" "}
            <p className="t-cap">{"Estimate margin and profit/loss for Long/Short positions."}</p>{" "}
          </div>{" "}
          <div className="bt-sim__pair">
            {" "}
            <button className="bt-pick" data-sim-stock-cycle="">
              {" "}
              <p className="ellipsis">{"Stock"}</p>{" "}
              <span className="bt-pick__val">
                <b data-sim-name="">{"AOT"}</b>
                <img className="ico ico-16" src="/assets/icons/caret-down-white.svg" alt="" />
              </span>{" "}
            </button>{" "}
            <div className="bt-pick">
              {" "}
              <p className="ellipsis">{"Position"}</p>{" "}
              <span className="bt-pick__val bt-pos">
                {" "}
                <button data-pos="long" className="is-active">
                  {"Long"}
                </button>{" "}
                <span className="bt-dot"></span> <button data-pos="short">{"Short"}</button>{" "}
              </span>{" "}
            </div>{" "}
          </div>{" "}
          <div className="bt-exp">
            {" "}
            <div className="bt-exp__row">
              {" "}
              <p>{"Target Exposure (Value)"}</p>{" "}
              <span className="bt-exp__val" data-sim-exp="">
                {"฿1,000,000"}
              </span>{" "}
            </div>{" "}
            <div className="bt-slider">
              {" "}
              <div className="bt-slider__track" data-sim-track="">
                {" "}
                <div className="bt-slider__fill" data-sim-fill=""></div>{" "}
                <div className="bt-slider__thumb" data-sim-thumb="">
                  <img src="/assets/icons/slider-circle.svg" alt="" />
                </div>{" "}
              </div>{" "}
              <div className="bt-slider__range">
                <span>{"Min: ฿100k "}</span>
                <span>{"Max: ฿5M"}</span>
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div className="bt-result">
            {" "}
            <div className="bt-result__head">
              <p>{"Est. Margin Required "}</p>
              <p data-sim-margin="">{"฿117,647"}</p>
            </div>{" "}
            <div className="bt-line"></div>{" "}
            <div className="bt-pl">
              {" "}
              <div className="bt-pl__row">
                {" "}
                <div className="bt-pl__if">
                  <span>{"If Stock"}</span>
                  <span className="bt-up">{"+5%"}</span>
                </div>{" "}
                <p className="bt-pl__amt bt-up" data-sim-amt="up">
                  {"+฿50,000 "}
                </p>{" "}
                <div className="bt-pl__ret" data-sim-ret="up">
                  <span className="bt-up">{"+42.5%"}</span>
                  <span>{"Return"}</span>
                </div>{" "}
              </div>{" "}
              <div className="bt-pl__row">
                {" "}
                <div className="bt-pl__if">
                  <span>{"If Stock"}</span>
                  <span className="bt-down">{"-5%"}</span>
                </div>{" "}
                <p className="bt-pl__amt bt-down" data-sim-amt="down">
                  {"-฿50,000"}
                </p>{" "}
                <div className="bt-pl__ret" data-sim-ret="down">
                  <span className="bt-down">{"-42.5%"}</span>
                  <span>{"Loss"}</span>
                </div>{" "}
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
