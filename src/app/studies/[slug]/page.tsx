import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BackButton from "@/components/BackButton";
import SectionTitle from "@/components/SectionTitle";
import { modules } from "@/data/modules";
import { ModuleStatus } from "@/types/module";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return modules.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const mod = modules.find((m) => m.slug === slug);
  if (!mod) return {};
  return { title: mod.title };
}

const statusBadge: Record<ModuleStatus, string> = {
  Completed: "border-emerald-800 text-emerald-400",
  "In Progress": "border-amber-800 text-amber-400",
  Upcoming: "border-neutral-700 text-neutral-500",
};

export default async function StudyDetailPage({ params }: Props) {
  const { slug } = await params;
  const mod = modules.find((m) => m.slug === slug);

  if (!mod) notFound();

  return (
    <div className="mx-auto max-w-3xl space-y-12 px-4 py-12 sm:px-6 lg:py-20">
      <BackButton href="/studies" label="All Studies" />

      {/* ---- Header ---- */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <SectionTitle as="h1">{mod.title}</SectionTitle>
          <span
            className={`shrink-0 rounded-full border px-3 py-1 text-xs ${statusBadge[mod.status]}`}
          >
            {mod.status}
          </span>
        </div>
        <p className="leading-relaxed text-neutral-300">{mod.summary}</p>
      </header>

      {/* ---- What I Learned ---- */}
      {mod.whatILearned && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-neutral-200">What I Learned</h2>
          <p className="leading-relaxed text-neutral-300">{mod.whatILearned}</p>
        </section>
      )}

      {/* ---- Key Concepts ---- */}
      {mod.keyConcepts.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-neutral-200">Key Concepts</h2>
          <ul className="list-inside list-disc space-y-2 text-neutral-300">
            {mod.keyConcepts.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </section>
      )}

      {/* ---- Key Topics (tags) ---- */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-neutral-200">Key Topics</h2>
        <ul className="flex flex-wrap gap-2">
          {mod.keyTopics.map((topic) => (
            <li
              key={topic}
              className="rounded-full border border-neutral-700/50 px-3 py-1 text-sm text-neutral-400"
            >
              {topic}
            </li>
          ))}
        </ul>
      </section>

      {/* ---- Practical Takeaways ---- */}
      {mod.practicalTakeaways.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-neutral-200">Practical Takeaways</h2>
          <ul className="list-inside list-disc space-y-2 text-neutral-300">
            {mod.practicalTakeaways.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </section>
      )}

      {/* ---- Tools & Technologies ---- */}
      {mod.toolsAndTechnologies.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-neutral-200">
            Tools &amp; Technologies
          </h2>
          <ul className="flex flex-wrap gap-2">
            {mod.toolsAndTechnologies.map((tool) => (
              <li
                key={tool}
                className="rounded-full border border-neutral-700/50 bg-neutral-800/50 px-3 py-1.5 text-sm text-neutral-300"
              >
                {tool}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ---- References / Resources ---- */}
      {mod.referencesAndResources.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-neutral-200">References &amp; Resources</h2>
          <ul className="list-inside list-disc space-y-2 text-neutral-300">
            {mod.referencesAndResources.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </section>
      )}

      {/* ---- Notes ---- */}
      {mod.notes && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-neutral-200">Notes</h2>
          <p className="leading-relaxed text-neutral-300">{mod.notes}</p>
        </section>
      )}
    </div>
  );
}
