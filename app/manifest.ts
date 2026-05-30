import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MIMO — Premium Kickstarter Launch Partner",
    short_name: "MIMO",
    description:
      "Strategy, video, campaign page, ads, and bilingual copy for Kickstarter launches, delivered by one senior team.",
    start_url: "/en",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#05ce78",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon", type: "image/png", sizes: "180x180" },
    ],
  };
}
