import CTA from "@/components/CTA";
import Hero from "@/components/Hero";
import HowOrder from "@/components/HowOrder";
import LastProducts from "@/components/LatestProducts";
import Image from "next/image";

export default function Home() {
  return (
    <>
      
      <Hero/>
      <LastProducts/>
      <HowOrder/>
      <CTA/>
    </>
    
  );
}
