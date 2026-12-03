import { notFound } from "next/navigation";
import ShellClient from "@/components/ShellClient";
import "@/styles/shell.css";

export const metadata = { title: { absolute: "YSinvest · YUANTA Services prototype" } };

/* /dev — design-review shell (screen list, phone frame, Figma overlay). Local development only. */
export default function Page() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <ShellClient showOverlay />;
}
