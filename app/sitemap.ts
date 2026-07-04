// app/sitemap.ts
import { MetadataRoute } from "next";
import { getAllLocations, getAllCoaches } from "@/lib/db";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://wavematch.example.com";
  const locations = getAllLocations().map((l) => ({
    url: `${base}/surf-coach/${l.id}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));
  const coaches = getAllCoaches().map((c) => ({
    url: `${base}/coach/${c.id}`,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [
    { url: base, changeFrequency: "daily", priority: 1 },
    { url: `${base}/surf-coach`, changeFrequency: "weekly", priority: 0.9 },
    ...locations,
    ...coaches,
  ];
}
