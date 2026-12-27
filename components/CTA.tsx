import { Button } from "./ui/Button"
import { FaArrowRight } from "react-icons/fa";
import Link from "next/link";

const CTA = () => {
   return (
    <section className="section">
        <div className="container">
          <div className="p-lg grid grid-cols-1 lg:grid-cols-4 lg:items-end  gap-xl lg:gap-md  bg-accent rounded-xl">
            <div className="flex flex-col items-start gap-md col-span-2">
              <h2 className="h2 uppercase">Нужно оборудование под конкретный зал?</h2>
              <p>Пришлите размеры, чертёж или фото помещения — соберём смету и предложим схему расстановки.</p>
            </div>
            <div className="flex justify-start  lg:justify-end items-end col-span-4">
              <Button type="button" variant="primary"><Link className="flex items-center gap-xl" href={'contacts'}>Написать нам <FaArrowRight /></Link>  </Button>
            </div>
            
          </div>
        </div>
    </section>
  )
}

export default CTA