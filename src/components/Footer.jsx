import { navLinks } from '../data';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-4 py-14 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="text-lg font-semibold text-ink">Landsberger Medienagentur</h3>
          <p className="mt-3 text-sm text-slate-600">Full-Service-Agentur für Webdesign, Social Media, Online-Shops, Grafikdesign und Werbevideos.</p>
        </div>
        <div>
          <h4 className="font-semibold text-ink">Navigation</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">{navLinks.map((n) => <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>)}</ul>
        </div>
        <div>
          <h4 className="font-semibold text-ink">Leistungen</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>Webdesign</li><li>Social Media</li><li>Online-Shop</li><li>Grafikdesign</li><li>Werbevideo</li><li>SEO</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-ink">Kontakt</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-600"><li>Landsberg am Lech</li><li>kontakt@landsberger-medienagentur.de</li><li>Kontakt aufnehmen</li></ul>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-wrap gap-5 border-t border-slate-200 pt-6 text-sm text-slate-500">
        <a href="#">Impressum</a><a href="#">Datenschutz</a><a href="#">Cookie-Einstellungen</a>
      </div>
    </footer>
  );
}
