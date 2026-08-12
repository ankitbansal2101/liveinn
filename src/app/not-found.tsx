import Link from "next/link";

export default function NotFound() {
  return (
    <main className="bg-cream px-6 py-40 text-center">
      <p className="eyebrow">404</p>
      <h1 className="headline mt-4 text-5xl md:text-7xl">Page not found</h1>
      <p className="mt-4 text-muted">This route doesn&apos;t exist on the Liveinn site.</p>
      <Link href="/" className="mt-8 inline-flex rounded-full bg-ink px-6 py-3 text-sm tracking-[0.16em] text-cream uppercase">
        Back home
      </Link>
    </main>
  );
}
