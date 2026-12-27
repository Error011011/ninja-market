import Loader from "@/components/Loader";
import { Suspense } from "react";
import { cacheLife } from "next/cache";
import ProductItem from "./ProductItem";
import { getOneProduct } from "@/api/ProductService";
import { Metadata } from "next";
import { notFound } from "next/navigation";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const BRAND_NAME = "NINJA MARKET";

interface PageProps {
  params: Promise<{ handle: string }>;
}

const getCachedProduct = async (handle: string) => {
  "use cache";
  cacheLife("hours");
  return getOneProduct(handle);
};

export const generateMetadata = async ({
  params,
}: PageProps): Promise<Metadata> => {
  const { handle } = await params;
  const product = await getCachedProduct(handle);

  if (!product) {
    return {
      title: "Товар не найден",
      robots: { index: false, follow: false },
    };
  }

  const title = `${product.title} — купить для ниндзя-спорта и Obstacle racing`;
  const description =
    product.description?.replace(/\s+/g, " ").trim().slice(0, 160) ||
    `Купить ${product.title} для тренировок по ниндзя-спорту, подготовки к OCR гонкам и оснащения ниндзя-залов. Доставка по России.`;

  const mainImage = product.images?.[0]?.url;

  return {
    title,
    description,
    alternates: {
      canonical: `/catalog/${handle}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/catalog/${handle}`,
      type: "website",
      ...(mainImage && {
        images: [{ url: mainImage, alt: product.title }],
      }),
    },
  };
};

const ProductLoader = async ({ params }: PageProps) => {
  const { handle } = await params;
  const product = await getCachedProduct(handle);

  if (!product) {
    notFound();
  }

  const variantPrices = product.variants
    .map((v) => v.price)
    .filter((p): p is number => typeof p === "number" && p > 0);
  const lowestPrice =
    variantPrices.length > 0 ? Math.min(...variantPrices) : product.price ?? 0;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    image: product.images.map((img) => img.url),
    description: product.description || undefined,
    sku: product.variants?.[0]?.id || product.id,
    brand: {
      "@type": "Brand",
      name: BRAND_NAME,
    },
    ...(product.specs.length > 0 && {
      additionalProperty: product.specs.map((spec) => ({
        "@type": "PropertyValue",
        name: spec.name,
        value: spec.name === "Вес" ? `${spec.value} г` : String(spec.value),
      })),
    }),
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/catalog/${handle}`,
      priceCurrency: "RUB",
      price: lowestPrice,
      availability:
        lowestPrice > 0
          ? "https://schema.org"
          : "https://schema.org",
    },
  };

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
      {
        "@type": "ListItem",
        position: 3,
        name: product.title,
        item: `${SITE_URL}/catalog/${handle}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProductItem handle={handle} initialProduct={product} />
    </>
  );
};

const ProductPage = ({ params }: PageProps) => {
  return (
    <Suspense fallback={<Loader />}>
      <ProductLoader params={params} />
    </Suspense>
  );
};

export default ProductPage;