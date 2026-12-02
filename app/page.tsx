import ShellClient from "@/components/ShellClient";
import "@/styles/shell.css";

export const metadata = { title: { absolute: "YSinvest · YUANTA Services prototype" } };

export default function Page() {
  // Figma reference overlay is a design-review aid: only in local development.
  return <ShellClient showOverlay={process.env.NODE_ENV === "development"} />;
}
