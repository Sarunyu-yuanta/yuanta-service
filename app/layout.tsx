import type { Metadata } from "next";
import { Inter, Noto_Sans_Thai } from "next/font/google";
import "@/styles/tokens.css";

const notoThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-thai",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], weight: "700", variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: { default: "YSinvest · YUANTA Services prototype", template: "%s · YSinvest prototype" },
  description: "Clickable prototype of the YSinvest YUANTA Services flow (Streaming → YUANTA Services, 23 Nov 2028).",
  // Internal, unreleased design: keep it out of search engines.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th" className={`${notoThai.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
