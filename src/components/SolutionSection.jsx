export default function SolutionSection() {
  return (
    <section className="px-4 py-24 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold leading-tight text-ink md:text-5xl">Wir verbinden Design, Strategie und Umsetzung zu einem starken Markenauftritt.</h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">Unsere Lösungen schaffen schnell Vertrauen, machen Leistungen verständlich, verbessern Sichtbarkeit und unterstützen die Conversion – auf Desktop wie mobil.</p>
          <ul className="mt-8 space-y-3 text-slate-700">
            {['Klare Positionierung Ihrer Leistungen', 'Saubere Nutzerführung bis zur Anfrage', 'Zeitgewinn durch strukturierte Umsetzung', 'Differenzierung gegenüber Wettbewerbern'].map((item) => (
              <li key={item} className="rounded-2xl border border-slate-200 bg-white px-4 py-3">{item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-[32px] border border-slate-200 bg-gradient-to-br from-accent/10 via-white to-violet/10 p-8 shadow-premium">
          <p className="text-sm uppercase tracking-[0.18em] text-slate-500">Strategie-Visual</p>
          <div className="mt-4 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">Markenstrategie + Webdesign + Marketing in einem abgestimmten System.</div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">Technische Qualität, klare Inhalte und kreativer Auftritt für nachhaltiges Wachstum.</div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">Regionale Nähe in Landsberg am Lech, professionelle Umsetzung für die gesamte Region.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
