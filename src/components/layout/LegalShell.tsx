export function LegalShell({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <main className="bg-cream pt-28 pb-20">
      <article className="section-pad container-wide max-w-3xl">
        <h1 className="headline text-5xl md:text-6xl">{title}</h1>
        <p className="mt-3 text-sm text-muted">Last updated: {updated}</p>
        <div className="legal-body mt-10 space-y-4 text-stone leading-7 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:text-ink [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
          {children}
        </div>
      </article>
    </main>
  );
}
