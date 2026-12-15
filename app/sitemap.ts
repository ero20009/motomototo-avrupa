import type { MetadataRoute } from "next";

const SITE_URL = "https://motomototo.com.tr";

// Şimdilik tek sayfa var. İlan sayfaları açıldığında veritabanından
// her ilan için bir satır eklenecek.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
  ];
}
