export default function CTA() {
  return (
    <section className="relative overflow-hidden px-4 py-24 md:px-8">
      <div className="pointer-events-none absolute -left-16 top-10 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-10 h-64 w-64 rounded-full bg-violet/20 blur-3xl" />
      <div className="mx-auto max-w-5xl rounded-[32px] border border-slate-200 bg-ink p-10 text-center text-white shadow-premium">
        <h2 className="text-3xl font-semibold md:text-5xl">Bereit für einen digitalen Auftritt, der professionell wirkt und Ergebnisse bringt?</h2>
        <p className="mx-auto mt-5 max-w-3xl text-slate-200">Starten Sie mit einer unverbindlichen Erstberatung und erfahren Sie, wie Landsberger Medienagentur Ihre Website, Marke oder Online-Präsenz stärken kann.</p>
        <a href="#kontakt" className="mt-8 inline-block rounded-full bg-white px-7 py-3 font-semibold text-ink transition hover:-translate-y-0.5">Kostenlose Erstberatung sichern</a>
      </div>
    </section>
  );
}
