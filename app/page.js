import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Camera,
  Disc3,
  Lightbulb,
  MapPin,
  MessageCircle,
  Plus,
  Sparkles,
} from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import Reveal from './components/Reveal';
import { QuoteButton } from './components/QuoteModal';
import { PHONE_LABEL, whatsappLink } from './lib/contact';

const eventTypes = [
  {
    title: 'Feste di laurea',
    text: 'Il traguardo si festeggia in grande: location, musica, brindisi e una serata da raccontare.',
    image: '/images/foto13_banner.jpg',
    alt: 'Festa di laurea in una sala affrescata con tanti invitati',
    tipo: 'Festa di laurea',
  },
  {
    title: 'Compleanni',
    text: 'Dal taglio della torta all’ultimo ballo: una festa su misura, per ogni età.',
    image: '/images/foto1_banner.jpg',
    alt: 'Due festeggiati davanti alla torta di compleanno',
    tipo: 'Compleanno',
  },
  {
    title: 'Diciottesimi',
    text: 'I 18 anni si fanno una volta sola. Allestimenti, DJ e luci per una notte da ricordare.',
    image: '/images/foto6_banner.jpg',
    alt: 'Festa di diciottesimo con allestimento di palloncini viola',
    tipo: 'Diciottesimo',
  },
];

const services = [
  {
    icon: Disc3,
    title: 'DJ-set e voicer',
    text: 'Playlist personalizzate per far ballare tutti dall’inizio alla fine.',
    image: '/images/foto-djset1.jpg',
    alt: 'DJ al lavoro durante una festa',
  },
  {
    icon: Lightbulb,
    title: 'Audio e luci',
    text: 'Impianti professionali e giochi di luce che trasformano lo spazio.',
    image: '/images/foto-audio-luci.jpg',
    alt: 'Palco con fasci di luce e impianto audio di sera',
  },
  {
    icon: Camera,
    title: 'Foto e video',
    text: 'Fotografi e videomaker per tenere i momenti migliori.',
    image: '/images/foto-foto-video.jpg',
    alt: 'Gruppo di ragazze che balla durante una festa',
  },
  {
    icon: Sparkles,
    title: 'Allestimenti',
    text: 'Scenografie, palloncini e decorazioni a tema, curate nei dettagli.',
    image: '/images/foto-allestimenti-decorazioni.jpg',
    alt: 'Due ragazze in posa davanti a un allestimento a tema',
  },
  {
    icon: MapPin,
    title: 'Location e noleggi',
    text: 'Ville e sale esclusive: scegli la cornice giusta per la tua festa.',
    image: '/images/servizio-location.jpg',
    alt: 'Salone storico con soffitto affrescato',
  },
];

const steps = [
  {
    n: '01',
    title: 'Raccontaci la tua idea',
    text: 'Scrivici su WhatsApp o compila il modulo: data, numero di invitati, tipo di festa e budget.',
  },
  {
    n: '02',
    title: 'Ricevi la proposta',
    text: 'Ti prepariamo un preventivo gratuito e su misura, con location e servizi adatti a te.',
  },
  {
    n: '03',
    title: 'Pensiamo a tutto noi',
    text: 'Dall’allestimento alla musica: tu pensi solo a divertirti e a goderti la serata.',
  },
];

const gallery = [
  { src: '/images/foto12_banner.jpg', alt: 'Pista da ballo in una sala storica' },
  { src: '/images/foto7_banner.jpg', alt: 'Due amici in tuta arancione con la scritta Prisoner' },
  { src: '/images/foto5_banner.jpg', alt: 'Ragazzi che ballano e brindano' },
  { src: '/images/foto2_banner.jpg', alt: 'Amiche che festeggiano in piscina di sera' },
  { src: '/images/foto4_banner.jpg', alt: 'Foto di gruppo durante una festa' },
  { src: '/images/foto8_banner.jpg', alt: 'Selfie di gruppo con trucco da festa' },
];

const faqs = [
  {
    q: 'Quanto costa organizzare una festa?',
    a: 'Dipende da location, numero di invitati e servizi scelti. Il preventivo è gratuito e senza impegno: dicci il tuo budget e costruiamo la festa intorno a quello.',
  },
  {
    q: 'Con quanto anticipo devo contattarvi?',
    a: 'Prima ci scrivi, più scelta hai su date e location. Se la festa è vicina scrivici lo stesso su WhatsApp: ti diciamo subito cosa si può fare.',
  },
  {
    q: 'Posso scegliere solo alcuni servizi?',
    a: 'Nella pagina Servizi trovi tutto quello che possiamo curare: DJ, audio e luci, foto e video, allestimenti e location. Dicci cosa ti serve e ti proponiamo la soluzione migliore.',
  },
  {
    q: 'Dove si svolge la festa?',
    a: 'Puoi scegliere una delle nostre sale e location (le trovi nella pagina Sale) oppure dirci dove vuoi festeggiare, e valutiamo insieme.',
  },
];

const btnGold =
  'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-gold px-7 text-base font-semibold text-ink shadow-lg shadow-gold/20 transition hover:brightness-105';
const btnGhost =
  'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/40 px-7 text-base font-semibold text-white transition hover:bg-white/10';

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-16 sm:pt-20">
        {/* HERO */}
        <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-ink sm:min-h-[calc(100svh-5rem)]">
          <Image
            src="/images/foto12_banner.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            quality={70}
            className="-z-20 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-ink/80 to-ink/40" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />

          <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.14em] text-gold sm:text-sm sm:tracking-[0.18em]">
              Lauree · Compleanni · Diciottesimi
            </p>
            <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              La festa che hai in testa, <span className="text-gold">organizzata da noi.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
              Location, musica, luci, foto e allestimenti. Ci occupiamo di tutto, tu pensa solo a goderti la serata.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <QuoteButton className={btnGold}>
                Chiedi un preventivo gratuito <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </QuoteButton>
              <a
                href={whatsappLink('Ciao! Sono interessato ai vostri servizi per organizzare una festa. Potreste darmi maggiori informazioni?')}
                target="_blank"
                rel="noopener noreferrer"
                className={btnGhost}
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" /> Scrivici su WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* TIPI DI FESTA */}
        <section id="servizi" className="bg-cream px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-deep">Le nostre feste</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
                Ogni festa è unica, proprio come te.
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {eventTypes.map((e, i) => (
                <Reveal key={e.title} delay={i * 90}>
                  <article className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-3xl bg-ink">
                    <Image
                      src={e.image}
                      alt={e.alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="-z-20 object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
                    <div className="p-6 sm:p-7">
                      <h3 className="font-display text-3xl font-semibold text-white">{e.title}</h3>
                      <p className="mt-2 text-base leading-relaxed text-white/85">{e.text}</p>
                      <QuoteButton
                        tipoEvento={e.tipo}
                        className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-semibold text-gold hover:underline"
                      >
                        Chiedi un preventivo <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </QuoteButton>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* COSA INCLUDIAMO */}
        <section className="bg-white px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-deep">Cosa curiamo</p>
                <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
                  Tutto quello che serve, in un solo posto.
                </h2>
              </div>
              <Link
                href="/servizi"
                className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-ink hover:text-gold-deep"
              >
                Scopri tutti i servizi <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
              {services.map((s, i) => {
                const Icon = s.icon;
                // 3 card sopra, 2 più larghe sotto
                const span = i < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
                return (
                  <Reveal key={s.title} delay={(i % 3) * 80} className={span}>
                    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-cream">
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                          src={s.image}
                          alt={s.alt}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-ink text-gold">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h3 className="font-display text-2xl font-semibold text-ink">{s.title}</h3>
                        <p className="mt-2 leading-relaxed text-slate-700">{s.text}</p>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* COME FUNZIONA */}
        <section className="bg-ink px-4 py-20 text-white sm:px-6 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Come funziona</p>
              <h2 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Tre passi, zero stress.</h2>
            </Reveal>
            <ol className="mt-12 grid gap-6 md:grid-cols-3">
              {steps.map((s, i) => (
                <Reveal as="li" key={s.n} delay={i * 90} className="rounded-3xl border border-white/10 bg-ink-soft p-7">
                  <span className="font-display text-5xl font-semibold text-gold">{s.n}</span>
                  <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/80">{s.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* GALLERY */}
        <section className="bg-cream px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-deep">Dalle nostre serate</p>
                <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
                  Guarda come ci divertiamo.
                </h2>
              </div>
              <Link
                href="/gallery"
                className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-ink hover:text-gold-deep"
              >
                Vai alla gallery <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>

            <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
              {gallery.map((g, i) => (
                <Reveal key={g.src} delay={(i % 3) * 70}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <Image
                      src={g.src}
                      alt={g.alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 50vw"
                      className="object-cover transition duration-700 hover:scale-105"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SALE */}
        <section className="bg-white px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src="/images/location-hero.jpg"
                alt="Sala con tavolo in legno e area bar"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </Reveal>
            <Reveal delay={100}>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-deep">Sale e location</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
                La cornice giusta per la tua festa.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-700">
                Dalle ville storiche alle sale moderne: ti aiutiamo a scegliere lo spazio più adatto al tuo evento e ci
                pensiamo noi a prepararlo.
              </p>
              <Link
                href="/sale"
                className="mt-7 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-ink px-7 font-semibold text-white transition hover:bg-ink-soft"
              >
                Scopri le sale <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-cream px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-deep">Domande frequenti</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">Hai un dubbio?</h2>
            </Reveal>
            <div className="mt-10 divide-y divide-black/10 border-y border-black/10">
              {faqs.map((f) => (
                <details key={f.q} className="group py-1">
                  <summary className="flex min-h-[56px] cursor-pointer items-center justify-between gap-4 py-3 text-lg font-semibold text-ink">
                    {f.q}
                    <Plus className="faq-icon h-5 w-5 shrink-0 text-gold-deep transition-transform" aria-hidden="true" />
                  </summary>
                  <p className="pb-5 pr-9 leading-relaxed text-slate-700">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CONTATTI */}
        <section id="contatti" className="relative isolate overflow-hidden bg-ink px-4 py-20 text-center text-white sm:px-6 sm:py-28">
          <Image
            src="/images/foto5_banner.jpg"
            alt=""
            fill
            sizes="100vw"
            quality={60}
            className="-z-20 object-cover opacity-25"
          />
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-4xl font-semibold sm:text-6xl">Pronto a organizzare la tua festa?</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">
              Scrivici: la consulenza e il preventivo sono gratuiti e senza impegno.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={whatsappLink('Ciao! Sono interessato ai vostri servizi per organizzare una festa. Potreste darmi maggiori informazioni?')}
                target="_blank"
                rel="noopener noreferrer"
                className={btnGold}
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp {PHONE_LABEL}
              </a>
              <QuoteButton className={btnGhost}>Compila il modulo</QuoteButton>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
