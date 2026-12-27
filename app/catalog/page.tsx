import type { Metadata } from "next";
import { Suspense } from "react";
import { cacheLife } from "next/cache";
import { getCategories, getProducts } from "@/api/ProductService";
import Loader from "@/components/Loader";
import CatalogList from "./CatalogList";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  title: "Каталог снарядов для ниндзя-спорта, OCR гонок и ниндзя-залов",
  description:
    "Купить подвесные снаряды, зацепы, кольца, нунчаки и оборудование для ниндзя-спорта, подготовки к OCR гонкам (Гонка Героев, Суперниндзя) и оснащения тренировочных залов.",
  alternates: {
    canonical: "/catalog",
  },
  openGraph: {
    title: "Каталог снарядов для ниндзя-спорта и OCR | NINJA MARKET",
    description:
      "Снаряды для ниндзя-атлетов, OCR-тренировок и оборудование для полос препятствий с доставкой по России.",
    url: `${SITE_URL}/catalog`,
    type: "website",
  },
};

const getCachedCatalogData = async () => {
  "use cache";
  cacheLife("hours");

  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return { products, categories };
};

const CatalogLoader = async () => {
  const { products, categories } = await getCachedCatalogData();

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Главная",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Каталог",
        item: `${SITE_URL}/catalog`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <CatalogList
        initialProducts={products}
        initialCategories={categories}
      />
    </>
  );
};

const CatalogPage = () => {
  return (
    <Suspense fallback={<Loader />}>
      <CatalogLoader />
    </Suspense>
  );
};

export default CatalogPage;
