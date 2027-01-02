import type { MetadataRoute } from "next";

// lets a phone install DineVale to the home screen
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DineVale",
    short_name: "DineVale",
    description: "Food delivery, pickup and table booking",
    start_url: "/",
    display: "standalone",
    background_color: "#faf5fa",
    theme_color: "#521b41",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
