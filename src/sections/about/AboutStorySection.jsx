import FadeInSection from "../../components/FadeInSection";
import SectionHeading from "../../components/SectionHeading";
import { whyChooseUs } from "../../content";
import { CheckIcon } from "../../components/Icons";

export default function AboutStorySection() {
  return (
    <FadeInSection className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div>
          <SectionHeading
            eyebrow="Who We Are"
            title="WebLaunch builds modern landing pages for startups and small businesses"
            description="WebLaunch builds modern landing pages for startups and small businesses that want to establish a strong online presence quickly and affordably."
          />
          <div className="mt-10 rounded-[30px] border border-slate-200 bg-slate-50 p-8 shadow-[0_20px_55px_rgba(15,23,42,0.06)] dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-[0_20px_55px_rgba(2,6,23,0.34)]">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-sky-400">Mission</p>
            <p className="mt-4 text-lg leading-8 text-slate-700 dark:text-slate-300">
              Help businesses launch online faster with professional websites at accessible pricing.
            </p>
          </div>
        </div>

        <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-[0_22px_60px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-[0_22px_60px_rgba(2,6,23,0.34)]">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-sky-400">Why Choose Us</p>
          <ul className="mt-8 space-y-5">
            {whyChooseUs.map((item) => (
              <li key={item} className="flex items-start gap-4">
                <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-700 dark:bg-slate-800 dark:text-sky-400">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{item}</h3>
                  <p className="mt-1 text-sm leading-7 text-slate-600 dark:text-slate-300">
                    Built to support a smooth, launch-focused process from first conversation to final handoff.
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </FadeInSection>
  );
}
