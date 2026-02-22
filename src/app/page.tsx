import HeroSummary from "@/components/HeroSummary";
import ProjectCard from "@/components/ProjectCard";
import SectionTitle from "@/components/SectionTitle";
import { projects } from "@/data/projects";

export default function HomePage() {
  /* Show all 5 project slots on the homepage */
  const displayed = projects.slice(0, 5);

  return (
    <div className="mx-auto max-w-5xl space-y-20 px-4 py-12 sm:px-6 lg:py-20">
      {/* ---- Hero ---- */}
      <HeroSummary />

      {/* ---- Projects ---- */}
      <section aria-labelledby="projects-heading">
        <SectionTitle as="h2" className="mb-8">
          Projects
        </SectionTitle>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {displayed.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
