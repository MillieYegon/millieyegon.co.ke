import { profile } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:justify-between sm:px-6">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>
          Built with Next.js · Tested with{" "}
          <a className="underline hover:text-ink" href={`${profile.github}/millieyegon.co.ke`}>Playwright</a>
        </p>
      </div>
    </footer>
  );
}
