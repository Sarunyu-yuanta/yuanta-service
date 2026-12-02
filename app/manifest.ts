import type { MetadataRoute } from "next";

// Installable as a full-screen app (Android "Install app" / iOS "Add to Home Screen").
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "YSinvest · YUANTA Services prototype",
    short_name: "YSinvest",
    start_url: "/screens/00-streaming",
    display: "standalone",
    orientation: "portrait",
    background_color: "#101318",
    theme_color: "#101318",
  };
}
