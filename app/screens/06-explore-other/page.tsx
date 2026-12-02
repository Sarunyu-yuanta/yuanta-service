import type { Metadata } from "next";
import ExploreScreen from "@/components/explore/ExploreScreen";

// Explore Services · Other · Figma 6196:98355
export const metadata: Metadata = { title: "Explore Services · Other" };

export default function Page() {
  return <ExploreScreen initial="other" />;
}
