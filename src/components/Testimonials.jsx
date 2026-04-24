import { testimonials } from '../data';

export default function Testimonials() {
  return (
    <section className="px-4 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-semibold text-ink md:text-5xl">Stimmen aus typischen Projektsituationen.</h2>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-premium border border-slate-200 bg-white p-6">
              <p className="text-slate-600">„{item.text}“</p>
              <p className="mt-5 font-semibold text-ink">{item.name}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
