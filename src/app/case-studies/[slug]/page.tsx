import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CodeBlock } from "@/components/CodeBlock";
import { caseStudies, getCaseStudy } from "@/content/case-studies";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  return study ? { title: study.title, description: study.summary } : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const idx = caseStudies.indexOf(study);
  const next = caseStudies[(idx + 1) % caseStudies.length];

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <Link href="/#case-studies" className="text-sm text-muted hover:text-ink">← All case studies</Link>
      <p className="mt-8 font-mono text-xs uppercase tracking-widest text-accent">Case study 0{idx + 1}</p>
      <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{study.title}</h1>
      <p className="mt-4 text-lg text-muted">{study.summary}</p>
      <p className="mt-4 font-mono text-xs text-muted">{study.stack.join(" · ")}</p>

      <dl className={`mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line ${study.results.length === 4 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`} data-testid="results">
        {study.results.map((r) => (
          <div key={r.label} className="bg-surface p-5">
            <dd className="text-2xl font-semibold text-accent">{r.value}</dd>
            <dt className="mt-1 text-sm text-muted">{r.label}</dt>
          </div>
        ))}
      </dl>

      <h2 className="mt-14 text-xl font-semibold">The problem</h2>
      <div className="mt-3 space-y-4 text-muted">{study.problem.map((p) => <p key={p}>{p}</p>)}</div>

      <h2 className="mt-14 text-xl font-semibold">What I did</h2>
      <ol className="mt-6 space-y-10">
        {study.approach.map((a, i) => (
          <li key={a.heading}>
            <h3 className="font-semibold"><span className="mr-2 font-mono text-accent">{i + 1}.</span>{a.heading}</h3>
            <p className="mt-2 text-muted">{a.body}</p>
            {a.code && <div className="mt-4"><CodeBlock file={a.code.file} source={a.code.source} /></div>}
          </li>
        ))}
      </ol>

      <h2 className="mt-14 text-xl font-semibold">Outcome</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">{study.outcome.map((o) => <li key={o}>{o}</li>)}</ul>

      <h2 className="mt-14 text-xl font-semibold">Lessons learned</h2>
      <ul className="mt-3 space-y-3">
        {study.lessons.map((l) => (
          <li key={l} className="rounded-xl border-l-4 border-accent bg-surface px-4 py-3 text-ink">{l}</li>
        ))}
      </ul>

      <p className="mt-10 text-sm text-muted">
        Code samples are original demonstrations written for this site. They show the pattern, not any employer’s implementation.
      </p>

      <Link href={`/case-studies/${next.slug}`} className="mt-12 block rounded-2xl border border-line bg-surface p-6 hover:border-accent">
        <span className="text-sm text-muted">Next case study</span>
        <span className="mt-1 block font-semibold">{next.title} →</span>
      </Link>
    </article>
  );
}
