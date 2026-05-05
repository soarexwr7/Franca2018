import { MessageCircle } from 'lucide-react';

/**
 * WhatsApp Button - MangoTech
 * Floating WhatsApp button on the left side
 */

export default function WhatsAppButton() {
  const whatsappNumber = '5521994467021';
  const whatsappMessage = 'Olá! Gostaria de solicitar uma consultoria com a MangoTech.';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed left-6 bottom-6 z-40 bg-gradient-to-r from-primary to-accent text-white p-4 rounded-full hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-110 animate-in fade-in slide-in-from-left-4"
      aria-label="WhatsApp"
      title="Fale conosco no WhatsApp"
    >
      <svg
        className="w-7 h-7"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.968 1.495c-1.532.918-2.823 2.365-3.612 4.05-.789 1.686-.989 3.545-.554 5.471.435 1.926 1.385 3.748 2.779 5.108 1.394 1.36 3.257 2.372 5.205 2.9.656.19 1.324.288 1.983.288.656 0 1.32-.099 1.975-.288 1.948-.528 3.811-1.54 5.205-2.9 1.394-1.36 2.344-3.182 2.779-5.108.435-1.926.235-3.785-.554-5.471-.789-1.686-2.08-3.132-3.612-4.05a9.87 9.87 0 00-4.968-1.495z" />
      </svg>
    </a>
  );
}
