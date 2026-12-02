import type { Viewport } from "next";
import "@/styles/components.css";
import "@/styles/screens.css";
import ProtoClient from "@/components/ProtoClient";

// Screens are designed at 375px (iPhone frame in Figma).
export const viewport: Viewport = { width: 375, initialScale: 1 };

export default function ScreensLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {children}
      <ProtoClient />
    </>
  );
}
