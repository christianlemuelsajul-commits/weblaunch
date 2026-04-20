import Seo from "../components/Seo";
import HomeHero from "../sections/home/HomeHero";
import PricingPreviewSection from "../sections/home/PricingPreviewSection";
import ProjectsPreviewSection from "../sections/home/ProjectsPreviewSection";
import ServicesSection from "../sections/home/ServicesSection";
import TechStackSection from "../sections/home/TechStackSection";
import { getPageSeo } from "../seo/siteConfig";

export default function HomePage() {
  const seo = getPageSeo("/");

  return (
    <>
      <Seo {...seo} />
      <HomeHero />
      <TechStackSection />
      <ServicesSection />
      <PricingPreviewSection />
      <ProjectsPreviewSection />
    </>
  );
}
