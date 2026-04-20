import Button from "../components/Button";
import Seo from "../components/Seo";
import AboutStorySection from "../sections/about/AboutStorySection";
import ProcessTimelineSection from "../sections/about/ProcessTimelineSection";
import { getPageSeo } from "../seo/siteConfig";

export default function AboutPage() {
  const seo = getPageSeo("/about");

  return (
    <>
      <Seo {...seo} />
      <section className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-700 dark:text-sky-400">About WebLaunch</p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
            Startup-inspired websites built for fast-moving businesses
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
            We focus on clean design, thoughtful structure, and launch-ready development so small businesses can show up online with confidence.
          </p>
          <div className="mt-8">
            <Button to="/contact" showArrow>
              Start Your Project
            </Button>
          </div>
        </div>
      </section>
      <AboutStorySection />
      <ProcessTimelineSection />
    </>
  );
}
