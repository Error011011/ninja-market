"use client";

import {
  getCategories,
  getProducts,
  type ProductCategory,
  type ProductListItem,
} from "@/api/ProductService";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import Loader from "@/components/Loader";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import { usePathname } from "next/navigation";


interface CatalogListProps {
  initialProducts: ProductListItem[];
  initialCategories: ProductCategory[];
}

const CatalogList = ({
  initialProducts,
  initialCategories,
}: CatalogListProps) => {
  const pathname = usePathname();
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [quickOrderHandle, setQuickOrderHandle] = useState<string | null>(null);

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

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return products;

    return products.filter((product) => {
      const matchesTitle = product.title.toLowerCase().includes(query);
      const matchesSku = product.skus?.some((sku) =>
        sku.toLowerCase().includes(query)
      );

      return matchesTitle || Boolean(matchesSku);
    });
  }, [products, searchQuery]);

  useEffect(() => {
  window.scrollTo({ top: 0, behavior: "instant" });
  setSelectedCategoryId("");
  setSearchQuery("");

  const handlePageShow = (event: PageTransitionEvent) => {
    if (event.persisted) {
      setSelectedCategoryId("");
      setSearchQuery("");
    }
  };

      window.addEventListener("pageshow", handlePageShow);
      return () => window.removeEventListener("pageshow", handlePageShow);
    }, [pathname]);


  return (
    <section className="section">
      <div className="container">
        <div className="mb-2xl flex justify-between items-center font-mono">
          <h1 className="h1 uppercase">Каталог</h1>
          {filteredProducts && (
            <span className="text-signal text-2xl lg:text-4xl">
              НАЙДЕНО: {filteredProducts.length}
            </span>
          )}
        </div>

        <div>
          <div className="mb-2xl mx-auto flex-col lg:flex-row flex justify-between items-center gap-xl ">
            <div className="relative flex-1 w-full lg:w-1/2 lg:max-w-1/2 ">
              <label htmlFor="catalog-search" className="sr-only">
                Поиск по названию или артикулу
              </label>
              <input
                id="catalog-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск по названию или артикулу..."
                className="w-full rounded-full border border-border bg-background px-4 py-2.5 pr-9 text-base lg:text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:border-foreground"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Очистить поиск"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
            <div className="w-full lg:w-1/3">
              <label htmlFor="category-select" className="sr-only">
                Выберите категорию
              </label>
              <select
                id="category-select"
                value={selectedCategoryId}
                onChange={(e) => setSelectedCategoryId(e.target.value)}
                className="w-full rounded-full border border-border bg-background px-4 py-2.5 text-base lg:text-sm text-foreground outline-none transition focus:border-foreground"
              >
                <option value="">Все категории</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="catalog-loader"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Loader />
              </motion.div>
            ) : isError ? (
              <motion.div
                key="catalog-error"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="py-xl text-center"
              >
                <h3 className="h3 uppercase text-red-500">
                  Ошибка при загрузке товаров
                </h3>
              </motion.div>
            ) : !filteredProducts || filteredProducts.length === 0 ? (
              <motion.div
                key="catalog-empty"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="py-xl text-center"
              >
                <h3 className="h3 uppercase">Товары не найдены</h3>
              </motion.div>
            ) : (
              <motion.div
                key={`catalog-grid-${selectedCategoryId}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-sm"
              >
                {filteredProducts.map((product) => (
                  <ProductCard
                    id={product.id}
                    key={product.handle}
                    handle={product.handle}
                    title={product.title}
                    imageUrl={product.imageUrl}
                    price={product.price}
                    hasMultiplePrices={product.hasMultiplePrices}
                    onQuickOrder={setQuickOrderHandle}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <ProductModal
        handle={quickOrderHandle}
        onClose={() => setQuickOrderHandle(null)}
      />
    </section>
  );
};

export default CatalogList;
