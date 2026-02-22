import type { Metadata } from "next";
import BackButton from "@/components/BackButton";
import SectionTitle from "@/components/SectionTitle";
import ModuleCard from "@/components/ModuleCard";
import { modules } from "@/data/modules";

export const metadata: Metadata = {
  title: "Studies",
};

export default function StudiesPage() {
  const completed = modules.filter((m) => m.status === "Completed");
  const inProgress = modules.filter((m) => m.status === "In Progress");
  const upcoming = modules.filter((m) => m.status === "Upcoming");

  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6 lg:py-20">
      <BackButton href="/" label="Home" />

      <SectionTitle as="h1">Studies</SectionTitle>

      {inProgress.length > 0 && (
        <section aria-labelledby="in-progress">
          <h2 id="in-progress" className="mb-5 text-lg font-medium text-amber-400">
            In Progress
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {inProgress.map((m) => (
              <ModuleCard key={m.slug} module={m} />
            ))}
          </div>
        </section>
      )}

      {completed.length > 0 && (
        <section aria-labelledby="completed">
          <h2 id="completed" className="mb-5 text-lg font-medium text-emerald-400">
            Completed
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {completed.map((m) => (
              <ModuleCard key={m.slug} module={m} />
            ))}
          </div>
        </section>
      )}

      {upcoming.length > 0 && (
        <section aria-labelledby="upcoming">
          <h2 id="upcoming" className="mb-5 text-lg font-medium text-neutral-500">
            Upcoming
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {upcoming.map((m) => (
              <ModuleCard key={m.slug} module={m} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
