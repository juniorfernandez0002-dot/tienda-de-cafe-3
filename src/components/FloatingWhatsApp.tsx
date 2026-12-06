import { BrandIcon } from './BrandIcons';

export function FloatingWhatsApp() {
  const href = `https://wa.me/51999888777?text=${encodeURIComponent(
    'Hola CHAMAYO, quiero hacer una consulta sobre sus cafés y chocolates.'
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chatear por WhatsApp"
      title="Pedir o consultar por WhatsApp"
      className="fixed bottom-5 right-5 z-[60] w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1DA851] text-white shadow-[0_10px_25px_rgba(37,211,102,0.45)] flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
    >
      <BrandIcon name="WhatsApp" size={28} color="#FFFFFF" />
    </a>
  );
}
