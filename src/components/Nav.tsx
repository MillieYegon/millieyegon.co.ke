import Link from "next/link";
import { profile } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  ["About", "/#about"],
  ["Case studies", "/#case-studies"],
  ["Career", "/#career"],
  ["Projects", "/#projects"],
  ["Expertise", "/#expertise"],
  ["Contact", "/#contact"],
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="min-w-0 truncate font-semibold tracking-tight" aria-label={`${profile.name}, home`}>
          <span className="sm:hidden">Millicent Chepkirui</span>
          <span className="hidden sm:inline">{profile.shortName}</span>
        </Link>
        <ul className="hidden gap-6 text-sm text-muted md:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <Link href={href} className="hover:text-ink">{label}</Link>
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <a href={profile.cvPath} download="Millicent-Chepkirui-CV.pdf" className="whitespace-nowrap rounded-full bg-ink px-4 py-1.5 text-sm font-medium text-bg hover:opacity-90" data-test="nav-cv">
            Download CV
          </a>
        </div>
      </nav>
    </header>
  );
}
