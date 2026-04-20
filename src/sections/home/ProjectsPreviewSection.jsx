import Button from "../../components/Button";
import FadeInSection from "../../components/FadeInSection";
import ProjectCard from "../../components/ProjectCard";
import SectionHeading from "../../components/SectionHeading";
import { projectItems } from "../../content";

export default function ProjectsPreviewSection() {
  return (
    <FadeInSection className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Project Highlights"
          title="A curated showcase of three websites built to make an impact"
          description="Explore three selected projects that reflect the clean, modern, and business-focused websites WebLaunch creates for growing brands."
        />
        <Button to="/projects" variant="secondary" className="self-start lg:self-auto">
          View All Projects
        </Button>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projectItems.map((project) => (
          <ProjectCard key={project.title} {...project} compact />
        ))}
      </div>
    </FadeInSection>
  );
}
