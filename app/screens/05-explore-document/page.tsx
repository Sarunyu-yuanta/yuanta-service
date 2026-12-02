import type { Metadata } from "next";
import ExploreScreen from "@/components/explore/ExploreScreen";

// Explore Services · Document · Figma 6196:97995
export const metadata: Metadata = { title: "Explore Services · Document" };

export default function Page() {
  return <ExploreScreen initial="document" />;
}
