"use client";

import {
  getCategories,
  getProducts,
  type ProductCategory,
  type ProductListItem,
} from "@/api/ProductService";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import Loader from "@/components/Loader";
import ProductCard from "@/components/ProductCard";

interface CatalogListProps {
  initialProducts: ProductListItem[];
  initialCategories: ProductCategory[];
}

const CatalogList = ({
  initialProducts,
  initialCategories,
}: CatalogListProps) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");

  const { data: categories = [] } = useQuery<ProductCategory[]>({
    queryKey: ["sales-channel-categories"],
    queryFn: getCategories,
    initialData: initialCategories,
    staleTime: 60 * 1000,
  });

  const {
    data: products = [],
    isLoading,
    isError,
  } = useQuery<ProductListItem[]>({
    queryKey: ["products", selectedCategoryId],
    queryFn: () => getProducts(selectedCategoryId || undefined),
    initialData: selectedCategoryId === "" ? initialProducts : undefined,
    staleTime: 60 * 1000,
  });

  return (
    <section className="section">
      <div className="container">
        <div className="mb-2xl flex justify-between items-center font-mono">
          <h1 className="h1 uppercase">Каталог</h1>
          {products && (
            <span className="text-signal text-2xl lg:text-4xl">
              {products.length}
            </span>
          )}
        </div>

        <div>
          <div className="mb-2xl mx-auto flex justify-center items-center md:max-w-1/2 2xl:max-w-1/3">
            <label htmlFor="category-select" className="sr-only">
              Выберите категорию
            </label>
            <select
              id="category-select"
              value={selectedCategoryId}
              onChange={(e) => setSelectedCategoryId(e.target.value)}
              className="w-full rounded-full border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition focus:border-foreground"
            >
              <option value="">Все категории</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            {isLoading ? (
              <Loader />
            ) : isError ? (
              <div className="py-xl text-center">
                <h3 className="h3 uppercase text-red-500">
                  Ошибка при загрузке товаров
                </h3>
              </div>
            ) : !products || products.length === 0 ? (
              <div className="py-xl text-center">
                <h3 className="h3 uppercase">Товары не найдены</h3>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-sm">
                {products.map((product) => (
                  <ProductCard
                    id={product.id}
                    key={product.handle}
                    handle={product.handle}
                    title={product.title}
                    imageUrl={product.imageUrl}
                    price={product.price}
                    hasMultiplePrices={product.hasMultiplePrices}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CatalogList;
