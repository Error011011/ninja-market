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
              <Button href="catalog" variant="primary" className="flex items-center gap-xl">Смотреть каталог <FaArrowRight /></Button>
             <a className="flex items-center gap-xl px-lg py-md hover:bg-border text-foreground bg-accent cursor-pointer rounded-full duration-500 focus:outline-none" href={'#howorder'}>Как заказать<FaArrowDown /></a>
            </div>
          </div>
        </div>
    </section>
  )
};

export default Hero;
