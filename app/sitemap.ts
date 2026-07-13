import { MetadataRoute } from "next";
import { navigation } from "@/data/navigation";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = "https://neelshah.dev";

  return navigation.map((item) => ({
    url: `${siteUrl}/${item.href.replace("#", "")}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: item.href === "#home" ? 1 : 0.7,
  }));
}
