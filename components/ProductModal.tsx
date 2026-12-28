"use client";

import ProductCarousel from "@/components/ProductCarousel";
import { useQuery } from "@tanstack/react-query";
import { getOneProduct } from "@/api/ProductService";
import Loader from "@/components/Loader";
import { useState, useEffect, useMemo } from "react";
import { useCartStore } from "@/store/store";
import { formatPrice } from "@/utils/priceHelper";
import { toast } from "sonner";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";

interface ProductModalProps {
  handle: string | null;
  onClose: () => void;
}

const ProductModal = ({ handle, onClose }: ProductModalProps) => {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState<number>(1);
  const addItem = useCartStore((state) => state.addItem);

  const isOpen = Boolean(handle);
  

  useEffect(() => {
    setSelectedOptions({});
    setQuantity(1);
  }, [handle]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const {
    data: product,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["product", handle],
    queryFn: () => getOneProduct(handle!),
    enabled: !!handle,
  });
  

  useEffect(() => {
    if (!product?.options?.length) return;

    setSelectedOptions((prev) => {
      if (Object.keys(prev).length > 0) return prev;

      const initial: Record<string, string> = {};
      const firstVariantOptions = product.variants[0]?.options || {};

      product.options.forEach((opt) => {
        initial[opt.title] =
          firstVariantOptions[opt.title] ?? opt.values[0]?.value ?? "";
      });

      return initial;
    });
  }, [product]);

  const visibleOptions =
    product?.options.filter((opt) => opt.title !== "Default option") ?? [];

  const selectedVariant = useMemo(() => {
    if (!product) return undefined;
    if (!product.options.length) return product.variants[0];

    return (
      product.variants.find((variant) =>
        product.options.every(
          (opt) => variant.options[opt.title] === selectedOptions[opt.title]
        )
      ) ?? product.variants[0]
    );
  }, [product, selectedOptions]);

  const currentPrice = selectedVariant?.price ?? product?.price ?? null;

  if (!isOpen) return null;

  const handleOptionChange = (optionTitle: string, value: string) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [optionTitle]: value,
    }));
  };

  const handleQuantityChange = (newQty: number) => {
    if (newQty < 1) return;
    setQuantity(newQty);
  };

  const handleAddToCart = () => {
    if (!product || !selectedVariant || currentPrice === null) return;

    addItem({
      productId: product.id,
      variantId: selectedVariant.id,
      handle: product.handle,
      title: product.title,
      options: selectedOptions,
      price: currentPrice,
      quantity,
      imageUrl: product.images[0]?.url ?? null,
    });

    setQuantity(1);
    toast.success("Товар добавлен в корзину");
    onClose();
  };
    return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="product-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-sm md:p-lg overscroll-contain"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            key="product-modal-content"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[90vh] w-full max-w-5xl xl:max-w-7xl 2xl:max-w-[1440px] flex-col overflow-hidden border border-border bg-background text-foreground shadow-xl rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border px-lg py-md">
              {product ? (
                <Link
                  href={`/catalog/${product.handle}`}
                  onClick={onClose}
                  className="font-mono text-xs uppercase text-muted-foreground hover:text-foreground underline"
                >
                  Перейти на страницу товара
                </Link>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Закрыть"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-base transition-colors hover:border-foreground cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="overflow-y-auto overscroll-contain p-lg lg:p-xl">
              {isLoading ? (
                <div className="py-xl flex justify-center">
                  <Loader />
                </div>
              ) : isError ? (
                <div className="py-xl text-center">
                  <p className="uppercase">
                    Ошибка загрузки продукта: {error?.message}
                  </p>
                </div>
              ) : !product ? (
                <div className="py-xl text-center">
                  <p className="uppercase">Продукт не найден</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl">
                  <div className="mb-md lg:mb-0">
                    <ProductCarousel images={product.images} />
                  </div>

                  <div className="flex flex-col items-center lg:items-start gap-md w-full">
                    <div className="flex flex-col items-center lg:items-start gap-md text-center lg:text-start w-full">
                      <h2 className="h2 uppercase">{product.title}</h2>
                      <p className="whitespace-pre-wrap leading-relaxed">
                        {product.description}
                      </p>

                      {visibleOptions.length > 0 && (
                        <div className="flex flex-col gap-lg w-full lg:max-w-md">
                          {visibleOptions.map((option) => (
                            <div
                              key={option.id}
                              className="flex flex-col gap-sm w-full text-start"
                            >
                              <label
                                htmlFor={`modal-option-${option.id}`}
                                className="font-mono uppercase text-muted-foreground text-sm"
                              >
                                {option.title}
                              </label>
                              <select
                                id={`modal-option-${option.id}`}
                                value={
                                  selectedOptions[option.title] ??
                                  option.values[0]?.value ??
                                  ""
                                }
                                onChange={(e) =>
                                  handleOptionChange(option.title, e.target.value)
                                }
                                className="w-full min-w-[200px] px-4 py-3 bg-transparent border border-muted-foreground focus:border-foreground text-sm uppercase focus:outline-none rounded-full"
                              >
                                {option.values.map((val) => (
                                  <option
                                    key={val.id}
                                    value={val.value}
                                    className="bg-background text-foreground"
                                  >
                                    {val.value}
                                  </option>
                                ))}
                              </select>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="mb-md flex flex-col sm:flex-row items-center sm:items-end gap-md w-full">
                        <div className="flex flex-col gap-2 text-start">
                          <label
                            htmlFor="modal-quantity-input"
                            className="mb-xs font-mono uppercase text-muted-foreground text-sm"
                          >
                            Количество
                          </label>
                          <div className="flex items-center border border-foreground h-[48px] rounded-full">
                            <button
                              type="button"
                              onClick={() => handleQuantityChange(quantity - 1)}
                              disabled={quantity <= 1}
                              className="px-4 h-full text-lg disabled:opacity-40 transition-colors cursor-pointer"
                              aria-label="Уменьшить количество"
                            >
                              −
                            </button>
                            <input
                              id="modal-quantity-input"
                              type="number"
                              min={1}
                              value={quantity}
                              onChange={(e) =>
                                handleQuantityChange(Number(e.target.value) || 1)
                              }
                              className="w-14 text-center bg-transparent text-sm focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                            />
                            <button
                              type="button"
                              onClick={() => handleQuantityChange(quantity + 1)}
                              className="px-4 h-full text-lg transition-colors cursor-pointer"
                              aria-label="Увеличить количество"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <button
                          onClick={handleAddToCart}
                          disabled={!selectedVariant || currentPrice === null}
                          type="button"
                          className="w-full sm:w-auto px-lg py-md sm:py-sm bg-signal text-background cursor-pointer rounded-full hover:opacity-80 duration-500 focus:outline-none"
                        >
                          Добавить в корзину
                        </button>
                      </div>

                      <span className="mb-md text-4xl">
                        {formatPrice(currentPrice)}
                      </span>

                      {product?.specs && product.specs.length > 0 && (
                        <dl className="flex flex-col w-full">
                          {product.specs.map((spec) => (
                            <div
                              key={spec.name}
                              className="py-md flex justify-between items-center border-t border-border"
                            >
                              <dt className="font-mono uppercase text-muted-foreground text-[16px]">
                                {spec.name}
                              </dt>
                              <dd className="text-[14px]">
                                {spec.name === "Вес"
                                  ? `${spec.value} г`
                                  : spec.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

};

export default ProductModal;


