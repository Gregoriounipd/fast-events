import { ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';

export const metadata = {
  title: 'Privacy Policy - Adori Events',
  description: 'Come Adori Events tratta i dati personali di chi richiede un preventivo o partecipa ai suoi eventi.',
  alternates: { canonical: '/privacy' },
};

// Sezione richiudibile: aperta di default, così il testo è leggibile anche senza cliccare
function Section({ title, children }) {
  return (
    <details open className="group overflow-hidden rounded-2xl border border-black/10 bg-white">
      <summary className="flex min-h-[56px] cursor-pointer items-center justify-between gap-4 bg-cream px-5 py-3 sm:px-6">
        <h2 className="font-display text-xl font-semibold text-ink">{title}</h2>
        <ChevronDown className="h-5 w-5 shrink-0 text-gold-deep transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="space-y-3 px-5 py-5 leading-relaxed text-slate-700 sm:px-6">{children}</div>
    </details>
  );
}

function Basis({ title, items, basis }) {
  return (
    <div className="border-l-4 border-gold pl-4">
      <h3 className="font-semibold text-ink">{title}</h3>
      <ul className="mt-2 list-inside list-disc space-y-1">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
      <p className="mt-2 text-sm text-slate-600">Base giuridica: {basis}</p>
    </div>
  );
}

const diritti = [
  ['Accesso', 'ottenere conferma dell’esistenza dei tuoi dati e riceverne copia'],
  ['Rettifica', 'correggere dati inesatti o incompleti'],
  ['Cancellazione', 'richiedere la cancellazione dei dati (diritto all’oblio)'],
  ['Limitazione', 'limitare il trattamento in casi specifici'],
  ['Portabilità', 'ricevere i dati in formato strutturato'],
  ['Opposizione', 'opporti al trattamento per motivi legittimi'],
  ['Revoca consenso', 'revocare in qualsiasi momento il consenso al marketing'],
];

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="pt-16 sm:pt-20">
        <PageHero title="Privacy Policy" current="Privacy" subtitle="Adori Events · Ultimo aggiornamento: 24 dicembre 2025" />

        <section className="bg-cream px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-3xl space-y-4">
            <Section title="1. Titolare del trattamento">
              <p className="text-lg font-semibold text-ink">Adori Events</p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-1 h-[18px] w-[18px] shrink-0 text-gold-deep" aria-hidden="true" />
                <span>Via Giovanni XXIII, 14, Vigodarzere (PD)</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-[18px] w-[18px] shrink-0 text-gold-deep" aria-hidden="true" />
                <span>assistenza.adorievents@gmail.com</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-[18px] w-[18px] shrink-0 text-gold-deep" aria-hidden="true" />
                <span>327 256 7518</span>
              </p>
              <p>Partita IVA: IT 05752550284</p>
            </Section>

            <Section title="2. Finalità e base giuridica del trattamento">
              <Basis
                title="2.1 Organizzazione eventi"
                items={['Gestione prenotazioni e registrazioni', 'Comunicazioni relative all’evento', 'Gestione pagamenti e fatturazione']}
                basis="esecuzione del contratto"
              />
              <Basis title="2.2 Adempimenti legali" items={['Obblighi fiscali e contabili']} basis="obbligo di legge" />
              <Basis
                title="2.3 Marketing (con consenso)"
                items={['Invio newsletter e comunicazioni promozionali', 'Informazioni su nuovi eventi']}
                basis="consenso dell’interessato"
              />
              <Basis
                title="2.4 Miglioramento dei servizi"
                items={['Analisi statistiche anonime', 'Feedback e sondaggi di soddisfazione']}
                basis="legittimo interesse"
              />
            </Section>

            <Section title="3. Tipologie di dati raccolti">
              <p>
                <strong className="text-ink">Dati identificativi:</strong> nome, cognome, email, numero di telefono,
                indirizzo.
              </p>
              <p>
                <strong className="text-ink">Dati di pagamento:</strong> informazioni necessarie per l’elaborazione dei
                pagamenti (tramite sistemi sicuri di terze parti).
              </p>
              <p>
                <strong className="text-ink">Dati di navigazione:</strong> indirizzi IP, tipo di browser, sistema
                operativo (raccolti tramite cookie).
              </p>
              <p>
                <strong className="text-ink">Dati fotografici e video:</strong> durante gli eventi possono essere
                scattate foto e realizzati video per documentazione e promozione.
              </p>
            </Section>

            <Section title="4. Modalità di trattamento">
              <p>
                I dati personali sono trattati con strumenti informatici e cartacei, adottando misure di sicurezza
                adeguate per prevenire:
              </p>
              <ul className="list-inside list-disc space-y-1">
                <li>Accessi non autorizzati</li>
                <li>Divulgazione impropria</li>
                <li>Modifica o distruzione illecita</li>
                <li>Perdita accidentale</li>
              </ul>
            </Section>

            <Section title="5. Periodo di conservazione">
              <p>I dati saranno conservati per il tempo strettamente necessario alle finalità per cui sono stati raccolti:</p>
              <p className="rounded-xl bg-cream p-3">
                <strong className="text-ink">Dati contrattuali:</strong> 10 anni dalla conclusione del rapporto
                (obblighi fiscali).
              </p>
              <p className="rounded-xl bg-cream p-3">
                <strong className="text-ink">Dati di marketing:</strong> fino a revoca del consenso.
              </p>
              <p className="rounded-xl bg-cream p-3">
                <strong className="text-ink">Dati di navigazione:</strong> massimo 24 mesi.
              </p>
            </Section>

            <Section title="6. Comunicazione e diffusione dei dati">
              <p>I dati personali potranno essere comunicati a:</p>
              <ul className="list-inside list-disc space-y-2">
                <li>
                  <strong className="text-ink">Collaboratori e fornitori:</strong> per l’organizzazione degli eventi
                  (catering, location, tecnici)
                </li>
                <li>
                  <strong className="text-ink">Professionisti:</strong> commercialisti, consulenti fiscali
                </li>
                <li>
                  <strong className="text-ink">Istituti bancari:</strong> per l’elaborazione dei pagamenti
                </li>
                <li>
                  <strong className="text-ink">Autorità competenti:</strong> in caso di obblighi di legge
                </li>
              </ul>
              <p>I dati non saranno diffusi pubblicamente senza consenso esplicito.</p>
            </Section>

            <Section title="7. Diritti dell’interessato">
              <p>Hai il diritto di:</p>
              {diritti.map(([titolo, desc]) => (
                <p key={titolo} className="rounded-xl bg-cream p-3">
                  <strong className="text-ink">{titolo}:</strong> {desc}
                </p>
              ))}
              <p>
                Per esercitare i tuoi diritti, contattaci a:{' '}
                <a href="mailto:assistenza.privacy.adorievents@gmail.com" className="font-semibold text-ink underline">
                  assistenza.privacy.adorievents@gmail.com
                </a>
              </p>
            </Section>

            <Section title="8. Reclamo all’Autorità Garante">
              <p>Hai il diritto di proporre reclamo al Garante per la Protezione dei Dati Personali:</p>
              <div className="rounded-xl bg-cream p-4">
                <p className="font-semibold text-ink">Garante per la protezione dei dati personali</p>
                <p>Piazza Venezia, 11 - 00187 Roma</p>
                <p>Tel: +39 06.696771</p>
                <p>Email: garante@gpdp.it</p>
                <p>Web: www.garanteprivacy.it</p>
              </div>
            </Section>

            <Section title="9. Foto e video agli eventi">
              <p>Durante i nostri eventi potrebbero essere scattate fotografie e realizzati video per scopi di:</p>
              <ul className="list-inside list-disc space-y-1">
                <li>Documentazione dell’evento</li>
                <li>Promozione su social media e sito web</li>
                <li>Marketing e pubblicità</li>
              </ul>
              <p>
                La partecipazione all’evento comporta il consenso implicito alla ripresa, salvo espressa opposizione da
                comunicare preventivamente agli organizzatori.
              </p>
            </Section>

            <p className="pt-4 text-center text-sm italic text-slate-600">
              Adori Events si impegna a proteggere la tua privacy e a trattare i tuoi dati personali nel rispetto della
              normativa vigente.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
