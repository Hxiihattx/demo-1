export default function Contact() {
  return (
    <section id="kontakt" className="px-4 py-24 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold text-ink md:text-5xl">Lassen Sie uns über Ihren digitalen Auftritt sprechen.</h2>
          <p className="mt-5 text-lg text-slate-600">Ob neue Website, Online-Shop, Social Media oder Markenauftritt – wir beraten Sie gerne und zeigen, welche Lösung zu Ihrem Unternehmen passt.</p>
          <div className="mt-8 space-y-3">
            <div className="rounded-2xl border border-slate-200 bg-soft p-4">Standort: Landsberg am Lech</div>
            <div className="rounded-2xl border border-slate-200 bg-soft p-4">Leistungen: Webdesign, Social Media, Online-Shop, Grafikdesign, Werbevideo</div>
            <div className="rounded-2xl border border-slate-200 bg-soft p-4">Region: Landsberg, Augsburg, München und Umgebung</div>
          </div>
        </div>
        <form className="rounded-[30px] border border-slate-200 bg-white p-7 shadow-premium">
          {['Name', 'Unternehmen', 'E-Mail', 'Telefon', 'Gewünschte Leistung'].map((field) => (
            <label key={field} className="mb-4 block text-sm font-medium text-ink">
              {field}
              <input aria-label={field} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none ring-accent focus:ring" />
            </label>
          ))}
          <label className="mb-4 block text-sm font-medium text-ink">
            Nachricht
            <textarea aria-label="Nachricht" rows="4" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none ring-accent focus:ring" />
          </label>
          <button className="w-full rounded-full bg-ink px-6 py-3 font-semibold text-white transition hover:bg-accent">Kostenlose Erstberatung anfragen</button>
          {/* Bitte E-Mail-Adresse vor Veröffentlichung verifizieren. */}
          <p className="mt-4 text-sm text-slate-600">E-Mail: kontakt@landsberger-medienagentur.de</p>
        </form>
      </div>
    </section>
  );
}
