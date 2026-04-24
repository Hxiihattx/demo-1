import { stats } from '../data';

export default function Stats() {
  return (
    <section className="bg-ink px-4 py-20 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <article key={item.label} className="rounded-premium border border-white/20 bg-white/5 p-6 text-white">
            <h3 className="text-xl font-semibold">{item.label}</h3>
            <p className="mt-3 text-sm text-slate-200">{item.value}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
