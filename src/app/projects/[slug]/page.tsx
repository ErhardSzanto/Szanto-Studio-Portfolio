import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BackButton from "@/components/BackButton";
import SectionTitle from "@/components/SectionTitle";
import { projects } from "@/data/projects";
import { ProjectStatus } from "@/types/project";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.title };
}

const statusBadge: Record<ProjectStatus, string> = {
  live: "border-emerald-800 text-emerald-400",
  "in-progress": "border-amber-800 text-amber-400",
  "coming-soon": "border-neutral-700 text-neutral-500",
};

const statusLabel: Record<ProjectStatus, string> = {
  live: "Live",
  "in-progress": "In Progress",
  "coming-soon": "Coming Soon",
};

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <div className="mx-auto max-w-3xl space-y-12 px-4 py-12 sm:px-6 lg:py-20">
      <BackButton href="/projects" label="All Projects" />

      {/* ---- Header ---- */}
      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-3">
          <SectionTitle as="h1">{project.title}</SectionTitle>
          <span
            className={`shrink-0 rounded-full border px-3 py-1 text-xs ${statusBadge[project.status]}`}
          >
            {statusLabel[project.status]}
          </span>
        </div>

        <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-neutral-700/50 px-3 py-1 text-xs text-neutral-400"
            >
              {tag}
            </li>
          ))}
        </ul>

        {/* External links */}
        <div className="flex flex-wrap gap-4 text-sm">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg text-neutral-300 underline decoration-neutral-600 underline-offset-4 transition-colors hover:text-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500"
            >
              Live Site <span aria-hidden="true">&#8599;</span>
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg text-neutral-300 underline decoration-neutral-600 underline-offset-4 transition-colors hover:text-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500"
            >
              Source Code <span aria-hidden="true">&#8599;</span>
            </a>
          )}
        </div>
      </header>

      {/* ---- Hero image ---- */}
      {project.image && (
        <div className="overflow-hidden rounded-xl border border-neutral-800">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            className="w-full"
          />
        </div>
      )}

      {/* ---- Overview ---- */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-neutral-200">Overview</h2>
        <p className="leading-relaxed text-neutral-300">
          {project.description}
        </p>
      </section>

      {/* ---- Features ---- */}
      {project.features.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-neutral-200">Features</h2>
          <ul className="list-inside list-disc space-y-2 text-neutral-300">
            {project.features.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </section>
      )}

      {/* ---- Screenshots gallery ---- */}
      {project.screenshots.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-neutral-200">Screenshots</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {project.screenshots.map((src, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-xl border border-neutral-800"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`${project.title} screenshot ${i + 1}`}
                  className="w-full"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ---- Next Steps ---- */}
      {project.nextSteps.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-neutral-200">Next Steps</h2>
          <ul className="list-inside list-disc space-y-2 text-neutral-300">
            {project.nextSteps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
