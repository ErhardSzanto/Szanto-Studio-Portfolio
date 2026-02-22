import Link from "next/link";
import { Project, ProjectStatus } from "@/types/project";

interface ProjectCardProps {
  project: Project;
}

/* Status badge styles */
const statusStyles: Record<ProjectStatus, string> = {
  live: "border-emerald-800 text-emerald-400",
  "in-progress": "border-amber-800 text-amber-400",
  "coming-soon": "border-neutral-700 text-neutral-500",
};

const statusLabels: Record<ProjectStatus, string> = {
  live: "Live",
  "in-progress": "In Progress",
  "coming-soon": "Coming Soon",
};

export default function ProjectCard({ project }: ProjectCardProps) {
  /*
   * If the project has a liveUrl, the card title links externally.
   * Otherwise it links to the internal detail page /projects/[slug].
   */
  const href = project.liveUrl ?? `/projects/${project.slug}`;
  const isExternal = !!project.liveUrl;

  const linkProps = isExternal
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900 transition-colors hover:border-neutral-700 hover:bg-neutral-800/50">
      {/* Card body */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        {/* Title + status */}
        <div className="flex items-start justify-between gap-3">
          <Link
            href={href}
            {...linkProps}
            className="text-base font-medium text-neutral-100 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 rounded-lg sm:text-lg"
          >
            {project.title}
            {isExternal && (
              <span className="ml-1 text-neutral-500" aria-hidden="true">&#8599;</span>
            )}
          </Link>
          <span
            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs ${statusStyles[project.status]}`}
          >
            {statusLabels[project.status]}
          </span>
        </div>

        {/* Summary */}
        <p className="text-sm leading-relaxed text-neutral-400">
          {project.summary}
        </p>

        {/* Tags */}
        <ul className="mt-auto flex flex-wrap gap-2 pt-2" aria-label="Technologies used">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-neutral-700/50 px-2.5 py-0.5 text-xs text-neutral-400"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
