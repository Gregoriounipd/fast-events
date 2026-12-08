import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../lib/contact';

// Bottone WhatsApp sempre a portata di pollice (presente in tutte le pagine)
export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink('Ciao! Vorrei informazioni per organizzare una festa.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Scrivici su WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-105 sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-7 w-7" aria-hidden="true" />
    </a>
  );
}
