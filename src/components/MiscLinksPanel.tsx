import Link from "next/link";

const quickLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/studies", label: "Studies" },
  { href: "/music", label: "Music" },
  { href: "/about", label: "About Me" },
];

export default function MiscLinksPanel() {
  return (
    <nav aria-label="Quick links" className="space-y-3">
      <h2 className="text-lg font-medium text-neutral-300">Explore</h2>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {quickLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="flex items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm text-neutral-300 transition-colors hover:border-neutral-700 hover:bg-neutral-800/50 hover:text-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
