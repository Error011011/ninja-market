import { formatPrice } from "@/utils/priceHelper";
import Image from "next/image";
import Link from "next/link";

type ProductCardProps = {
  id: string
  title: string
  handle: string
  imageUrl: string | null
  price: number
  hasMultiplePrices?: boolean
}

const ProductCard = ({id, title, handle, imageUrl, price, hasMultiplePrices}: ProductCardProps) => {
   return (
    <article key={id} className="pb-md">  
    <Link className="w-full flex flex-col justify-center gap-md" href={`catalog/${handle}`}>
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
    </article>
  )
};

export default ProductCard;
