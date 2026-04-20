import FadeInSection from "../../components/FadeInSection";
import SectionHeading from "../../components/SectionHeading";
import { processSteps } from "../../content";

export default function ProcessTimelineSection() {
  return (
    <FadeInSection className="bg-slate-50/90 py-20 dark:bg-slate-950/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Process"
          title="A clear launch path from idea to live website"
          description="Each step is simple, collaborative, and focused on helping your business get online without unnecessary delays."
          align="center"
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <article key={step.title} className="relative rounded-[28px] border border-slate-200 bg-white p-7 shadow-[0_18px_50px_rgba(15,23,42,0.06)] dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-[0_18px_50px_rgba(2,6,23,0.34)]">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#0C45C8_0%,#2563EB_52%,#38BDF8_100%)] text-base font-semibold text-white shadow-[0_16px_35px_rgba(37,99,235,0.22)]">
                0{index + 1}
              </div>
              <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </FadeInSection>
  );
}
