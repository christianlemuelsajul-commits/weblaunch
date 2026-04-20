import Button from "./Button";

export default function ProjectCard({ title, description, category, url, compact = false }) {
  return (
    <article className="group relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_30px_70px_rgba(15,23,42,0.12)] dark:border-slate-800 dark:bg-slate-900/85 dark:shadow-[0_20px_60px_rgba(2,6,23,0.34)] sm:p-7">
      <div className="absolute inset-x-6 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(56,189,248,0.95),transparent)] opacity-0 transition duration-300 group-hover:opacity-100" />
      <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 dark:bg-slate-800 dark:text-sky-400">
        {category}
      </span>
      <h3 className="mt-5 text-xl font-semibold text-slate-950 dark:text-white">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{description}</p>
      <div className="mt-6">
        <Button
          href={url}
          variant="secondary"
          showArrow
          target="_blank"
          rel="noreferrer"
          className={compact ? "" : "bg-slate-50 dark:bg-slate-900"}
        >
          Visit site
        </Button>
      </div>
    </article>
  );
}
