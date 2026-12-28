'use client'

import ProductCarousel from "@/components/ProductCarousel";
import { useQuery } from "@tanstack/react-query";
import { getOneProduct } from "@/api/ProductService";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Loader from "@/components/Loader";
import { useState, useEffect, useMemo } from "react";
import { useCartStore } from "@/store/store";
import { formatPrice } from "@/utils/priceHelper";
import BackButton from "@/components/BackButton";
import { toast } from "sonner";
import { ProductData } from "@/api/ProductService";
import { PageTransition } from "@/components/animation/PageTransition";

const ProductItem = ({ handle, initialProduct }: { handle: string, initialProduct?: ProductData }) => {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() => {
    if (!initialProduct?.options?.length) return {};
    const initial: Record<string, string> = {};
    const firstVariantOptions = initialProduct.variants[0]?.options || {};

    initialProduct.options.forEach((opt) => {
      initial[opt.title] =
        firstVariantOptions[opt.title] ?? opt.values[0]?.value ?? "";
    });
    return initial;
  });
  
  // const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState<number>(1);
  const addItem = useCartStore((state) => state.addItem);

  const { data: product, isLoading, isError, error } = useQuery({
    queryKey: ["product", handle],
    queryFn: () => getOneProduct(handle),
    initialData: initialProduct,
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

  const visibleOptions = product?.options.filter(
  (opt) => opt.title !== "Default option"
  ) ?? [];
  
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

  if (isLoading) return <Loader />;

  if (isError) {
    return (
      <PageTransition>
        <section className="section">
          <div className="container">
            <div className="flex justify-center items-center text-center">
              <p className="uppercase">Ошибка загрузки продукта: {error?.message}</p>
            </div>
          </div>
        </section>
      </PageTransition>
    );
  }

  if (!product) {
    return (
      <PageTransition>
        <section className="section">
          <div className="container">
            <div className="flex flex-col justify-center items-center gap-md text-center">
              <p className="uppercase">Продукт не найден</p>
              <Button href="/catalog" variant="primary">Вернуться в каталог</Button>
            </div>
          </div>
        </section>
      </PageTransition>
    );
  }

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
    if (!selectedVariant || currentPrice === null) return;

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
  };

  return (
    <PageTransition>
      <section className="relative section">
        <div className="container">
          <BackButton />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl">
            <div className="mb-xl lg:mb-0">
              <ProductCarousel images={product.images} />
            </div>

            <div className="flex flex-col items-center lg:items-start gap-md w-full">
              <div className="flex flex-col items-center xl:items-start gap-md text-center xl:text-start w-full">
                <h1 className="h2 uppercase">{product.title}</h1>
                <p className="whitespace-pre-wrap leading-relaxed">{product.description}</p>

                {visibleOptions.length > 0 && (
                  <div className="flex flex-col gap-lg w-full lg:max-w-md">
                    {visibleOptions.map((option) => (
                      <div key={option.id} className="flex flex-col gap-sm w-full text-start">
                        <label
                          htmlFor={`option-${option.id}`}
                          className="font-mono uppercase text-muted-foreground text-sm"
                        >
                          {option.title}
                        </label>
                        <select
                          id={`option-${option.id}`}
                          value={selectedOptions[option.title] ?? option.values[0]?.value ?? ""}
                          onChange={(e) => handleOptionChange(option.title, e.target.value)}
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



                <div className="mb-xl flex flex-col lg:flex-row items-center lg:items-end gap-xl">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-md">
                    <div className="flex flex-col gap-2 text-start">
                      <label
                        htmlFor="quantity-input"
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
                          id="quantity-input"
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
                  </div>

                  <button
                    onClick={handleAddToCart}
                    disabled={!selectedVariant || currentPrice === null}
                    type="button"
                    className="px-lg py-md xl:py-sm 2xl:sm bg-signal text-background cursor-pointer rounded-full hover:opacity-80 duration-500 focus:outline-none"
                  >
                    Добавить в корзину
                  </button>
                </div>

                <span className="mb-xl text-4xl">
                  {formatPrice(currentPrice)}
                </span>

                {product?.specs && product.specs.length > 0 && (
                  <dl className="flex flex-col w-full">
                    {product.specs.map((spec) => (
                      <div
                        key={spec.name}
                        className="py-lg lg:py-md flex justify-between items-center border-t border-border"
                      >
                        <dt className="font-mono uppercase text-muted-foreground text-[16px]">
                          {spec.name}
                        </dt>
                        <dd className="text-[14px]">
                          {spec.name === "Вес" ? `${spec.value} г` : spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default ProductItem;
