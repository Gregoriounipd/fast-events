import Image from 'next/image';
import Link from 'next/link';

// Intestazione comune alle pagine interne: foto scura, titolo e briciole di pane.
export default function PageHero({ title, subtitle, image, imageAlt = '', current, children }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      {image && (
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          quality={65}
          className="-z-20 object-cover"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-ink/80 to-ink/55" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <nav aria-label="Percorso" className="mb-6 text-sm text-white/70">
          <Link href="/" className="hover:text-gold">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span className="text-white" aria-current="page">
            {current || title}
          </span>
        </nav>
        <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight text-white sm:text-6xl">{title}</h1>
        {subtitle && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">{subtitle}</p>}
        {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>}
      </div>
    </section>
  );
}
