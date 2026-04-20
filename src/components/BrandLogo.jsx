import { Link } from "react-router-dom";
import brandLogo from "../assets/images/WebLaunch-optimized.png";

export default function BrandLogo({ className = "", compact = false }) {
  return (
    <Link to="/" aria-label="WebLaunch home" className={`inline-flex min-w-0 items-center ${className}`}>
      <span
        className={`group relative inline-flex overflow-hidden rounded-[1.35rem] border border-slate-200/80 bg-white/88 px-3 py-2 shadow-[0_14px_35px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md transition duration-300 dark:border-white/10 dark:bg-white/[0.07] dark:shadow-[0_18px_42px_rgba(2,6,23,0.42),inset_0_1px_0_rgba(255,255,255,0.08)] ${
          compact ? "px-2 py-1.5 sm:px-3 sm:py-2" : "px-3 py-2 sm:px-4 sm:py-3"
        }`}
      >
        <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.72)_0%,rgba(239,246,255,0.55)_38%,rgba(219,234,254,0.22)_100%)] dark:bg-[linear-gradient(135deg,rgba(255,255,255,0.1)_0%,rgba(56,189,248,0.08)_45%,rgba(15,23,42,0)_100%)]" />
        <span className="pointer-events-none absolute inset-x-4 top-0 h-px bg-white/80 dark:bg-white/20" />
        <img
          src={brandLogo}
          alt="WebLaunch logo"
          loading="eager"
          className={`relative z-10 w-auto min-w-0 object-contain brightness-[0.99] contrast-[1.04] transition duration-300 group-hover:scale-[1.01] dark:brightness-110 dark:contrast-125 ${
            compact
              ? "h-[1.625rem] max-w-[7.9rem] drop-shadow-[0_8px_18px_rgba(37,99,235,0.14)] dark:drop-shadow-[0_10px_24px_rgba(56,189,248,0.24)] sm:h-8 sm:max-w-[9.75rem]"
              : "h-9 max-w-[10.5rem] drop-shadow-[0_10px_22px_rgba(37,99,235,0.14)] dark:drop-shadow-[0_12px_28px_rgba(56,189,248,0.26)] sm:h-11 sm:max-w-[12.25rem]"
          }`}
        />
      </span>
    </Link>
  );
}
