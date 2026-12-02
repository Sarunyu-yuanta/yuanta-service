import "@/styles/screen-10.css";
import SubHeader from "@/components/SubHeader";
import BottomBar from "@/components/BottomBar";
import type { Metadata } from "next";

// Generated from legacy/screens/10-wealth.html · Figma 6299:9496
export const metadata: Metadata = { title: "Wealth" };

export default function Page() {
  return (
    <>
      <SubHeader active="wealth" chipsScroll={57} />
      <main className="frame frame--sub wl-frame"></main>
      <BottomBar />
    </>
  );
}
