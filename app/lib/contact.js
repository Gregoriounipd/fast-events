// Contatti usati in tutto il sito. Il prefisso internazionale (39) è obbligatorio per i link wa.me.
export const WHATSAPP_NUMBER = '393272567518';
export const PHONE_LABEL = '+39 327 256 7518';

export function whatsappLink(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
