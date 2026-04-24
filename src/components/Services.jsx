import { motion } from 'framer-motion';
import { services } from '../data';

export default function Services() {
  return (
    <section id="leistungen" className="bg-soft px-4 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-semibold text-ink md:text-5xl">Leistungen für einen digitalen Auftritt mit Wirkung.</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, i) => (
            <motion.article key={service.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }} className="group rounded-premium border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-accent/40 hover:bg-gradient-to-br hover:from-white hover:to-accent/5">
              <div className="mb-4 h-10 w-10 rounded-xl bg-ink/90" />
              <h3 className="text-xl font-semibold text-ink">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.desc}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {service.features.map((feature) => <li key={feature}>• {feature}</li>)}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
