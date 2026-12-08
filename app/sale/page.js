import Image from 'next/image';
import { Building2, Check, Landmark, TreePine } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import QuoteSection from '../components/QuoteSection';

export const metadata = {
  title: 'Sale e location - Adori Events',
  description:
    'Ville storiche, agriturismi e spazi moderni in Veneto: ti aiutiamo a scegliere la location giusta per la tua festa e ci pensiamo noi a prepararla.',
  alternates: { canonical: '/sale' },
};

const perche = [
  {
    title: 'Sopralluoghi gratuiti',
    text: 'Ti accompagniamo a visitare le location senza alcun costo aggiuntivo.',
  },
  {
    title: 'Prezzi negoziati',
    text: 'Grazie alle nostre partnership ottieni tariffe esclusive e vantaggiose.',
  },
  {
    title: 'Coordinamento completo',
    text: 'Gestiamo ogni aspetto logistico con la location per te, senza stress.',
  },
];

const tipologie = [
  {
    icon: Landmark,
    title: 'Ville e castelli',
    text: 'Location storiche ed eleganti per matrimoni da sogno e cerimonie raffinate.',
  },
  {
    icon: TreePine,
    title: 'Agriturismi chic',
    text: 'Atmosfera rustica ma raffinata, immersa nella natura con cucina genuina.',
  },
  {
    icon: Building2,
    title: 'Spazi moderni',
    text: 'Loft e location urbane per eventi aziendali e feste contemporanee.',
  },
];

export default function SalePage() {
  return (
    <>
      <Header />
      <main className="pt-16 sm:pt-20">
        <PageHero
          title="Le nostre sale e location"
          current="Sale"
          subtitle="Scopri location esclusive e raffinate per ogni tipo di evento."
          image="/images/servizio-location.jpg"
          imageAlt=""
        />

        {/* Intro */}
        <section className="bg-white px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-deep">Location selezionate</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
                Scelte con cura, una per una.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-700">
                Collaboriamo esclusivamente con le migliori location del Veneto. Ogni spazio è stato selezionato
                personalmente dal nostro team per garantire qualità, eleganza e servizi impeccabili.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                Che tu stia cercando una villa storica per una laurea da favola, un castello affacciato sul lago o un
                loft moderno per un evento corporate, abbiamo la soluzione perfetta per te.
              </p>
              <div className="mt-8 flex items-center gap-5 rounded-2xl bg-cream p-5">
                <span className="font-display text-5xl font-semibold text-gold-deep">10+</span>
                <span>
                  <span className="block font-semibold text-ink">Location partner</span>
                  <span className="text-sm text-slate-600">In tutto il Veneto</span>
                </span>
              </div>
            </Reveal>
            <Reveal delay={100} className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src="/images/location-hero.jpg"
                alt="Sala con tavolo in legno e area bar"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </Reveal>
          </div>
        </section>

        {/* Perché affidarsi a noi */}
        <section className="bg-cream px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal className="relative order-2 aspect-[4/3] overflow-hidden rounded-3xl lg:order-1">
              <Image
                src="/images/servizio-location.jpg"
                alt="Salone storico con soffitto affrescato"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </Reveal>
            <Reveal delay={100} className="order-1 lg:order-2">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-deep">Perché noi</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
                Perché affidarsi a noi.
              </h2>
              <ul className="mt-8 space-y-6">
                {perche.map((p) => (
                  <li key={p.title} className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-gold">
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-lg font-bold text-ink">{p.title}</span>
                      <span className="mt-1 block leading-relaxed text-slate-700">{p.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Tipologie */}
        <section className="bg-ink px-4 py-20 text-white sm:px-6 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Tipologie</p>
              <h2 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Tipologie di location.</h2>
              <p className="mt-4 text-lg text-white/80">
                Dalle ville storiche ai loft moderni, ogni location è selezionata per garantire il successo del tuo
                evento.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {tipologie.map((t, i) => {
                const Icon = t.icon;
                return (
                  <Reveal key={t.title} delay={i * 90}>
                    <article className="h-full rounded-3xl border border-white/10 bg-ink-soft p-7">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <h3 className="mt-5 font-display text-2xl font-semibold">{t.title}</h3>
                      <p className="mt-2 leading-relaxed text-white/80">{t.text}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <QuoteSection
          subtitle="Raccontaci la tua idea e ti aiutiamo a trovare la location giusta."
          contactTitle="Non trovi la location perfetta? Scrivici"
        />
      </main>
      <Footer />
    </>
  );
}
