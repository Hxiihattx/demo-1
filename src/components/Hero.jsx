import { motion } from 'framer-motion';

const trustPoints = ['Full-Service-Agentur', 'Modernes Webdesign', 'SEO & Conversion', 'Social Media & Branding'];

export default function Hero() {
  return (
    <section id="startseite" className="relative overflow-hidden px-4 pb-20 pt-16 md:px-8 md:pt-20">
      <div className="pointer-events-none absolute -left-24 top-8 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-24 h-72 w-72 rounded-full bg-violet/20 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="mb-4 inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700">Landsberg am Lech & Umgebung</p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-ink md:text-6xl">Digitale Auftritte, die Marken sichtbar und erfolgreich machen.</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">Landsberger Medienagentur verbindet modernes Webdesign, Social Media, Online-Shops, Grafikdesign und Werbevideos zu einem starken digitalen Markenauftritt – strategisch, kreativ und professionell umgesetzt.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#kontakt" className="rounded-full bg-ink px-6 py-3 text-center font-semibold text-white transition hover:-translate-y-0.5 hover:bg-accent">Kostenlose Erstberatung sichern</a>
            <a href="#leistungen" className="rounded-full border border-slate-300 px-6 py-3 text-center font-semibold text-ink transition hover:border-accent hover:text-accent">Leistungen entdecken</a>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-3 text-sm text-slate-700">
            {trustPoints.map((point) => (
              <li key={point} className="rounded-2xl border border-slate-200 bg-white px-4 py-3">{point}</li>
            ))}
          </ul>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8 }} className="grid gap-4 sm:grid-cols-2">
          {['Website-Strategie', 'Social Media Kampagne', 'Online-Shop Performance', 'SEO Sichtbarkeit'].map((card, i) => (
            <motion.div
              key={card}
              animate={{ y: i % 2 === 0 ? [0, -6, 0] : [0, 6, 0] }}
              transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
              className="rounded-premium border border-slate-200 bg-white p-6 shadow-premium"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Premium Modul</p>
              <h3 className="mt-3 text-xl font-semibold text-ink">{card}</h3>
              <p className="mt-2 text-sm text-slate-600">Klare Struktur, hochwertige Gestaltung und messbare Ergebnisse für Ihren digitalen Auftritt.</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
