import type { Metadata } from "next";
import BackButton from "@/components/BackButton";
import SectionTitle from "@/components/SectionTitle";
import { siteConfig, aboutContent } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-12 px-4 py-12 sm:px-6 lg:py-20">
      <BackButton href="/" label="Home" />

      <SectionTitle as="h1">About Me</SectionTitle>

      {/* Intro */}
      <div className="space-y-4 text-lg leading-relaxed text-neutral-300">
        {aboutContent.intro.split("\n\n").map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      {/* My Story blocks */}
      <section aria-labelledby="my-story" className="space-y-10">
        <h2 id="my-story" className="text-xl font-semibold text-neutral-200">
          My Story
        </h2>
        {aboutContent.storyBlocks.map((block) => (
          <div key={block.heading} className="space-y-2">
            <h3 className="text-lg font-medium text-neutral-100">
              {block.heading}
            </h3>
            <div className="space-y-4 leading-relaxed text-neutral-300">
              {block.body.split("\n\n").map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Profiles */}
      <section aria-labelledby="profiles" className="space-y-6">
        <h2 id="profiles" className="text-xl font-semibold text-neutral-200">
          Profiles
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {aboutContent.profiles.map((profile) => {
            const isDownload = profile.url.endsWith(".pdf");
            return (
              <li key={profile.label}>
                <a
                  href={profile.url}
                  {...(isDownload
                    ? { download: true }
                    : { target: "_blank", rel: "noopener noreferrer" })}
                  className="group flex flex-col gap-1 rounded-xl border border-neutral-800 bg-neutral-900 p-4 transition-colors hover:border-neutral-700 hover:bg-neutral-800/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500"
                >
                  <span className="text-sm font-medium text-neutral-100 transition-colors group-hover:text-white">
                    {profile.label}{" "}
                    <span className="text-neutral-600" aria-hidden="true">
                      {isDownload ? "\u2193" : "\u2197"}
                    </span>
                  </span>
                  <span className="text-xs text-neutral-400">
                    {profile.description}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
