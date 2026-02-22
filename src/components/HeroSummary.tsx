import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";

/**
 * The three menu-style rows shown in the hero panel.
 * Each links to an internal route (same tab).
 */
const menuRows = [
  { href: "/about", label: "My Story" },
  { href: "/studies", label: "Study Notes" },
  { href: "/music", label: "Study / Coding music" },
];

export default function HeroSummary() {
  return (
    <section
      aria-label="Introduction"
      className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16"
    >
      {/* ---- Left: visual panel (placeholder image block) ---- */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900 lg:aspect-square">
        <Image
          src="/images/SzS.png"
          alt={siteConfig.name}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* ---- Right: summary + quick-link rows ---- */}
      <div className="flex flex-col gap-8">
        {/* Text block */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tight text-neutral-100 sm:text-4xl">
            {siteConfig.name}
          </h1>
          <p className="text-lg leading-relaxed text-neutral-400">
            {siteConfig.tagline}
          </p>
          <p className="leading-relaxed text-neutral-300">
            {siteConfig.shortBio}
          </p>
        </div>

        {/* Menu rows */}
        <nav aria-label="Quick links" className="flex flex-col gap-2">
          {menuRows.map((row) => (
            <Link
              key={row.href}
              href={row.href}
              className="group flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900 px-5 py-4 text-sm transition-colors hover:border-neutral-700 hover:bg-neutral-800/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500"
            >
              <span className="text-neutral-200 transition-colors group-hover:text-white">
                {row.label}
              </span>
              <span className="text-neutral-500 transition-colors group-hover:text-neutral-300">
                Open&nbsp;&#8599;
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
