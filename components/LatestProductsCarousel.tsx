"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import type { ProductListItem } from "@/api/ProductService";
import ProductCard from "./ProductCard";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";


type LatestProductsCarouselProps = {
  products: ProductListItem[];
  onQuickOrder?: (handle: string) => void;
};

export const LatestProductsCarousel = ({
  products, onQuickOrder
}: LatestProductsCarouselProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <div className="w-full">
      <div className="mb-md overflow-hidden" ref={emblaRef}>
        <div className="flex touch-pan-y gap-md">
          {products.map(({id, title, handle, imageUrl, price, hasMultiplePrices}) => (
            <div
              key={id}
              className="min-w-0 shrink-0 grow-0 basis-full md:basis-[calc(50%-var(--spacing-md)/2)] lg:basis-[calc(33.3333%-var(--spacing-md)*2/3)]"
            >
              <ProductCard id={id} title={title} handle={handle} imageUrl={imageUrl} price={price} hasMultiplePrices={hasMultiplePrices} onQuickOrder={onQuickOrder}/>
            </div>
          ))}
          
        </div>
      </div>

     <div className="flex items-center justify-end gap-lg">
        <button
            type="button"
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            aria-label="Предыдущий слайд"
            className="flex h-13 w-13 items-center justify-center rounded-full border border-gray-300 transition hover:border-foreground  disabled:opacity-40"
        >
            <FaArrowLeft className="h-4 w-4" />
        </button>
        <button
            type="button"
            onClick={scrollNext}
            disabled={!canScrollNext}
            aria-label="Следующий слайд"
            className="flex h-13 w-13 items-center justify-center rounded-full border border-gray-300 transition hover:border-foreground  disabled:opacity-40"
        >
            <FaArrowRight className="h-4 w-4" />
        </button>
    </div>

    </div>
  );
};
