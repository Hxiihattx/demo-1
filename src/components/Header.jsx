import { AnimatePresence, motion } from 'framer-motion';

export default function Header({ links, isOpen, setIsOpen }) {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <button className="text-left text-lg font-semibold tracking-tight text-ink" onClick={() => scrollToSection('startseite')}>
          Landsberger Medienagentur
        </button>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Hauptnavigation">
          {links.map((item) => (
            <button key={item.id} className="text-sm font-medium text-slate-700 transition hover:text-accent" onClick={() => scrollToSection(item.id)}>
              {item.label}
            </button>
          ))}
          <button className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-accent" onClick={() => scrollToSection('kontakt')}>
            Kostenlose Erstberatung
          </button>
        </nav>
        <button aria-label="Menü öffnen" className="lg:hidden" onClick={() => setIsOpen(true)}>
          <span className="block h-0.5 w-6 bg-ink" />
          <span className="mt-1.5 block h-0.5 w-6 bg-ink" />
          <span className="mt-1.5 block h-0.5 w-6 bg-ink" />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div className="fixed inset-0 bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsOpen(false)} />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="fixed right-0 top-0 h-full w-80 bg-white p-6 shadow-2xl"
            >
              <button className="mb-8 text-sm text-slate-600" aria-label="Menü schließen" onClick={() => setIsOpen(false)}>
                Schließen
              </button>
              <div className="flex flex-col gap-4">
                {links.map((item) => (
                  <button key={item.id} className="rounded-2xl border border-slate-200 px-4 py-3 text-left" onClick={() => scrollToSection(item.id)}>
                    {item.label}
                  </button>
                ))}
                <button className="mt-4 rounded-2xl bg-ink px-4 py-3 font-semibold text-white" onClick={() => scrollToSection('kontakt')}>
                  Kostenlose Erstberatung sichern
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
