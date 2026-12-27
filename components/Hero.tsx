import { Button } from "./ui/Button";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { FaArrowDown } from "react-icons/fa";

const Hero = () => {
   return (
    <section className="section">
        <div className="container">
          <div className="flex flex-col items-center gap-xl ">
            <div className="flex flex-col items-center gap-md text-center">
               <span className="h6 block">Ниндзя-спорт · Obstacle Racing · тренировочные залы</span>
                <h1 className="h1 uppercase"><span className="text-signal">NINJA</span> MARKET</h1>        
                <p>Проектируем и производим оборудование для ниндзя-спорта, гонок с препятствиями и тренировочных залов — от одной тарелки до полной трассы</p>
            </div>
            <div className="flex flex-col lg:flex-row items-center lg:items-end lg:justify-end gap-md">
              <Button type="button"  variant="primary"><Link className="flex items-center gap-xl" href={'/catalog'}>Смотреть каталог  <FaArrowRight /></Link></Button>
              <Button type="button"  variant="secondary"><a className="flex items-center gap-xl" href={'#howorder'}>Как заказать <FaArrowDown /></a></Button>
            </div>
          </div>
        </div>
    </section>
  )
};

export default Hero;
