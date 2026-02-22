import type { Metadata } from "next";
import BackButton from "@/components/BackButton";
import SectionTitle from "@/components/SectionTitle";
import { musicCategories } from "@/data/music";

export const metadata: Metadata = {
  title: "Music",
};

export default function MusicPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-12 px-4 py-12 sm:px-6 lg:py-20">
      <BackButton href="/" label="Home" />

      <div className="space-y-4">
        <SectionTitle as="h1">Study / Coding Music</SectionTitle>
        <p className="max-w-xl leading-relaxed text-neutral-400">
          A curated collection of playlists and tracks I listen to while coding,
          studying, or just getting things done. No autoplay — just links to
          Spotify, YouTube, and other platforms.
        </p>
      </div>

      {musicCategories.map((category) => (
        <section key={category.name} aria-labelledby={`cat-${category.name}`}>
          <h2
            id={`cat-${category.name}`}
            className="mb-2 text-xl font-semibold text-neutral-200"
          >
            {category.name}
          </h2>
          <p className="mb-4 text-sm text-neutral-500">
            {category.description}
          </p>

          <ul className="space-y-2">
            {category.items.map((item, idx) => (
              <li key={idx}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900 px-5 py-3.5 text-sm transition-colors hover:border-neutral-700 hover:bg-neutral-800/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500"
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="font-medium text-neutral-200 transition-colors group-hover:text-white">
                      {item.title}
                    </span>
                    <span className="text-xs text-neutral-500">
                      {item.artist}
                    </span>
                  </div>
                  <span className="text-neutral-600 transition-colors group-hover:text-neutral-400" aria-hidden="true">
                    &#8599;
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
