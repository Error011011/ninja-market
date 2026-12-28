import { formatPrice } from "@/utils/priceHelper";
import Image from "next/image";
import Link from "next/link";
import { HiArrowLongRight } from "react-icons/hi2";

type ProductCardProps = {
  id: string
  title: string
  handle: string
  imageUrl: string | null
  price: number
  hasMultiplePrices?: boolean
  onQuickOrder?: (handle: string) => void;
}

const ProductCard = ({id, title, handle, imageUrl, price, hasMultiplePrices, onQuickOrder}: ProductCardProps) => {
   return (
    <article key={id} className="pb-md">  
    <Link className="mb-sm w-full flex flex-col justify-center gap-md" href={`catalog/${handle}`}>
        <div className="relative w-full aspect-square overflow-hidden">
          {imageUrl ? (
              <Image src={imageUrl} alt={title || "Product Image"} fill className="object-cover hover:scale-105 duration-300" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-border text-text-secondary">
                Нет изображения
              </div>
            )}
        </div>
        <div className="flex justify-between items-center">
          <h4 className="h4 uppercase">{title}</h4>
          <span>{hasMultiplePrices && 'от'} {formatPrice(price)}</span>
        </div>
    </Link>  
        <button onClick={() => onQuickOrder?.(handle)} className="py-md px-md lg:py-sm lg:px-sm flex justify-between items-center w-full bg-fog hover:bg-accent duration-300 cursor-pointer rounded-xl">Добавить в корзину <HiArrowLongRight /></button>


    </article>
  )
};

export default ProductCard;
