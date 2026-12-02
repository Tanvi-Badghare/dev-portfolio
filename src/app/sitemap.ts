import type { MetadataRoute } from "next";
const base = "https://YOUR-ADDRESS.vercel.app"; // your real address
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, lastModified: new Date() },
    { url: `${base}/paddock`, lastModified: new Date() },
  ];
}