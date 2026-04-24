import { processSteps } from '../data';

export default function Process() {
  return (
    <section id="prozess" className="bg-soft px-4 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-semibold text-ink md:text-5xl">Ihr Weg zur professionellen digitalen Präsenz.</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step, idx) => (
            <article key={step.title} className="rounded-premium border border-slate-200 bg-white p-6">
              <p className="text-sm font-semibold text-accent">Schritt {idx + 1}</p>
              <h3 className="mt-2 text-xl font-semibold text-ink">{step.title}</h3>
              <p className="mt-3 text-sm text-slate-600">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
