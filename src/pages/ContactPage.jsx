import Button from "../components/Button";
import Seo from "../components/Seo";
import SectionHeading from "../components/SectionHeading";
import { contactLinks } from "../content";
import { getPageSeo } from "../seo/siteConfig";

function ContactInfoCard({ title, value, description, href }) {
  const Wrapper = href ? "a" : "div";

  return (
    <Wrapper
      {...(href
        ? { href, target: "_blank", rel: "noreferrer" }
        : {})}
      className="block rounded-[26px] border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:border-blue-200 dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-[0_18px_45px_rgba(2,6,23,0.34)] dark:hover:border-sky-600"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700 dark:text-sky-400">{title}</p>
      <p className="mt-3 text-lg font-semibold text-slate-950 dark:text-white">{value}</p>
      <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{description}</p>
    </Wrapper>
  );
}

function Input({ label, type = "text", placeholder }) {
  return (
    <label className="block">
      <span className="mb-3 block text-sm font-medium text-slate-700 dark:text-slate-200">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-sky-500 dark:focus:bg-slate-900 dark:focus:ring-sky-500/20"
      />
    </label>
  );
}

export default function ContactPage() {
  const seo = getPageSeo("/contact");

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <Seo {...seo} />
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Tell us about your business and we'll help shape the right website"
            description="Share your goals, the pages you need, and the kind of online presence you want to build. We'll take it from there."
          />

          <div className="mt-10 space-y-4">
            <ContactInfoCard
              title="Messenger"
              value="Facebook Messenger"
              description="Prefer chat? Reach out through Facebook for quick inquiries and package questions while the inquiry form is still offline."
              href={contactLinks.facebook}
            />
            <ContactInfoCard
              title="Email"
              value={contactLinks.email}
              description="Use email for project details, timelines, and business inquiries."
              href={contactLinks.emailHref}
            />
            <ContactInfoCard
              title="Location"
              value="Philippines"
              description="Serving local businesses, startups, and entrepreneurs who want a faster online launch."
            />
          </div>
        </div>

        <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_26px_70px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-900/85 dark:shadow-[0_26px_70px_rgba(2,6,23,0.34)] sm:p-8">
          <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-4 text-sm leading-7 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
            Inquiry form notice: this form is not connected yet, so submissions will not send for now. Please use Facebook Messenger or email until the inquiry system is live.
          </div>
          <form className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Input label="Name" placeholder="Your full name" />
              <Input label="Email" type="email" placeholder="you@example.com" />
            </div>
            <Input label="Business Name" placeholder="Your business or brand" />
            <label className="block">
              <span className="mb-3 block text-sm font-medium text-slate-700 dark:text-slate-200">Message</span>
              <textarea
                rows="6"
                placeholder="Tell us what you want to build."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-sky-500 dark:focus:bg-slate-900 dark:focus:ring-sky-500/20"
              />
            </label>
            <Button type="button" className="w-full cursor-not-allowed justify-center opacity-60">
              Inquiry Form Coming Soon
            </Button>
          </form>
        </div>
      </div>

      <section className="mt-16 overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,#0C45C8_0%,#2563EB_55%,#38BDF8_100%)] p-6 text-white shadow-[0_35px_90px_rgba(37,99,235,0.28)] sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-100">Let's build</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Let's Launch Your Online Success</h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-blue-50">
          Whether you need a simple launch page or a more custom business website, WebLaunch is ready to help you go live with confidence.
        </p>
        <div className="mt-8">
          <Button href={contactLinks.facebook} variant="dark" target="_blank" rel="noreferrer" className="w-full sm:w-auto">
            Message WebLaunch on Facebook
          </Button>
        </div>
      </section>
    </div>
  );
}
