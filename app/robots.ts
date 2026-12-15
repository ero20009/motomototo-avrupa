import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://motomototo.com.tr/sitemap.xml",
    host: "https://motomototo.com.tr",
  };
}
