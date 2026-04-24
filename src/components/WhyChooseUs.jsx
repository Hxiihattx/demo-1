import { reasons } from '../data';

export default function WhyChooseUs() {
  return (
    <section className="px-4 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-semibold text-ink md:text-5xl">Warum Unternehmen mit Landsberger Medienagentur arbeiten.</h2>
        <div className="mt-10 grid auto-rows-[150px] gap-4 md:grid-cols-3">
          {reasons.map((reason, idx) => (
            <div key={reason} className={`rounded-premium border border-slate-200 bg-white p-6 shadow-sm ${idx % 5 === 0 ? 'md:col-span-2' : ''}`}>
              <p className="text-lg font-medium text-ink">{reason}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
