"use client";

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, MessageCircle, X, ZoomIn } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import { QuoteButton } from '../components/QuoteModal';
import { whatsappLink } from '../lib/contact';

const categories = ['Tutti', 'Lauree', 'Compleanni', 'Diciottesimi'];

const galleryImages = [
  { src: '/images/foto1_banner.jpg', category: 'Lauree', title: 'Laurea di Edoardo e Giulia' },
  { src: '/images/foto2_banner.jpg', category: 'Compleanni', title: 'Compleanno 20 anni' },
  { src: '/images/foto12_banner.jpg', category: 'Compleanni', title: 'Festa Halloween' },
  { src: '/images/foto4_banner.jpg', category: 'Lauree', title: 'Laurea di Emanuele' },
  { src: '/images/foto10_banner.jpg', category: 'Compleanni', title: 'Festa in maschera' },
  { src: '/images/foto8_banner.jpg', category: 'Compleanni', title: 'Party 25 anni' },
  { src: '/images/foto6_banner.jpg', category: 'Diciottesimi', title: 'Diciottesimo di Margherita' },
  { src: '/images/foto13_banner.jpg', category: 'Lauree', title: 'Laurea in Medicina' },
  { src: '/images/foto9_banner.jpg', category: 'Compleanni', title: 'Festa a tema' },
];

export default function GalleryPage() {
  const [category, setCategory] = useState('Tutti');
  const [openIndex, setOpenIndex] = useState(null);

  const images = category === 'Tutti' ? galleryImages : galleryImages.filter((i) => i.category === category);

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (dir) => setOpenIndex((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length]
  );

  // Tastiera nella foto ingrandita: Esc chiude, frecce scorrono
  useEffect(() => {
    if (openIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [openIndex, close, step]);

  const current = openIndex === null ? null : images[openIndex];

  return (
    <>
      <Header />
      <main className="pt-16 sm:pt-20">
        <PageHero
          title="Gallery"
          subtitle="I nostri eventi più belli, immortalati."
          image="/images/foto12_banner.jpg"
          imageAlt=""
        />

        <section className="bg-cream px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <div role="group" aria-label="Filtra per tipo di festa" className="flex flex-wrap gap-2 sm:gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                  className={`min-h-[44px] rounded-full px-5 text-sm font-semibold transition sm:text-base ${
                    category === cat
                      ? 'bg-ink text-white'
                      : 'border border-slate-300 bg-white text-ink hover:border-ink'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {images.map((image, index) => (
                <li key={image.src}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(index)}
                    aria-label={`Ingrandisci: ${image.title}`}
                    className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-ink text-left"
                  >
                    <Image
                      src={image.src}
                      alt={image.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-4 pt-12 text-white">
                      <span className="block font-semibold">{image.title}</span>
                      <span className="block text-sm text-white/75">{image.category}</span>
                    </span>
                    <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                      <ZoomIn className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Foto ingrandita */}
        {current && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4"
            onMouseDown={(e) => e.target === e.currentTarget && close()}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Chiudi"
              className="absolute right-3 top-3 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Foto precedente"
                  className="absolute left-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Foto successiva"
                  className="absolute right-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
              </>
            )}
            <figure className="relative h-[80svh] w-full max-w-5xl">
              <Image src={current.src} alt={current.title} fill sizes="100vw" className="object-contain" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-5 text-center text-white">
                <span className="block font-display text-2xl font-semibold">{current.title}</span>
                <span className="block text-white/75">{current.category}</span>
              </figcaption>
            </figure>
          </div>
        )}

        {/* CTA */}
        <section className="bg-ink px-4 py-20 text-center text-white sm:px-6 sm:py-28">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-4xl font-semibold sm:text-5xl">
              Vuoi essere il prossimo nella nostra gallery?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">
              Organizziamo la tua festa da sogno e catturiamo ogni momento speciale.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={whatsappLink('Ciao! Ho visto la vostra Gallery e vorrei organizzare un evento!')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-gold px-7 font-semibold text-ink shadow-lg shadow-gold/20 transition hover:brightness-105"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" /> Scrivici su WhatsApp
              </a>
              <QuoteButton className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/40 px-7 font-semibold text-white transition hover:bg-white/10">
                Richiedi un preventivo
              </QuoteButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
