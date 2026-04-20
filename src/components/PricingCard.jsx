import Button from "./Button";
import { CheckIcon } from "./Icons";

export default function PricingCard({ name, price, description, features, highlight }) {
  return (
    <article
      className={`rounded-[30px] border p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-2 dark:text-white sm:p-8 ${
        highlight
          ? "border-blue-200 bg-[linear-gradient(180deg,rgba(248,251,255,1)_0%,rgba(236,245,255,0.96)_100%)] dark:border-sky-700 dark:bg-[linear-gradient(180deg,rgba(12,18,38,0.96)_0%,rgba(15,23,42,0.96)_100%)]"
          : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/85"
      }`}
    >
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-700 dark:text-sky-400">{name}</p>
          <h3 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">{price}</h3>
        </div>
        {highlight && (
          <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
            Popular
          </span>
        )}
      </div>
      <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{description}</p>
      <ul className="mt-8 space-y-4">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700 dark:bg-slate-800 dark:text-sky-400">
              <CheckIcon className="h-4 w-4" />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <Button to="/contact" variant={highlight ? "primary" : "secondary"} className="mt-8 w-full justify-center">
        Message Us
      </Button>
    </article>
  );
}
