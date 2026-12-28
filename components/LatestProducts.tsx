'use client'

import { getLatestProducts } from "@/api/ProductService"
import { useQuery } from "@tanstack/react-query"
import { LatestProductsCarousel } from "./LatestProductsCarousel"
import { FaLongArrowAltRight } from "react-icons/fa";
import Link from "next/link";
import ProductModal from "./ProductModal";
import { useState } from "react";
import { TextReveal } from "./animation/TextReveal";

const LastProducts = () => {
  const [quickOrderHandle, setQuickOrderHandle] = useState<string | null>(null)

  const {data: products = [], isLoading,} = useQuery({
    queryKey: ["latest-products"],
    queryFn: getLatestProducts
  })

  if (!isLoading && products.length === 0) {
    return null;
  }


  return (
    <section className="section">
        <div className="container">
          <TextReveal delay={0.4}>
              <div className="mb-xl flex justify-between items-center">
                <h2 className="h2 uppercase">Новинки</h2>
                <Link href={'catalog'} className="hidden md:flex items-center gap-xs font-mono text-[14px] uppercase ">Перейти в каталог <FaLongArrowAltRight /></Link>
              </div>

              {isLoading ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-80 animate-pulse rounded-xl bg-gray-100"
                    />
                  ))}
                </div>
              ) : (
                <LatestProductsCarousel products={products}  onQuickOrder={setQuickOrderHandle} />
              )}
          </TextReveal>
            
        </div>
        <ProductModal
        handle={quickOrderHandle}
        onClose={() => setQuickOrderHandle(null)}
      />
    </section>
  )
}

export default LastProducts