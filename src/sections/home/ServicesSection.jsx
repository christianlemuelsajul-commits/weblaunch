import FadeInSection from "../../components/FadeInSection";
import SectionHeading from "../../components/SectionHeading";
import ServiceCard from "../../components/ServiceCard";
import { services } from "../../content";

export default function ServicesSection() {
  return (
    <FadeInSection className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Services"
        title="Built to make your business look established from day one"
        description="Every package is designed to help you launch quickly with a polished, credible, conversion-focused website."
        align="center"
      />
      <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </FadeInSection>
  );
}
