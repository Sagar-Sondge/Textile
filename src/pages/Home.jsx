import useSeo from "../hooks/useSeo";
import Hero from "../components/Hero";
import FabricMarquee from "../components/FabricMarquee";
import AboutHighlight from "../components/AboutHighlight";
import ProductRangeHero from "../components/ProductRangeHero";
import GlobalClientele from "../components/GlobalClientele";
import { Stats, WhyAshva, CustomDesign, Process, FinalCTA } from "../components/HomeSections";

export default function Home() {
  useSeo("", "Ashva Global exports premium shirting and suiting fabrics to 21 countries. Cotton, poly-cotton, linen and wool blends, made to your design.");
  return (
    <>
      <Hero />
      <FabricMarquee />
      <Stats />
      <AboutHighlight />
      <ProductRangeHero />
      <WhyAshva />
      <CustomDesign />
      <Process />
      <GlobalClientele />
      <FinalCTA />
    </>
  );
}
