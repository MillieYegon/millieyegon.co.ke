import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-sm text-accent" data-test="not-found-message">404 · expected page, received nothing</p>
      <h1 className="mt-4 text-3xl font-semibold">This test case has no matching page.</h1>
      <Link href="/" className="mt-8 inline-block underline">Back to home</Link>
    </div>
  );
}
