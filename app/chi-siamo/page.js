import { Gem, Handshake, Palette, Zap, Heart, Target, MessageCircle } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { QuoteButton } from '../components/QuoteModal';
import { whatsappLink } from '../lib/contact';

export const metadata = {
  title: 'Chi siamo - Adori Events',
  description:
    'Un team giovane con esperienza nell’organizzazione di eventi: scopri chi c’è dietro Adori Events e come lavoriamo.',
  alternates: { canonical: '/chi-siamo' },
};

const valori = [
  {
    icon: Gem,
    title: 'Qualità',
    text: 'Curiamo ogni dettaglio con la massima attenzione, perché il tuo evento merita solo il meglio.',
  },
  {
    icon: Handshake,
    title: 'Affidabilità',
    text: 'Dalla prima consulenza al giorno dell’evento, siamo sempre al tuo fianco.',
  },
  {
    icon: Palette,
    title: 'Creatività',
    text: 'Trasformiamo le tue idee in realtà con soluzioni originali e personalizzate.',
  },
  {
    icon: Zap,
    title: 'Dinamicità',
    text: 'Siamo un team giovane, veloce e sempre pronto a trovare la soluzione giusta.',
  },
  {
    icon: Heart,
    title: 'Passione',
    text: 'Amiamo quello che facciamo e si vede in ogni evento che organizziamo.',
  },
  {
    icon: Target,
    title: 'Esperienza',
    text: 'Anni di eventi di successo ci hanno insegnato come rendere speciale ogni occasione.',
  },
];

const perche = [
  {
    title: 'Esperienza consolidata',
    text: 'Proveniamo da Fast Life, una realtà riconosciuta nel settore degli eventi. Portiamo con noi anni di successi e la capacità di gestire ogni situazione con professionalità.',
  },
  {
    title: 'Approccio personale',
    text: 'Ogni evento è unico come le persone che lo vivono. Ascoltiamo le tue esigenze e creiamo soluzioni su misura per realizzare esattamente ciò che desideri.',
  },
  {
    title: 'Serenità garantita',
    text: 'Ci occupiamo di tutto: dalla location agli allestimenti, dalla musica al catering. Tu devi solo goderti il tuo momento speciale, al resto pensiamo noi.',
  },
];

export default function ChiSiamoPage() {
  return (
    <>
      <Header />
      <main className="pt-16 sm:pt-20">
        <PageHero
          title="Chi siamo"
          subtitle="La passione per gli eventi che diventa realtà."
          image="/images/foto4_banner.jpg"
          imageAlt=""
        />

        {/* La nostra storia */}
        <section className="bg-cream px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-deep">La nostra storia</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
                Dalla passione per le feste, a un nuovo inizio.
              </h2>
            </Reveal>
            <Reveal delay={80} className="mt-8 space-y-5 text-lg leading-relaxed text-slate-700">
              <p>
                <strong className="text-ink">Adori Events</strong> nasce dalla passione e dall&apos;esperienza maturata
                nel mondo dell&apos;organizzazione eventi. Siamo un team giovane e dinamico, ma con un bagaglio di
                competenze consolidate nel settore.
              </p>
              <p>
                La nostra esperienza proviene da <strong className="text-ink">Fast Life</strong>, realtà affermata
                nell&apos;organizzazione di eventi di successo. Abbiamo portato con noi il know-how acquisito e la
                voglia di creare qualcosa di nuovo, mantenendo sempre al centro la qualità e l&apos;attenzione ai
                dettagli.
              </p>
              <p>
                Oggi mettiamo a disposizione questa esperienza per realizzare i tuoi eventi da sogno: feste di laurea
                indimenticabili, compleanni speciali, diciottesimi memorabili e molto altro.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Valori */}
        <section className="bg-white px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-deep">I nostri valori</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
                Cosa ci guida ogni giorno.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {valori.map((v, i) => {
                const Icon = v.icon;
                return (
                  <Reveal key={v.title} delay={(i % 3) * 80}>
                    <article className="h-full rounded-3xl border border-black/5 bg-cream p-7">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-gold">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <h3 className="mt-5 font-display text-2xl font-semibold text-ink">{v.title}</h3>
                      <p className="mt-2 leading-relaxed text-slate-700">{v.text}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Perché sceglierci */}
        <section className="bg-ink px-4 py-20 text-white sm:px-6 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Perché noi</p>
              <h2 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Perché scegliere Adori Events.</h2>
            </Reveal>
            <ol className="mt-12 grid gap-6 md:grid-cols-3">
              {perche.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 90} className="rounded-3xl border border-white/10 bg-ink-soft p-7">
                  <span className="font-display text-5xl font-semibold text-gold">0{i + 1}</span>
                  <h3 className="mt-4 text-xl font-bold">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/80">{p.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-cream px-4 py-20 text-center sm:px-6 sm:py-28">
          <Reveal className="mx-auto max-w-3xl">
            <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">Iniziamo a creare insieme.</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-slate-700">
              Raccontaci la tua idea e la trasformeremo in un evento indimenticabile.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <QuoteButton className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-gold px-7 font-semibold text-ink shadow-lg shadow-gold/20 transition hover:brightness-105">
                Richiedi un preventivo
              </QuoteButton>
              <a
                href={whatsappLink('Ciao! Vorrei sapere di più su Adori Events e organizzare un evento.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-ink px-7 font-semibold text-white transition hover:bg-ink-soft"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" /> Scrivici su WhatsApp
              </a>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
