import { notFound } from "next/navigation";
import CompareClient from "@/components/CompareClient";

/* Dev-only design QA: /dev/compare?s=01-home&h=2420[&mode=diff]
   Left = the built screen (static, no animations), right = Figma render. */
export default function Page() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <CompareClient />;
}
