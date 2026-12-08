import Image from 'next/image';
import { ArrowRight, Check, Disc3, Lightbulb, Camera, Sparkles, MapPin } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import QuoteSection from '../components/QuoteSection';
import { QuoteButton } from '../components/QuoteModal';

export const metadata = {
  title: 'Servizi - Adori Events',
  description:
    'Feste di laurea, compleanni e diciottesimi: DJ, audio e luci, foto e video, allestimenti e location. Scopri cosa possiamo organizzare per te.',
  alternates: { canonical: '/servizi' },
};

const services = [
  {
    id: 'compleanni',
    title: 'Compleanni',
    text: 'Compleanni indimenticabili per bambini, adulti e occasioni speciali. Ogni età merita una festa su misura che lasci ricordi indelebili.',
    features: [
      'Temi personalizzati per ogni età',
      'Animazione per bambini',
      'Torte artistiche su misura',
      'Giochi e attività',
      'Allestimenti scenografici',
      'Open bar e bartender',
      'Location indoor e outdoor',
      'Servizio fotografico e video',
      'DJ e musica dal vivo',
      'Impianto audio luci',
    ],
    image: '/images/foto1_banner.jpg',
    alt: 'Due festeggiati davanti alla torta di compleanno',
    tipo: 'Compleanno',
  },
  {
    id: 'feste-laurea',
    title: 'Feste di laurea',
    text: 'Feste di laurea memorabili per celebrare il raggiungimento del tuo obiettivo accademico. Dalla location al catering, pensiamo a tutto noi.',
    features: [
      'Location indoor e outdoor',
      'Open bar e bartender',
      'Decorazioni a tema',
      'Servizio audio e video',
      'Animazione e intrattenimento',
      'Servizio fotografico',
      'DJ e musica dal vivo',
      'Impianto audio luci',
    ],
    image: '/images/foto13_banner.jpg',
    alt: 'Festa di laurea in una sala affrescata con tanti invitati',
    tipo: 'Festa di laurea',
  },
  {
    id: 'diciottesimi',
    title: 'Diciottesimi',
    text: 'I 18 anni si fanno una volta sola: una serata pensata per te e per i tuoi amici, con tutto quello che serve per ballare fino a tardi.',
    features: [
      'Allestimenti scenografici',
      'Location indoor e outdoor',
      'DJ e musica dal vivo',
      'Impianto audio luci',
      'Servizio fotografico e video',
    ],
    image: '/images/foto6_banner.jpg',
    alt: 'Festa di diciottesimo con allestimento di palloncini viola',
    tipo: 'Diciottesimo',
  },
];

const otherServices = [
  {
    icon: Disc3,
    title: 'DJ-set e voicer',
    text: 'Esperienza sonora che trasforma ogni tuo evento, con playlist personalizzate.',
    image: '/images/foto-djset1.jpg',
    alt: 'DJ al lavoro durante una festa',
  },
  {
    icon: Lightbulb,
    title: 'Audio e luci',
    text: 'Impianti audio professionali e giochi di luce per valorizzare ogni momento della festa.',
    image: '/images/foto-audio-luci.jpg',
    alt: 'Palco con fasci di luce e impianto audio di sera',
  },
  {
    icon: Camera,
    title: 'Foto e video',
    text: 'Fotografi e videomaker catturano i momenti più belli, trasformandoli in ricordi indimenticabili.',
    image: '/images/foto-foto-video.jpg',
    alt: 'Gruppo di ragazze che balla durante una festa',
  },
  {
    icon: Sparkles,
    title: 'Allestimenti e decorazioni',
    text: 'Scenografie, palloncini e decorazioni a tema per un ambiente curato e coinvolgente.',
    image: '/images/foto-allestimenti-decorazioni.jpg',
    alt: 'Due ragazze in posa davanti a un allestimento a tema',
  },
  {
    icon: MapPin,
    title: 'Location e noleggi',
    text: 'Ville e locali esclusivi: scegli la cornice perfetta per il tuo evento.',
    image: '/images/servizio-location.jpg',
    alt: 'Salone storico con soffitto affrescato',
  },
];

const btnGold =
  'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-gold px-7 text-base font-semibold text-ink shadow-lg shadow-gold/20 transition hover:brightness-105';
const btnGhost =
  'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/40 px-7 text-base font-semibold text-white transition hover:bg-white/10';

export default function ServiziPage() {
  return (
    <>
      <Header />
      <main className="pt-16 sm:pt-20">
        <PageHero
          title="I nostri servizi"
          current="Servizi"
          subtitle="Scopri come possiamo rendere il tuo evento unico e indimenticabile."
          image="/images/foto-audio-luci.jpg"
          imageAlt=""
        >
          <a href="#servizi-principali" className={btnGold}>
            Esplora i servizi <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </a>
          <a href="#contatto-rapido" className={btnGhost}>
            Preventivo gratuito
          </a>
        </PageHero>

        {/* Intro */}
        <section className="bg-white px-4 py-20 sm:px-6 sm:py-24">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
              Cosa possiamo organizzare per te
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-700 sm:text-xl">
              Con oltre 3 anni di esperienza nell&apos;organizzazione eventi, il nostro team si dedica a creare
              esperienze uniche e indimenticabili. Dalla pianificazione alla realizzazione, ci occupiamo di ogni
              dettaglio per garantire il successo della tua festa.
            </p>
          </Reveal>
        </section>

        {/* Servizi principali */}
        <section id="servizi-principali" className="bg-cream px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-deep">Le nostre feste</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
                Ogni evento è unico. Lasciati ispirare.
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {services.map((s, i) => (
                <Reveal key={s.id} delay={i * 90}>
                  <article id={s.id} className="flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white">
                    <div className="relative aspect-[16/10]">
                      <Image
                        src={s.image}
                        alt={s.alt}
                        fill
                        sizes="(min-width: 1024px) 33vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <h3 className="font-display text-3xl font-semibold text-ink">{s.title}</h3>
                      <p className="mt-3 leading-relaxed text-slate-700">{s.text}</p>
                      <h4 className="mt-6 text-sm font-bold uppercase tracking-wider text-gold-deep">
                        Cosa può includere
                      </h4>
                      <ul className="mt-3 space-y-2">
                        {s.features.map((f) => (
                          <li key={f} className="flex items-start gap-3 text-slate-700">
                            <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <QuoteButton
                        tipoEvento={s.tipo}
                        className="mt-8 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-ink px-6 font-semibold text-white transition hover:bg-ink-soft"
                      >
                        Chiedi un preventivo <ArrowRight className="h-5 w-5" aria-hidden="true" />
                      </QuoteButton>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Altri servizi */}
        <section className="bg-white px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-deep">Servizi singoli</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
                Ti serve solo un servizio? Scegli quello che ti manca.
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
              {otherServices.map((s, i) => {
                const Icon = s.icon;
                const span = i < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
                return (
                  <Reveal key={s.title} delay={(i % 3) * 80} className={span}>
                    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-cream">
                      <div className="relative aspect-[16/10]">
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

        <QuoteSection />
      </main>
      <Footer />
    </>
  );
}
