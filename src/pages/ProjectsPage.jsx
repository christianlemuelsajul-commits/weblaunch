import Button from "../components/Button";
import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";
import Seo from "../components/Seo";
import { projectItems } from "../content";
import { getPageSeo } from "../seo/siteConfig";

export default function ProjectsPage() {
  const seo = getPageSeo("/projects");

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <Seo {...seo} />
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Projects"
          title="Featured WebLaunch projects that reflect our style and standard"
          description="A refined selection of websites that showcase the modern, professional, and business-focused results WebLaunch is built to deliver across different industries."
        />
        <Button to="/contact" variant="secondary" className="w-full sm:w-auto">
          Start a Similar Project
        </Button>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {projectItems.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </div>
  );
}
