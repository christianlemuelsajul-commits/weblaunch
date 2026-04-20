import { Link } from "react-router-dom";
import { ArrowRightIcon } from "./Icons";

const variants = {
  primary:
    "bg-[linear-gradient(135deg,#0C45C8_0%,#2563EB_55%,#38BDF8_100%)] text-white shadow-[0_18px_40px_rgba(37,99,235,0.28)] hover:-translate-y-0.5 hover:shadow-[0_24px_55px_rgba(37,99,235,0.34)]",
  secondary:
    "border border-blue-200 bg-white/80 text-slate-900 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-sky-500 dark:hover:bg-slate-900",
  dark: "bg-slate-950 text-white hover:-translate-y-0.5 hover:bg-slate-900 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100",
};

export default function Button({
  children,
  to,
  href,
  variant = "primary",
  className = "",
  showArrow = false,
  ...props
}) {
  const sharedClassName = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-300 ${variants[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {showArrow && <ArrowRightIcon className="h-4 w-4" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={sharedClassName} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={sharedClassName} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button className={sharedClassName} {...props}>
      {content}
    </button>
  );
}
