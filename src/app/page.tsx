import Link from "next/link";
import { Section } from "@/components/Section";
import { caseStudies } from "@/content/case-studies";
import { expertise, headlineStats, independentProjects, journey, profile, projects, recommendations } from "@/content/site";

export default function Home() {
  const quotes = recommendations.filter((r) => r.quote.trim());

  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-16 sm:px-6 sm:pt-24">
        <p className="font-mono text-sm text-accent">{profile.tagline}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-3 text-xl font-medium sm:text-2xl" data-test="hero-title">{profile.title}.</p>
        <p className="mt-1 text-xl text-muted sm:text-2xl" data-test="hero-positioning">{profile.positioning}.</p>
        <p className="mt-6 max-w-2xl text-lg text-muted">{profile.summary}</p>
        <p className="mt-3 font-mono text-sm text-muted" data-test="hero-location">{profile.location}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/#case-studies" className="rounded-full bg-accent px-5 py-2.5 font-medium text-white dark:text-bg">
            Read the case studies
          </Link>
          <a href={profile.github} className="rounded-full border border-line px-5 py-2.5 font-medium hover:border-ink">
            GitHub
          </a>
        </div>
        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4" data-test="stats">
          {headlineStats.map((s) => (
            <div key={s.label} className="bg-surface p-5">
              <dt className="text-sm text-muted">{s.label}</dt>
              <dd className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                {s.value}
                {s.unit && <span className="ml-1 text-base font-normal text-muted">{s.unit}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <Section id="about" eyebrow="About me" title="From hardware labs to quality engineering">
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4 text-muted">
            <p>
              I started out testing circuit boards, and I’ve never lost the habit of wanting to understand how things work, why they
              break and how they could be better.
            </p>
            <p>
              One of the things I enjoy most about quality engineering is finding problems that teams have quietly learned to live
              with and solving them rather than repeatedly dealing with their consequences.
            </p>
            <p>
              I’m interested in how AI is changing engineering: using it to take on work that used to eat a team’s time, being honest
              about whether it actually helped, and figuring out how to test AI-powered products themselves.
            </p>
            <p>
              One of my personal projects is developing farm management software for my family’s dairy farm in Kenya, helping
              digitise milk production records, herd health and breeding management. It’s a chance to take a product from idea to
              everyday use, for users who will tell me exactly what they think.
            </p>
          </div>
          <ol className="relative space-y-8 border-l border-line pl-6" data-test="journey">
            {journey.map((j) => (
              <li key={j.role + j.period} className="relative">
                <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" aria-hidden />
                <p className="font-mono text-xs text-muted">{j.period}</p>
                <h3 className="mt-1 font-semibold">
                  {j.role} · <span className="text-muted">{j.org}</span>
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-muted">
                  {j.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="expertise" eyebrow="Skills" title="Technical expertise">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((e) => (
            <div key={e.area} className="rounded-2xl border border-line bg-surface p-5">
              <h3 className="font-semibold">{e.area}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {e.items.map((i) => (
                  <li key={i} className="rounded-full bg-accent-soft px-2.5 py-1 text-xs text-ink">{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="case-studies" eyebrow="Case studies" title="Selected case studies">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((c, i) => (
            <Link
              key={c.slug}
              href={`/case-studies/${c.slug}`}
              className="group flex flex-col rounded-2xl border border-line bg-surface p-6 transition hover:border-accent"
              data-test="case-study-card"
            >
              <span className="font-mono text-xs text-muted">0{i + 1}</span>
              <h3 className="mt-3 text-lg font-semibold leading-snug">{c.title}</h3>
              <p className="mt-3 flex-1 text-sm text-muted">{c.summary}</p>
              <p className="mt-5 text-2xl font-semibold text-accent">{c.results[0].value}</p>
              <p className="text-xs text-muted">{c.results[0].label}</p>
              <span className="mt-5 text-sm font-medium group-hover:underline">Read case study →</span>
            </Link>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">
          All code shown is original demonstration code written for this site. No employer code or confidential information is published.
        </p>
      </Section>

      <Section id="projects" eyebrow="Projects" title="Independent Projects & Open Source">
        <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-muted">Independent projects</h3>
        <div className="mb-12 grid gap-4 md:grid-cols-2">
          {independentProjects.map((p) => (
            <article key={p.name} className="flex flex-col rounded-2xl border border-line bg-surface p-6" data-test="independent-project">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h4 className="text-lg font-semibold">{p.name}</h4>
                  <p className="text-sm text-muted">{p.subtitle}</p>
                </div>
                <span className="rounded-full border border-accent px-2.5 py-0.5 text-xs font-medium text-accent" data-test="project-status">
                  {p.status}
                </span>
              </div>
              <p className="mt-4 text-sm text-muted">{p.summary}</p>
              {p.built.length > 0 && (
                <>
                  <p className="mt-5 text-sm font-semibold">Built so far</p>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-muted" data-test="project-built">
                    {p.built.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                </>
              )}
              <p className="mt-5 text-sm font-semibold">{p.built.length > 0 ? "Where it’s going" : "The vision"}</p>
              <p className="mt-2 text-sm text-muted" data-test="project-vision">{p.vision}</p>
              <p className="mt-5 font-mono text-xs text-muted">{p.focus.join(" · ")}</p>
            </article>
          ))}
        </div>
        <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-muted">Open source</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <a key={p.name} href={p.href} className="rounded-2xl border border-line bg-surface p-5 transition hover:border-accent" data-test="project-card">
              <h3 className="font-semibold">{p.name} ↗</h3>
              <p className="mt-2 text-sm text-muted">{p.blurb}</p>
              <p className="mt-4 font-mono text-xs text-muted">{p.tags.join(" · ")}</p>
            </a>
          ))}
        </div>
      </Section>

      {quotes.length > 0 && (
        <Section id="recommendations" eyebrow="Recommendations" title="What colleagues say">
          <div className="grid items-start gap-4 md:grid-cols-2">
            {quotes.map((q) => (
              <figure key={q.name} className="rounded-2xl border border-line bg-surface p-6" data-test="recommendation">
                <blockquote className="space-y-3 text-ink">
                  {q.quote.split("\n\n").map((para, i, all) => (
                    <p key={i}>
                      {i === 0 && "“"}
                      {para}
                      {i === all.length - 1 && "”"}
                    </p>
                  ))}
                </blockquote>
                <figcaption className="mt-4 text-sm text-muted">
                  <span className="font-medium text-ink">{q.name}</span>
                  {q.role && ` · ${q.role}`}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">
            Both recommendations are on my <a className="underline" href={profile.linkedin}>LinkedIn profile</a>.
          </p>
        </Section>
      )}

      <Section id="contact" eyebrow="Contact" title="Let’s connect">
        <p className="max-w-2xl text-muted">
          I’m open to Senior QA, QA Automation and Quality Engineering roles, remote or in Nairobi.
        </p>
        <ul className="mt-6 flex flex-wrap gap-3" data-test="contact-links">
          <li><a href={`mailto:${profile.email}`} className="inline-block rounded-full bg-ink px-5 py-2.5 font-medium text-bg">Email me</a></li>
          <li><a href={profile.linkedin} className="inline-block rounded-full border border-line px-5 py-2.5 font-medium hover:border-ink">LinkedIn</a></li>
          <li><a href={profile.github} className="inline-block rounded-full border border-line px-5 py-2.5 font-medium hover:border-ink">GitHub</a></li>
          <li><a href={profile.cvPath} download="Millicent-Chepkirui-CV.pdf" className="inline-block rounded-full border border-line px-5 py-2.5 font-medium hover:border-ink">Download CV</a></li>
        </ul>
      </Section>
    </>
  );
}
