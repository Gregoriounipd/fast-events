import Link from 'next/link';

const links = [
  ['/servizi', 'Servizi'],
  ['/sale', 'Sale'],
  ['/gallery', 'Gallery'],
  ['/chi-siamo', 'Chi siamo'],
  ['/privacy', 'Privacy Policy'],
];

export default function Footer() {
  return (
    <footer className="bg-ink-soft px-4 py-12 text-white/75 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:justify-between">
        <div>
          <p className="font-display text-2xl font-semibold text-white">Adori Events</p>
          <p className="mt-1 text-sm">Organizziamo i tuoi sogni.</p>
          <p className="mt-4 text-sm">P. IVA IT 05752550284</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-1 text-sm">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="flex min-h-[44px] items-center hover:text-gold">
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-6 text-xs text-white/60">
        <p>© {new Date().getFullYear()} Adori Events. Tutti i diritti riservati.</p>
        <p className="mt-1">Web design e sviluppo © Greg</p>
      </div>
    </footer>
  );
}
