import { motion } from 'framer-motion';
import { painPoints } from '../data';

export default function ProblemSection() {
  return (
    <section className="bg-ink px-4 py-24 text-white md:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-4xl text-3xl font-semibold leading-tight md:text-5xl">Wenn Ihr digitaler Auftritt nicht überzeugt, verlieren Sie täglich Chancen.</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {painPoints.map((point, i) => (
            <motion.div key={point} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="rounded-premium border border-white/20 bg-white/5 p-6">
              {point}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
