import "@/styles/screen-00.css";
import Link from "next/link";
import TabBar from "@/components/TabBar";
import type { Metadata } from "next";

// "/" — Streaming, the entry to YUANTA Services. Generated from legacy/screens/00-streaming.html · Figma 6103:93974
export const metadata: Metadata = { title: { absolute: "YSinvest · Streaming" } };

export default function Page() {
  return (
    <>
      <main className="frame st-frame" style={{ height: "812px" } as React.CSSProperties}>
        {" "}
        <div className="crop crop--top">
          <img src="/assets/img/streaming-app.png" alt="Streaming SET index" />
        </div>{" "}
        <span className="noti-badge"></span>{" "}
        <div className="crop crop--menu">
          <img src="/assets/img/streaming-icons.png" alt="" />
        </div>{" "}
        {/* Client-side navigation (prefetched): entering YUANTA Services loads no page */}
        <Link
          className="services-hit"
          href="/yuanta-service"
          data-nav=""
          title="YUANTA Services"
          aria-label="Open YUANTA Services"
        ></Link>{" "}
      </main>
      {/* Same fixed tab bar as every other screen (Figma crops it at y 753; pinned here for consistency) */}
      <footer className="tabs-only">
        <TabBar active="home" />
      </footer>
    </>
  );
}
