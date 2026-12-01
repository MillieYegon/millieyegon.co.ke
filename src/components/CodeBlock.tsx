export function CodeBlock({ file, source }: { file: string; source: string }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-line" data-testid="code-block">
      <figcaption className="border-b border-white/10 bg-[var(--code-bg)] px-4 py-2 font-mono text-xs text-[var(--code-ink)]/70">{file}</figcaption>
      <pre tabIndex={0} aria-label={`Code: ${file}`} className="overflow-x-auto bg-[var(--code-bg)] p-4 text-[13px] leading-relaxed text-[var(--code-ink)]">
        <code className="font-mono">{source}</code>
      </pre>
    </figure>
  );
}
