import "@/styles/screen-03.css";
import "@/styles/screen-04.css";
import SubHeader from "@/components/SubHeader";
import BottomBar from "@/components/BottomBar";
import type { Metadata } from "next";

// Generated from legacy/screens/06-explore-other.html · Figma 6196:98355
export const metadata: Metadata = { title: "Explore Services · Other" };

export default function Page() {
  return (
    <>
      <SubHeader active="none" />
      <main className="frame frame--sub ac-frame ex-frame" aria-hidden="true">
        {" "}
        <div className="ac-top">
          {" "}
          {/* Profile header */}{" "}
          <section className="ac-hero">
            {" "}
            <div className="ac-avatar">
              <img src="/assets/icons/avatar-74.svg" alt="" />
              <span>{"A"}</span>
            </div>{" "}
            <div className="ac-profile">
              {" "}
              <div className="ac-profile__name">
                {" "}
                <p className="t-h5 ellipsis">{"Anuphan Ratchadamri"}</p>{" "}
                <p className="t-cap ellipsis">{"รหัสลูกค้า: 601375"}</p>{" "}
              </div>{" "}
              <div style={{ display: "flex" } as React.CSSProperties}>
                {" "}
                <span className="ac-badge">
                  <span className="ac-badge__ico">
                    <img src="/assets/icons/badge-hnwi.svg" alt="" />
                  </span>
                  {"HNWI"}
                </span>{" "}
              </div>{" "}
            </div>{" "}
            <div className="ac-count">
              {" "}
              <p className="t-lg">{"2"}</p>
              <p className="t-cap">{"Request"}</p> <span className="ac-count__new">{"N"}</span>{" "}
            </div>{" "}
            <div className="ac-count">
              <p className="t-lg">{"0"}</p>
              <p className="t-cap">{"Following"}</p>
            </div>{" "}
            <div className="ac-count">
              <p className="t-lg">{"0"}</p>
              <p className="t-cap">{"Bookmarked"}</p>
            </div>{" "}
            <div className="ac-count">
              <p className="t-lg">{"0"}</p>
              <p className="t-cap">{"Reactions"}</p>
            </div>{" "}
          </section>{" "}
          {/* Cash card + menus */}{" "}
          <section className="ac-wallet">
            {" "}
            <div className="ac-cash">
              {" "}
              <div className="ac-cash__texture">
                <div>
                  <img src="/assets/img/texture-silk.png" alt="" />
                </div>
              </div>{" "}
              <div className="ac-cash__head">
                {" "}
                <p className="t-cap ac-label">{"Available Cash (THB)"}</p>{" "}
                <p className="ac-cash__value t-grad">{"1,245,600.00"}</p>{" "}
              </div>{" "}
              <div className="ac-line ac-line--soft"></div>{" "}
              <div className="ac-cash__cols">
                {" "}
                <div className="ac-cash__col">
                  <p className="t-cap ac-label">{"Buying Power"}</p>
                  <p className="t-s2" style={{ color: "var(--text-title)" } as React.CSSProperties}>
                    {"1,245,600.00"}
                  </p>
                </div>{" "}
                <div className="ac-cash__col">
                  <p className="t-cap ac-label">{"Pending Settlement"}</p>
                  <p className="t-s2" style={{ color: "#9f0712" } as React.CSSProperties}>
                    {"- 12,400.00"}
                  </p>
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div className="ac-menus">
              {" "}
              <div className="menu">
                {" "}
                <span className="menu__icon">
                  <img src="/assets/icons/wallet-plus.svg" alt="" />
                </span>{" "}
                <span className="menu__label">{"Deposit"}</span>{" "}
              </div>{" "}
              <div className="menu">
                {" "}
                <span className="menu__icon">
                  <img src="/assets/icons/arrow-fat-line-up.svg" alt="" />
                </span>{" "}
                <span className="menu__label">{"Withdraw"}</span>{" "}
              </div>{" "}
              <div className="menu">
                {" "}
                <span className="menu__icon">
                  <img src="/assets/icons/arrow-square-right.svg" alt="" />
                </span>{" "}
                <span className="menu__label">{"Transfer"}</span>{" "}
              </div>{" "}
              <a className="menu" href="/screens/04-explore-transactions" data-nav="">
                {" "}
                <span className="menu__icon stroke-in">
                  <img src="/assets/icons/dots-nine.svg" alt="" />
                </span>{" "}
                <span className="menu__label">{"More"}</span>{" "}
              </a>{" "}
            </div>{" "}
          </section>{" "}
        </div>{" "}
        {/* Account Management / Other */}{" "}
        <section className="ac-lists">
          {" "}
          <div className="ac-line"></div> <p className="t-s2">{"Account Management"}</p>{" "}
          <a className="ac-item" href="/screens/03-account" data-nav="">
            {" "}
            <span className="ac-item__title">
              <img className="ico ico-20" src="/assets/icons/credit-card.svg" alt="" />
              <span className="t-b2 ellipsis">{"Personal Information"}</span>
            </span>{" "}
            <img className="ico ico-20" src="/assets/icons/03-caret-right.svg" alt="" />{" "}
          </a>{" "}
          <a className="ac-item" href="/screens/03-account" data-nav="">
            {" "}
            <span className="ac-item__title">
              <img className="ico ico-20" src="/assets/icons/credit-card.svg" alt="" />
              <span className="t-b2 ellipsis">{"Suitability Assessment"}</span>
            </span>{" "}
            <span className="ac-item__end">
              <span className="ac-alert">{"Needs Update"}</span>
              <img className="ico ico-20" src="/assets/icons/03-caret-right.svg" alt="" />
            </span>{" "}
          </a>{" "}
          <div className="ac-line"></div> <p className="t-s2">{"Other"}</p>{" "}
          <a className="ac-item" href="/screens/03-account" data-nav="">
            {" "}
            <span className="ac-item__title">
              <img className="ico ico-20" src="/assets/icons/credit-card.svg" alt="" />
              <span className="t-b2 ellipsis">{"Yuanta Rewards & Privileges"}</span>
            </span>{" "}
            <img className="ico ico-20" src="/assets/icons/03-caret-right.svg" alt="" />{" "}
          </a>{" "}
          <a className="ac-item" href="/screens/03-account" data-nav="">
            {" "}
            <span className="ac-item__title">
              <img className="ico ico-20" src="/assets/icons/credit-card.svg" alt="" />
              <span className="t-b2 ellipsis">{"Tools & Services"}</span>
            </span>{" "}
            <img className="ico ico-20" src="/assets/icons/03-caret-right.svg" alt="" />{" "}
          </a>{" "}
        </section>{" "}
      </main>
      <BottomBar />
      {/* Explore Services sheet */}
      <div className="ex-scrim">
        {" "}
        <section className="ex-sheet" role="dialog" aria-label="Explore Services">
          {" "}
          <div className="ex-head">
            {" "}
            <div className="ex-head__row">
              {" "}
              <p className="t-s1b nowrap">{"Explore Services"}</p>{" "}
              <a className="ex-close" href="/screens/03-account" data-nav="" aria-label="Close">
                <img src="/assets/icons/x.svg" alt="" />
              </a>{" "}
            </div>{" "}
            <nav className="ex-tabs">
              <a className="ex-tab" href="/screens/04-explore-transactions" data-nav="">
                {"Transactions"}
              </a>
              <a className="ex-tab" href="/screens/05-explore-document" data-nav="">
                {"Document"}
              </a>
              <span className="ex-tab is-active" aria-current="page">
                {"Other"}
              </span>
              <span className="ex-tab ex-tab--fill" aria-hidden="true">
                {"Structured Product"}
              </span>
            </nav>{" "}
          </div>{" "}
          <div className="ex-grid">
            {" "}
            <a className="ex-menu" href="#">
              <span className="ex-menu__icon stroke-in">
                <span className="ex-ico">
                  <img src="/assets/icons/chart-waterfall.svg" alt="" />
                </span>
              </span>
              <span className="ex-menu__label">{"Trading Performance"}</span>
            </a>{" "}
            <a className="ex-menu" href="#">
              <span className="ex-menu__icon stroke-in">
                <span className="ex-ico">
                  <img src="/assets/icons/chart-bar.svg" alt="" />
                </span>
              </span>
              <span className="ex-menu__label">{"Technical Chart"}</span>
            </a>{" "}
            <a className="ex-menu" href="#">
              <span className="ex-menu__icon stroke-in">
                <span className="ex-ico">
                  <span className="ex-ico__in" style={{ inset: "29.25% 0 29.48% 0" } as React.CSSProperties}>
                    <img src="/assets/icons/stock-rating.svg" alt="" />
                  </span>
                </span>
              </span>
              <span className="ex-menu__label">{"Stock Rating+"}</span>
            </a>{" "}
            <a className="ex-menu" href="#">
              <span className="ex-menu__icon stroke-in">
                <span className="ex-ico">
                  <span className="ex-ico__in" style={{ inset: "35% 0 35.02% 0" } as React.CSSProperties}>
                    <img src="/assets/icons/sensify.svg" alt="" />
                  </span>
                </span>
              </span>
              <span className="ex-menu__label">{"Sensify"}</span>
            </a>{" "}
            <a className="ex-menu" href="#">
              <span className="ex-menu__icon stroke-in">
                <span className="ex-ico">
                  <span
                    className="ex-ico__in ex-ico__in--clip"
                    style={{ inset: "43.09% 0 42.99% 0" } as React.CSSProperties}
                  >
                    <span className="ex-ico__in" style={{ inset: "2.31% 37.9% 2.19% 48.53%" } as React.CSSProperties}>
                      <img src="/assets/icons/setsmart-g0.svg" alt="" />
                    </span>
                    <span className="ex-ico__in" style={{ inset: "1.62% 11.57% 2.18% 77.13%" } as React.CSSProperties}>
                      <img src="/assets/icons/setsmart-g1.svg" alt="" />
                    </span>
                    <span className="ex-ico__in" style={{ inset: "0.02% 53.42% 0.12% 35.37%" } as React.CSSProperties}>
                      <img src="/assets/icons/setsmart-g2.svg" alt="" />
                    </span>
                    <span className="ex-ico__in" style={{ inset: "0 88.77% 0 0" } as React.CSSProperties}>
                      <img src="/assets/icons/setsmart-g3.svg" alt="" />
                    </span>
                    <span className="ex-ico__in" style={{ inset: "2.24% 23.94% 2.19% 63.3%" } as React.CSSProperties}>
                      <img src="/assets/icons/setsmart-g4.svg" alt="" />
                    </span>
                    <span className="ex-ico__in" style={{ inset: "2.31% 76.97% 2.19% 13.16%" } as React.CSSProperties}>
                      <img src="/assets/icons/setsmart-g5.svg" alt="" />
                    </span>
                    <span className="ex-ico__in" style={{ inset: "2.31% 0 2.19% 89.16%" } as React.CSSProperties}>
                      <img src="/assets/icons/setsmart-g6.svg" alt="" />
                    </span>
                    <span className="ex-ico__in" style={{ inset: "2.31% 65.29% 2.19% 23.83%" } as React.CSSProperties}>
                      <img src="/assets/icons/setsmart-g7.svg" alt="" />
                    </span>
                  </span>
                </span>
              </span>
              <span className="ex-menu__label">{"SETSMART"}</span>
            </a>{" "}
            <a className="ex-menu" href="#">
              <span className="ex-menu__icon stroke-in">
                <span className="ex-ico">
                  <span className="ex-ico__in" style={{ inset: "0 4.76% 0 4.69%" } as React.CSSProperties}>
                    <img src="/assets/icons/yuanta-global.svg" alt="" />
                  </span>
                </span>
              </span>
              <span className="ex-menu__label">{"Yuanta Global"}</span>
            </a>{" "}
            <a className="ex-menu" href="#">
              <span className="ex-menu__icon stroke-in">
                <span className="ex-ico">
                  <img src="/assets/icons/hand-coins.svg" alt="" />
                </span>
              </span>
              <span className="ex-menu__label">{"SBL"}</span>
            </a>{" "}
            <a className="ex-menu" href="#">
              <span className="ex-menu__icon stroke-in">
                <span className="ex-ico">
                  <span className="ex-ico__in" style={{ inset: "15.06% 0 15.07% 0" } as React.CSSProperties}>
                    <img src="/assets/icons/ipo-bond.svg" alt="" />
                  </span>
                </span>
              </span>
              <span className="ex-menu__label">{"IPO Bond Online"}</span>
            </a>{" "}
            <a className="ex-menu" href="#">
              <span className="ex-menu__icon stroke-in">
                <span className="ex-ico">
                  <span className="ex-ico__in" style={{ inset: "11.33% 11.49% 11.67% 11.59%" } as React.CSSProperties}>
                    <img src="/assets/icons/e-ro.svg" alt="" />
                  </span>
                </span>
              </span>
              <span className="ex-menu__label">{"IPO / E-RO"}</span>
            </a>{" "}
            <a className="ex-menu" href="#">
              <span className="ex-menu__icon stroke-in">
                <span className="ex-ico">
                  <span className="ex-ico__in" style={{ inset: "19.52% 0 19.61% 0" } as React.CSSProperties}>
                    <img src="/assets/icons/dw19.svg" alt="" />
                  </span>
                </span>
              </span>
              <span className="ex-menu__label">{"DW 19"}</span>
            </a>{" "}
            <a className="ex-menu" href="#">
              <span className="ex-menu__icon stroke-in">
                <span className="ex-ico">
                  <img src="/assets/icons/robot.svg" alt="" />
                </span>
              </span>
              <span className="ex-menu__label">{"Robo Advisory"}</span>
            </a>{" "}
            <a className="ex-menu" href="#">
              <span className="ex-menu__icon stroke-in">
                <span className="ex-ico">
                  <img src="/assets/icons/block-trade.svg" alt="" />
                </span>
              </span>
              <span className="ex-menu__label">{"Block Trade"}</span>
            </a>{" "}
          </div>{" "}
        </section>{" "}
      </div>
    </>
  );
}
