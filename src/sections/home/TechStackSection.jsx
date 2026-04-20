import { createElement } from "react";
import FadeInSection from "../../components/FadeInSection";
import SectionHeading from "../../components/SectionHeading";
import {
  GitHubMark,
  NetlifyMark,
  PostgreSQLMark,
  ReactMark,
  RenderMark,
  SpringBootMark,
  SupabaseMark,
  TailwindMark,
  VercelMark,
  ViteMark,
  WorkbenchMark,
} from "../../components/BrandMarks";

const stackItems = [
  { name: "React JS", category: "Frontend", iconComponent: ReactMark },
  { name: "Tailwind CSS", category: "UI Styling", iconComponent: TailwindMark },
  { name: "Vite", category: "Build Tool", iconComponent: ViteMark },
  { name: "Spring Boot", category: "Backend", iconComponent: SpringBootMark },
  { name: "Supabase", category: "Backend Platform", iconComponent: SupabaseMark },
  { name: "Render", category: "Hosting", iconComponent: RenderMark },
  { name: "Netlify", category: "Deployment", iconComponent: NetlifyMark },
  { name: "Vercel", category: "Deployment", iconComponent: VercelMark },
  { name: "GitHub", category: "Version Control", iconComponent: GitHubMark },
  { name: "Workbench", category: "Workflow Tool", iconComponent: WorkbenchMark },
  { name: "PostgreSQL", category: "Database", iconComponent: PostgreSQLMark },
];

function StackCard({ name, category, iconComponent }) {
  return (
    <article className="group rounded-[24px] border border-slate-200 bg-white/90 p-5 shadow-[0_18px_48px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-[0_24px_60px_rgba(37,99,235,0.12)] dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-sky-500">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-slate-900 ring-1 ring-slate-100 transition duration-300 group-hover:bg-blue-50 group-hover:ring-blue-100 dark:bg-slate-800 dark:text-white dark:ring-slate-700 dark:group-hover:bg-slate-800">
          {createElement(iconComponent, { className: "h-8 w-8" })}
        </div>
        <div>
          <h3 className="text-base font-semibold text-slate-950 dark:text-white">{name}</h3>
          <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">{category}</p>
        </div>
      </div>
    </article>
  );
}

export default function TechStackSection() {
  return (
    <FadeInSection className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="rounded-[32px] border border-slate-200 bg-[linear-gradient(180deg,rgba(248,251,255,0.98)_0%,rgba(255,255,255,1)_100%)] p-8 shadow-[0_24px_80px_rgba(15,23,42,0.06)] dark:border-slate-800 dark:bg-[linear-gradient(180deg,rgba(12,18,38,0.98)_0%,rgba(15,23,42,0.98)_100%)] dark:shadow-[0_24px_80px_rgba(2,6,23,0.36)] sm:p-10">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Built with the tools behind modern launch-ready websites"
          description="WebLaunch can work across modern frontend, backend, deployment, database, and workflow tools depending on what your project needs."
          align="center"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stackItems.map((item) => (
            <StackCard key={item.name} {...item} />
          ))}
        </div>
      </div>
    </FadeInSection>
  );
}
