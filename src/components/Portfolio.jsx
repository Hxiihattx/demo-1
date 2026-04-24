import { projects } from '../data';

export default function Portfolio() {
  return (
    <section id="projekte" className="px-4 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-semibold text-ink md:text-5xl">Ausgewählte Projekte mit klarem Ergebnisfokus.</h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-premium">
              <div className="h-52 bg-gradient-to-br from-ink to-accent" />
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{project.category}</p>
                <h3 className="mt-2 text-2xl font-semibold text-ink">{project.title}</h3>
                <p className="mt-2 text-slate-600">{project.business}</p>
                <p className="mt-4 rounded-2xl bg-soft px-4 py-3 text-sm text-slate-700">Ergebnis: {project.result}</p>
                <button className="mt-5 font-semibold text-accent">Projekt ansehen →</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
