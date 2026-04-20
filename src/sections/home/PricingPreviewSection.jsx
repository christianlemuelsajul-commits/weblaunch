import FadeInSection from "../../components/FadeInSection";
import PricingCard from "../../components/PricingCard";
import SectionHeading from "../../components/SectionHeading";
import { pricingPlans } from "../../content";

export default function PricingPreviewSection() {
  return (
    <FadeInSection className="bg-slate-50/90 py-20 dark:bg-slate-950/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pricing Preview"
          title="Straightforward packages for every stage of your launch"
          description="Start with a focused website package, then scale into more flexible and advanced builds as your business grows."
          align="center"
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.name} {...plan} />
          ))}
        </div>
      </div>
    </FadeInSection>
  );
}
