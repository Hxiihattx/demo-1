import { trustItems } from '../data';

export default function TrustLogos() {
  return (
    <section className="px-4 py-12 md:px-8">
      <div className="mx-auto max-w-7xl rounded-premium border border-slate-200 bg-white p-8">
        <p className="text-center text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Vertrauen durch Strategie, Design und digitale Umsetzung.</p>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {trustItems.map((item) => (
            <div key={item} className="rounded-2xl border border-slate-200 bg-soft px-4 py-3 text-center text-sm text-slate-600">{item}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
