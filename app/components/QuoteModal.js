"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import QuoteForm from './QuoteForm';

const QuoteContext = createContext({ openQuote: () => {} });
export const useQuote = () => useContext(QuoteContext);

export function QuoteProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [preset, setPreset] = useState('');

  const openQuote = useCallback((tipoEvento = '') => {
    setPreset(tipoEvento);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);

  const value = useMemo(() => ({ openQuote }), [openQuote]);

  return (
    <QuoteContext.Provider value={value}>
      {children}
      {open && <QuoteDialog preset={preset} onClose={close} />}
    </QuoteContext.Provider>
  );
}

// Bottone riutilizzabile che apre il modulo preventivo in un popup
export function QuoteButton({ children, className = '', tipoEvento = '', onClick }) {
  const { openQuote } = useQuote();
  return (
    <button
      type="button"
      onClick={() => {
        onClick?.();
        openQuote(tipoEvento);
      }}
      className={className}
    >
      {children}
    </button>
  );
}

function QuoteDialog({ preset, onClose }) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-title"
        className="max-h-[94svh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-cream shadow-2xl sm:rounded-3xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-black/5 bg-cream px-5 py-4 sm:px-8 sm:py-5">
          <div>
            <h2 id="quote-title" className="font-display text-2xl font-semibold text-ink">
              Chiedi un preventivo
            </h2>
            <p className="mt-0.5 text-sm text-slate-600">Gratuito e senza impegno.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink hover:bg-black/5"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="px-5 py-6 sm:px-8">
          <QuoteForm preset={preset} idPrefix="dlg" autoFocus onClose={onClose} />
        </div>
      </div>
    </div>
  );
}
