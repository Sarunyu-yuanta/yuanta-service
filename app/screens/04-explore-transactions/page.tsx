import type { Metadata } from "next";
import ExploreScreen from "@/components/explore/ExploreScreen";

// Explore Services · Transactions · Figma 6196:97295
export const metadata: Metadata = { title: "Explore Services · Transactions" };

export default function Page() {
  return <ExploreScreen initial="transactions" />;
}
