import type { Metadata, Viewport } from "next";
import "@/styles/components.css";
import "@/styles/screens.css";
import ProtoClient from "@/components/ProtoClient";

// Layout of the prototype itself: "/" (Streaming) and "/yuanta-service" (the one-page app).
// Screens are designed at 375px (iPhone frame in Figma). On a phone the 375px layout is
// scaled to the full screen width; viewport-fit=cover lets it run edge to edge.
export const viewport: Viewport = {
  width: 375,
  // no initial-scale: phones wider than 375 (e.g. 393, 430) scale the layout up to fill the screen
  initialScale: undefined,
  viewportFit: "cover",
  themeColor: "#101318",
};

// "Add to Home Screen" opens the prototype full-screen, without browser UI.
export const metadata: Metadata = {
  appleWebApp: { capable: true, title: "YSinvest", statusBarStyle: "black-translucent" },
};

export default function ScreensLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {children}
      <ProtoClient />
    </>
  );
}
