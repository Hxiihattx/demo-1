import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { faqs } from '../data';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-soft px-4 py-24 md:px-8">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-semibold text-ink md:text-5xl">Häufige Fragen</h2>
        <div className="mt-10 space-y-3">
          {faqs.map(([q, a], i) => {
            const isOpen = openIndex === i;
            return (
              <article key={q} className="rounded-2xl border border-slate-200 bg-white">
                <button className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium text-ink" aria-expanded={isOpen} onClick={() => setOpenIndex(isOpen ? -1 : i)}>
                  {q}
                  <span>{isOpen ? '−' : '+'}</span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden px-5 pb-4 text-slate-600">
                      {a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
