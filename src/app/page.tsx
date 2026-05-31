import { Header } from "@/components/Header";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Comparison } from "@/components/sections/Comparison";
import { Cta } from "@/components/sections/Cta";
import { Hero } from "@/components/sections/Hero";
import { HowToUse } from "@/components/sections/HowToUse";
import { Insight } from "@/components/sections/Insight";
import { Matrix } from "@/components/sections/Matrix";
import { Problem } from "@/components/sections/Problem";
import { Product } from "@/components/sections/Product";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Insight />
        <Matrix />
        <Product />
        <HowToUse />
        <BeforeAfter />
        <Comparison />
        <Cta />
      </main>
    </>
  );
}
