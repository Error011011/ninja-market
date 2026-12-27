import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { getProducts } from "@/api/ProductService";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  "use cache";
  cacheLife("hours");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/catalog`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/contacts`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  try {
    const products = await getProducts();

    const productRoutes: MetadataRoute.Sitemap = (products || []).map((item) => ({
      url: `${SITE_URL}/catalog/${item.handle}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    return [...staticRoutes, ...productRoutes];
  } catch (error) {
    console.error("Ошибка генерации sitemap:", error);
    return staticRoutes;
  }
};

export default sitemap;
