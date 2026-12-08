"use client";

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Send, MessageCircle, Check } from 'lucide-react';
import { whatsappLink } from '../lib/contact';

// Stesso Google Form usato finora: le richieste continuano ad arrivare nello stesso foglio.
const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdlZEv6k-vgrV3yVwZsaIiLUYqwLsffPrPASZqmAXzn090Ukw/formResponse';

const EMPTY = {
  nome: '',
  email: '',
  telefono: '',
  utente: '',
  tipoEvento: '',
  budget: '',
  messaggio: '',
  privacy: false,
};

const EVENT_TYPES = ['Festa di laurea', 'Compleanno', 'Diciottesimo', 'Altro'];

const fieldClass =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder-slate-400 ' +
  'focus:border-ink focus:outline-none focus:ring-2 focus:ring-gold';

// Modulo preventivo usato sia nel popup sia nelle sezioni delle pagine.
export default function QuoteForm({ preset = '', idPrefix = 'q', autoFocus = false, onClose }) {
  const [form, setForm] = useState({ ...EMPTY, tipoEvento: preset });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [message, setMessage] = useState('');
  const firstField = useRef(null);

  useEffect(() => {
    if (autoFocus) firstField.current?.focus();
  }, [autoFocus]);

  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setMessage('');

    if (!form.nome.trim()) return setMessage('Scrivi il tuo nome.');
    if (!form.telefono.trim() && !form.email.trim() && !form.utente.trim()) {
      return setMessage('Lasciaci almeno un contatto: telefono, email o Instagram.');
    }
    if (!form.privacy) return setMessage('Per inviare devi accettare la Privacy Policy.');

    setStatus('sending');
    try {
      const body = new FormData();
      body.append('entry.1293752853', form.nome);
      body.append('entry.1222330538', form.email);
      body.append('entry.996676258', form.telefono);
      body.append('entry.417819852', form.utente);
      body.append('entry.1185668983', form.tipoEvento);
      body.append('entry.984905371', form.budget);
      body.append('entry.811715166', form.messaggio);

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 8000);
      // no-cors: Google non restituisce una risposta leggibile, quindi l'unico errore
      // rilevabile è la rete assente o il timeout.
      await fetch(GOOGLE_FORM_URL, { method: 'POST', body, mode: 'no-cors', signal: controller.signal });
      clearTimeout(timer);

      setStatus('sent');
      setForm({ ...EMPTY, tipoEvento: preset });
    } catch {
      setStatus('error');
      setMessage('Non siamo riusciti a inviare la richiesta.');
    }
  }

  if (status === 'sent') {
    return (
      <div className="px-2 py-10 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/20 text-gold-deep">
          <Check className="h-7 w-7" aria-hidden="true" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-semibold text-ink">Richiesta inviata!</h3>
        <p className="mx-auto mt-2 max-w-sm text-slate-600">
          Grazie, ti ricontattiamo al più presto. Se hai fretta scrivici anche su WhatsApp.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={whatsappLink('Ciao! Ho appena inviato una richiesta di preventivo dal sito.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-6 font-semibold text-white hover:bg-ink-soft"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" /> Scrivici su WhatsApp
          </a>
          <button
            type="button"
            onClick={onClose || (() => setStatus('idle'))}
            className="min-h-[48px] rounded-full border border-slate-300 px-6 font-semibold text-ink hover:bg-black/5"
          >
            {onClose ? 'Chiudi' : 'Invia un’altra richiesta'}
          </button>
        </div>
      </div>
    );
  }

  const id = (n) => `${idPrefix}-${n}`;

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <div>
        <label htmlFor={id('nome')} className="mb-1.5 block text-sm font-semibold text-ink">
          Nome e cognome *
        </label>
        <input
          ref={firstField}
          id={id('nome')}
          name="nome"
          value={form.nome}
          onChange={set}
          autoComplete="name"
          placeholder="Mario Rossi"
          className={fieldClass}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={id('tel')} className="mb-1.5 block text-sm font-semibold text-ink">
            Telefono
          </label>
          <input
            id={id('tel')}
            name="telefono"
            type="tel"
            value={form.telefono}
            onChange={set}
            autoComplete="tel"
            placeholder="Il tuo numero"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor={id('ig')} className="mb-1.5 block text-sm font-semibold text-ink">
            Instagram
          </label>
          <input
            id={id('ig')}
            name="utente"
            value={form.utente}
            onChange={set}
            autoCapitalize="none"
            placeholder="@tuonome"
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor={id('mail')} className="mb-1.5 block text-sm font-semibold text-ink">
          Email
        </label>
        <input
          id={id('mail')}
          name="email"
          type="email"
          value={form.email}
          onChange={set}
          autoComplete="email"
          placeholder="mario.rossi@email.com"
          className={fieldClass}
        />
        <p className="mt-1.5 text-xs text-slate-500">Basta uno tra telefono, Instagram ed email.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={id('tipo')} className="mb-1.5 block text-sm font-semibold text-ink">
            Che festa è?
          </label>
          <select id={id('tipo')} name="tipoEvento" value={form.tipoEvento} onChange={set} className={fieldClass}>
            <option value="">Scegli…</option>
            {EVENT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={id('budget')} className="mb-1.5 block text-sm font-semibold text-ink">
            Budget indicativo
          </label>
          <input
            id={id('budget')}
            name="budget"
            value={form.budget}
            onChange={set}
            placeholder="Es. 1500 €"
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor={id('msg')} className="mb-1.5 block text-sm font-semibold text-ink">
          Raccontaci la festa
        </label>
        <textarea
          id={id('msg')}
          name="messaggio"
          rows={3}
          value={form.messaggio}
          onChange={set}
          placeholder="Data, numero di invitati, location, cosa ti serve…"
          className={`${fieldClass} resize-none`}
        />
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-700">
        <input
          type="checkbox"
          checked={form.privacy}
          onChange={(e) => setForm((f) => ({ ...f, privacy: e.target.checked }))}
          className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 accent-ink"
        />
        <span>
          Ho letto la{' '}
          <Link href="/privacy" target="_blank" className="font-semibold underline">
            Privacy Policy
          </Link>{' '}
          e acconsento al trattamento dei dati per essere ricontattato.
        </span>
      </label>

      {message && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
          {message}{' '}
          {status === 'error' && (
            <a
              href={whatsappLink('Ciao! Vorrei un preventivo per una festa.')}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Scrivici su WhatsApp
            </a>
          )}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gold px-6 font-semibold text-ink shadow-lg shadow-gold/30 transition hover:brightness-105 disabled:opacity-60"
      >
        <Send className="h-5 w-5" aria-hidden="true" />
        {status === 'sending' ? 'Invio in corso…' : 'Invia richiesta'}
      </button>
    </form>
  );
}
