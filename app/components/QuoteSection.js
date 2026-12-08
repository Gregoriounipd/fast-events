import { Clock, MessageCircle } from 'lucide-react';
import QuoteForm from './QuoteForm';
import Reveal from './Reveal';
import { PHONE_LABEL, whatsappLink } from '../lib/contact';

// Sezione "Richiedi un preventivo": modulo a sinistra, contatti diretti a destra.
// L'id "contatto-rapido" è quello a cui puntano i link delle altre pagine.
export default function QuoteSection({ preset = '', title = 'Richiedi un preventivo gratuito', subtitle, contactTitle = 'Preferisci scriverci?' }) {
  return (
    <section id="contatto-rapido" className="bg-cream px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">{title}</h2>
          <p className="mt-4 text-lg text-slate-700">
            {subtitle || 'Raccontaci la tua idea e ti aiutiamo a realizzarla.'}
          </p>
        </Reveal>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-5">
          <Reveal className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm sm:p-8 lg:col-span-3">
            <QuoteForm preset={preset} idPrefix="sec" />
          </Reveal>

          <Reveal delay={100} className="space-y-5 lg:col-span-2">
            <div className="rounded-3xl border border-black/5 bg-white p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-ink">{contactTitle}</h3>
              <ul className="mt-5 space-y-4">
                <li className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-gold">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink">WhatsApp</span>
                    <span className="text-slate-600">{PHONE_LABEL}</span>
                  </span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-gold">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink">Orari</span>
                    <span className="text-slate-600">Lun-Ven 9:00-18:00</span>
                  </span>
                </li>
              </ul>
              <a
                href={whatsappLink('Ciao! Vorrei informazioni sui vostri servizi.')}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-ink px-6 font-semibold text-white transition hover:bg-ink-soft"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" /> Scrivici su WhatsApp
              </a>
            </div>

            <div className="rounded-3xl bg-ink p-6 text-white sm:p-8">
              <h3 className="font-display text-xl font-semibold text-gold">Consulenza gratuita</h3>
              <p className="mt-2 leading-relaxed text-white/85">
                Ti offriamo sempre una prima consulenza gratuita per capire le tue esigenze e proporti la soluzione
                migliore.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
