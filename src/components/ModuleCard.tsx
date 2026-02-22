import Link from "next/link";
import { Module } from "@/types/module";

interface ModuleCardProps {
  module: Module;
}

const statusStyles: Record<Module["status"], string> = {
  Completed: "border-emerald-800 text-emerald-400",
  "In Progress": "border-amber-800 text-amber-400",
  Upcoming: "border-neutral-700 text-neutral-500",
};

export default function ModuleCard({ module }: ModuleCardProps) {
  return (
    <article className="group flex flex-col rounded-xl border border-neutral-800 bg-neutral-900 p-5 transition-colors hover:border-neutral-700 hover:bg-neutral-800/50">
      {/* Header: title + status */}
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-medium text-neutral-100 transition-colors group-hover:text-white">
          {module.title}
        </h3>
        <span
          className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs ${statusStyles[module.status]}`}
        >
          {module.status}
        </span>
      </div>

      {/* Summary (2-3 lines) */}
      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-neutral-300">
        {module.summary}
      </p>

      {/* Key topic tags */}
      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Key topics">
        {module.keyTopics.slice(0, 4).map((topic) => (
          <li
            key={topic}
            className="rounded-full border border-neutral-700/50 px-2.5 py-0.5 text-xs text-neutral-400"
          >
            {topic}
          </li>
        ))}
      </ul>

      {/* Read Notes CTA */}
      <Link
        href={`/studies/${module.slug}`}
        className="mt-4 inline-flex items-center gap-1 self-start rounded-lg px-2 py-1 text-sm font-medium text-neutral-400 transition-colors hover:bg-neutral-800/50 hover:text-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500"
      >
        Read Notes
        <span aria-hidden="true">&rarr;</span>
      </Link>
    </article>
  );
}
