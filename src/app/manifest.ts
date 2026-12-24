import { hub } from "@/content/hub";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: hub.name,
    short_name: hub.name,
    description: hub.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F6F5F2",
    theme_color: "#0C0C0E",
    icons: [{ src: "/favicon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
