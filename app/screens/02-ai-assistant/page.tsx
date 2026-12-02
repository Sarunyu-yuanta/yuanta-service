import "@/styles/screen-02.css";
import SubHeader from "@/components/SubHeader";
import BottomBar from "@/components/BottomBar";
import ChatClient from "@/components/ChatClient";
import { VT_PROBE } from "@/lib/chat";
import type { Metadata } from "next";

// Generated from legacy/screens/02-ai-assistant.html · Figma 6103:93981
export const metadata: Metadata = { title: "YSinvest AI Assistant" };

export default function Page() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: VT_PROBE }} />
      <SubHeader active="none" />
      <main className="frame frame--sub ai-frame">
        {" "}
        <div className="ai-chat" data-intro="">
          {" "}
          {/* Title */}{" "}
          <div className="ai-head">
            {" "}
            <p className="t-s1b nowrap">{"YSinvest AI Assistant"}</p>{" "}
            <div className="ai-head__sub">
              {" "}
              <p className="t-cap c-mb200 nowrap">{"Your Yuanta Investment Copilot"}</p>{" "}
              <img className="ico ico-16" src="/assets/icons/caret-down.svg" alt="" />{" "}
            </div>{" "}
          </div>{" "}
          {/* Bot: greeting */}{" "}
          <div className="ai-msg">
            {" "}
            <img className="ico ico-24" src="/assets/icons/open-ai-logo.svg" alt="" />{" "}
            <div className="ai-msg__body">
              {" "}
              <div className="ai-bubble ai-bubble--bot" style={{ minHeight: "112px" } as React.CSSProperties}>
                {" "}
                <p className="t-b2 ai-bubble__text">
                  {
                    "Hello Amarin! I'm ready to assist you today. You can ask me about market insights, Yuanta products, or your portfolio."
                  }
                </p>{" "}
              </div>{" "}
              <div className="ai-follow">
                {" "}
                <p className="t-s2 nowrap">{"Suggested Follow-up"}</p>{" "}
                <button className="ai-chip" type="button" data-suggest="">
                  <img src="/assets/icons/chat-teardrop-dots.svg" alt="" />
                  {"Summary today’s market"}
                </button>{" "}
                <button className="ai-chip" type="button" data-suggest="">
                  <img src="/assets/icons/chat-teardrop-dots.svg" alt="" />
                  {"Explain DR19 vs direct investing"}
                </button>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          {/* User question */}{" "}
          <div className="ai-msg ai-msg--user">
            {" "}
            <div className="ai-bubble ai-bubble--user">
              {" "}
              <p className="ai-bubble__q">{"What wealth products match a moderate risk profile right now?"}</p>{" "}
            </div>{" "}
            <a className="ai-avatar" href="/screens/03-account" data-nav="">
              <img src="/assets/icons/avatar-24.svg" alt="" />
              <span>{"A"}</span>
            </a>{" "}
          </div>{" "}
          {/* Bot: answer */}{" "}
          <div className="ai-msg">
            {" "}
            <img className="ico ico-24" src="/assets/icons/open-ai-logo.svg" alt="" />{" "}
            <div className="ai-msg__body">
              {" "}
              <div className="ai-bubble ai-bubble--bot ai-bubble--answer">
                {" "}
                <p className="t-b2 ai-bubble__text">
                  {
                    "Based on a moderate risk profile and current market conditions, our Wealth team suggests a balanced approach. Here are two options:"
                  }
                </p>{" "}
                <div className="ai-opt">
                  {" "}
                  <p className="t-s2 ai-opt__num">{"1."}</p>{" "}
                  <div className="ai-opt__text">
                    {" "}
                    <p className="t-s2">{"Global Balanced Mutual Funds"}</p>{" "}
                    <p className="t-b2">
                      {"Provides diversification across equities and fixed income to mitigate downside risk."}
                    </p>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="ai-opt">
                  {" "}
                  <p className="t-s2 ai-opt__num">{"2."}</p>{" "}
                  <div className="ai-opt__text">
                    {" "}
                    <p className="t-s2">{"Principal Protected Structured Notes"}</p>{" "}
                    <p className="t-b2">
                      {"Provides diversification across equities and fixed income to mitigate downside risk."}
                    </p>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              <div className="ai-follow">
                {" "}
                <p className="t-s2 nowrap">{"Suggested Follow-up"}</p>{" "}
                <button className="ai-chip" type="button" data-suggest="">
                  <img src="/assets/icons/chat-teardrop-dots.svg" alt="" />
                  {"Explore Mutual Funds"}
                </button>{" "}
                <button className="ai-chip" type="button" data-suggest="">
                  <img src="/assets/icons/phone.svg" alt="" />
                  {"Contact Wealth Advisor"}
                </button>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </main>
      <BottomBar chat />
      <ChatClient />
    </>
  );
}
