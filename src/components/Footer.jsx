import { Link } from "react-router-dom";
import { contactLinks, navigationLinks, services } from "../content";
import BrandLogo from "./BrandLogo";
import Button from "./Button";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300 dark:border-slate-800 dark:bg-black">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr] lg:px-8">
        <div>
          <BrandLogo />
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
            Premium launch-ready websites for startups and small businesses that want to look credible online fast.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">Quick Links</h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-400">
            {navigationLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">Services</h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-400">
            {services.map((service) => (
              <li key={service.title}>{service.title}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">Contact</h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-400">
            <li>
              <a href={contactLinks.emailHref} className="transition hover:text-white">
                {contactLinks.email}
              </a>
            </li>
            <li>
              <a href={contactLinks.facebook} target="_blank" rel="noreferrer" className="transition hover:text-white">
                Facebook Messenger
              </a>
            </li>
            <li>Philippines</li>
          </ul>
          <div className="mt-5">
            <Button href={contactLinks.facebook} variant="secondary" target="_blank" rel="noreferrer" className="w-full justify-center sm:w-auto">
              Message on Facebook
            </Button>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-slate-500 sm:px-6 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>(c) 2026 WebLaunch. All rights reserved.</p>
          <p>Build. Launch. Grow.</p>
        </div>
      </div>
    </footer>
  );
}
