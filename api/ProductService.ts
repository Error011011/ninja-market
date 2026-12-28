import { axiosClient } from "./axios";

export interface ProjectImage {
  id: string;
  url: string;
}

export interface ProjectImage {
  id: string;
  url: string;
}

export interface ProductImage {
  id: string;
  url: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  handle: string;
}

export interface ProductOptionGroup {
  id: string;
  title: string;
  values: {
    id: string;
    value: string;
  }[];
}

export interface ProductSpec {
  name: string;
  value: string | number;
}

export interface ProductVariantInfo {
  id: string;
  title: string;
  price: number | null;
  options: Record<string, string>;
}

export interface ProductData {
  id: string;
  title: string;
  handle: string;
  description: string | null;
  images: ProductImage[];
  specs: ProductSpec[];
  options: ProductOptionGroup[];
  price: number | null;
  variants: ProductVariantInfo[];
}

export interface ProductListItem {
  id: string;
  handle: string;
  title: string;
  imageUrl: string | null;
  price: number;
  hasMultiplePrices: boolean
  skus?: string[];
}

interface MedusaRawOptionValue {
  id: string;
  value: string;
  option?: {
    id: string;
    title: string;
  };
}

interface MedusaRawOption {
  id: string;
  title: string;
  values?: {
    id: string;
    value: string;
  }[];
}

interface MedusaRawVariant {
  id: string;
  title: string;
  calculated_price?: {
    calculated_amount?: number;
  };
  options?: MedusaRawOptionValue[];
  sku?: string | null;
}

interface MedusaRawProduct {
  id: string;
  title: string;
  handle: string;
  description?: string | null;
  metadata?: Record<string, unknown> | null;
  images?: ProductImage[];
  options?: MedusaRawOption[];
  variants?: MedusaRawVariant[];
}

interface MedusaProductsResponse {
  products: MedusaRawProduct[];
}

export const getCategories = async (): Promise<ProductCategory[]> => {
  const salesChannelId = process.env.NEXT_PUBLIC_SALES_CHANNEL_ID;
  if (!salesChannelId) return [];

  const { data } = await axiosClient.get<{ product_categories: ProductCategory[] }>(
    `/store/sales-channels/${salesChannelId}/categories`
  );

  return data.product_categories || [];
};

export const getProducts = async (
  categoryId?: string
): Promise<ProductListItem[]> => {
  const { data } = await axiosClient.get<MedusaProductsResponse>(
    "/store/products",
    {
      params: {
        ...(categoryId && { "category_id[]": categoryId }),
        region_id: process.env.NEXT_PUBLIC_DEFAULT_REGION_ID,
        fields: "id,handle,title,*images,*variants.calculated_price,variants.sku",
      },
    }
  );


  return (data.products || []).map((product) => {
    const prices = (product.variants || [])
      .map((variant) => variant.calculated_price?.calculated_amount)
      .filter((amount): amount is number => typeof amount === "number");

    const skus = (product.variants || [])
      .map((variant) => variant.sku)
      .filter((sku): sku is string => typeof sku === "string" && sku.trim().length > 0);

    return {
      id: product.id,
      handle: product.handle,
      title: product.title,
      imageUrl: product.images?.[0]?.url ?? null,
      price: prices.length > 0 ? Math.min(...prices) : 0,
      hasMultiplePrices: new Set(prices).size > 1,
      skus, 
    };
  });
};

export const getOneProduct = async (
  handle: string
): Promise<ProductData | null> => {
  const { data } = await axiosClient.get<MedusaProductsResponse>(
    "/store/products",
    {
      params: {
        handle,
        limit: 1,
        region_id: process.env.NEXT_PUBLIC_DEFAULT_REGION_ID,
        fields:
          "id,title,handle,description,metadata,*images,*options,*options.values,*variants,*variants.calculated_price,*variants.options,*variants.options.option",
      },
    }
  );

  const product = data.products?.[0];

  if (!product) {
    return null;
  }

  const firstVariant = product.variants?.[0];
  const calcPrice = firstVariant?.calculated_price;

  // 1. Все опции товара (кроме пустых)
  const options: ProductOptionGroup[] = (product.options || [])
    .filter((opt) => (opt.values || []).length > 0)
    .map((opt) => ({
      id: opt.id,
      title: opt.title.trim(),
      values: (opt.values || []).map((val) => ({
        id: val.id,
        value: val.value,
      })),
    }));

  // 2. Характеристики напрямую из product.metadata
  const specs: ProductSpec[] = Object.entries(product.metadata || {})
    .filter(
      ([, value]) =>
        (typeof value === "string" && value.trim() !== "") ||
        typeof value === "number"
    )
    .map(([key, value]) => ({
      name: key,
      value: value as string | number,
    }));

  // 3. Варианты с нормализованными ключами опций и ценой каждого варианта
  const variants: ProductVariantInfo[] = (product.variants || []).map((v) => {
    const optionsMap: Record<string, string> = {};
    (v.options || []).forEach((optVal) => {
      if (optVal.option?.title) {
        optionsMap[optVal.option.title.trim()] = optVal.value;
      }
    });

    return {
      id: v.id,
      title: v.title,
      price:
        typeof v.calculated_price?.calculated_amount === "number"
          ? v.calculated_price.calculated_amount
          : null,
      options: optionsMap,
    };
  });

  return {
    id: product.id,
    title: product.title,
    handle: product.handle,
    description: product.description ?? null,
    images: product.images ?? [],
    specs,
    options,
    price:
      typeof calcPrice?.calculated_amount === "number"
        ? calcPrice.calculated_amount
        : null,
    variants,
  };
};

export const getLatestProducts = async (): Promise<ProductListItem[]> => {
  const { data } = await axiosClient.get<MedusaProductsResponse>(
    "/store/products",
    {
      params: {
        limit: 10,
        order: "-created_at",
        region_id: process.env.NEXT_PUBLIC_DEFAULT_REGION_ID,
        fields: "id,handle,title,*images,*variants.calculated_price",
      },
    }
  );

  return (data.products || []).map((product) => {
    const prices = (product.variants || [])
      .map((variant) => variant.calculated_price?.calculated_amount)
      .filter((amount): amount is number => typeof amount === "number");

    const minPrice = prices.length > 0 ? Math.min(...prices) : 0;

    return {
      id: product.id,
      handle: product.handle,
      title: product.title,
      imageUrl: product.images?.[0]?.url ?? null,
      price: minPrice,
      hasMultiplePrices: new Set(prices).size > 1,
    };
  });
};
