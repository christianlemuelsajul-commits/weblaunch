import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { navigationLinks } from "../content";
import BrandLogo from "./BrandLogo";
import Button from "./Button";
import ThemeToggle from "./ThemeToggle";

function navClassName({ isActive }) {
  return `transition ${isActive ? "text-blue-700 dark:text-sky-400" : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"}`;
}

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:gap-3 sm:px-6 sm:py-4 lg:px-8">
        <BrandLogo compact className="min-w-0" />

        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          {navigationLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={navClassName}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <Button to="/contact" showArrow>
            Get Started
          </Button>
        </div>

        <div className="shrink-0 flex items-center gap-2 md:hidden">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white md:hidden"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label="Toggle menu"
        >
          <span className="space-y-1.5">
            <span className="block h-0.5 w-5 rounded-full bg-current" />
            <span className="block h-0.5 w-5 rounded-full bg-current" />
            <span className="block h-0.5 w-5 rounded-full bg-current" />
          </span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white/95 px-4 py-5 shadow-[0_20px_40px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-950/95 md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-4 text-sm font-medium">
            {navigationLinks.map((link) => (
              <NavLink key={link.path} to={link.path} className={navClassName} onClick={() => setMenuOpen(false)}>
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-slate-950 px-5 py-3 font-semibold text-white dark:bg-white dark:text-slate-950"
              onClick={() => setMenuOpen(false)}
            >
              Get Started
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
