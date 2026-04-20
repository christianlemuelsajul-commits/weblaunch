import Button from "../../components/Button";
import { ArrowRightIcon, RocketIcon, SparkIcon } from "../../components/Icons";
import { contactLinks } from "../../content";

function Metric({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-[0_18px_40px_rgba(15,23,42,0.07)] backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-[0_18px_40px_rgba(2,6,23,0.34)]">
      <p className="text-lg font-semibold text-slate-950 dark:text-white sm:text-xl">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">{label}</p>
    </div>
  );
}

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="home-hero-title">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-[4.5rem] pt-12 sm:px-6 md:gap-14 md:pb-24 md:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:pb-28">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-3 py-2 text-xs font-medium text-blue-800 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/90 dark:text-sky-300 animate-soft-enter sm:px-4 sm:text-sm">
            <SparkIcon className="h-4 w-4" />
            <span className="truncate">SEO-ready business websites and landing pages for growing brands</span>
          </div>
          <h1 id="home-hero-title" className="mt-7 max-w-xl text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:mt-8 sm:text-5xl lg:text-6xl animate-soft-enter [animation-delay:120ms]">
            SEO-ready business websites built to launch fast and help you grow online
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300 animate-soft-enter [animation-delay:220ms] sm:mt-6 sm:text-lg sm:leading-8">
            WebLaunch creates mobile-responsive landing pages and business websites for startups and small businesses that want stronger search visibility, better credibility, and a polished online presence.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap animate-soft-enter [animation-delay:320ms]">
            <Button to="/contact" showArrow className="w-full sm:w-auto">
              Get Started
            </Button>
            <Button to="/projects" variant="secondary" className="w-full sm:w-auto">
              View Projects
            </Button>
            <Button href={contactLinks.facebook} variant="secondary" target="_blank" rel="noreferrer" className="w-full sm:w-auto">
              Message on Facebook
            </Button>
          </div>

          <div className="mt-10 grid max-w-lg gap-4 sm:grid-cols-3 animate-soft-enter [animation-delay:420ms]">
            <Metric label="Launch speed" value="1 week" />
            <Metric label="SEO setup" value="Ready" />
            <Metric label="Built for" value="Mobile" />
          </div>
        </div>

        <div className="relative animate-soft-enter [animation-delay:240ms]">
          <div className="absolute -left-4 top-8 h-24 w-24 rounded-full bg-blue-300/30 blur-2xl sm:h-32 sm:w-32 dark:bg-blue-500/20 animate-float" />
          <div className="absolute bottom-6 right-0 h-24 w-24 rounded-full bg-sky-300/30 blur-2xl sm:h-32 sm:w-32 dark:bg-sky-500/20 animate-float [animation-delay:1.2s]" />
          <div className="relative overflow-hidden rounded-[30px] border border-white/70 bg-[linear-gradient(180deg,rgba(12,69,200,0.96)_0%,rgba(37,99,235,0.92)_50%,rgba(56,189,248,0.84)_100%)] p-4 shadow-[0_35px_85px_rgba(37,99,235,0.28)] sm:rounded-[32px] sm:p-8 animate-float">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.38),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.16),transparent_36%)]" />
            <div className="absolute -right-8 top-12 h-20 w-20 rounded-full border border-white/20 bg-white/10 blur-[2px]" />
            <div className="absolute left-8 top-16 h-12 w-12 rounded-2xl bg-white/10" />
            <div className="absolute bottom-14 right-14 h-10 w-10 rounded-full bg-sky-200/30" />

            <div className="relative rounded-[26px] border border-white/15 bg-slate-950/18 p-4 backdrop-blur-sm sm:rounded-[28px] sm:p-5">
              <div className="flex items-center justify-between gap-3 sm:gap-4">
                <div>
                  <p className="text-sm font-medium text-blue-100">WebLaunch Studio</p>
                  <p className="mt-1 text-lg font-semibold text-white sm:text-2xl">Launch dashboard</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white shadow-[0_15px_35px_rgba(15,23,42,0.2)] sm:h-14 sm:w-14">
                  <RocketIcon className="h-7 w-7" />
                </div>
              </div>

              <div className="mt-8 grid gap-4">
                <div className="rounded-3xl bg-white/10 p-4">
                  <div className="flex items-center justify-between text-white">
                    <span className="text-sm font-medium text-blue-50">Website launch progress</span>
                    <span className="text-sm font-semibold">96%</span>
                  </div>
                  <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[96%] rounded-full bg-[linear-gradient(90deg,#fff,#9BE7FF)]" />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-white/10 p-4 text-white">
                    <p className="text-xs uppercase tracking-[0.18em] text-blue-100">SEO foundation</p>
                    <p className="mt-3 text-base font-semibold sm:text-lg">Clean structure and keyword-ready pages</p>
                  </div>
                  <div className="rounded-3xl bg-white/10 p-4 text-white">
                    <p className="text-xs uppercase tracking-[0.18em] text-blue-100">Lead capture</p>
                    <p className="mt-3 flex items-center gap-2 text-base font-semibold sm:text-lg">
                      Inquiry-ready
                      <ArrowRightIcon className="h-4 w-4" />
                    </p>
                  </div>
                </div>

                <div className="rounded-[28px] border border-white/15 bg-white/10 p-4">
                  <div className="flex items-center gap-4">
                    <div className="h-11 w-11 rounded-2xl bg-white/15" />
                    <div className="flex-1">
                      <div className="h-2.5 w-28 rounded-full bg-white/20" />
                      <div className="mt-3 h-2.5 w-40 rounded-full bg-white/15" />
                    </div>
                    <div className="h-9 rounded-full bg-white px-4 py-2 text-xs font-semibold text-blue-800">
                      Live soon
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
