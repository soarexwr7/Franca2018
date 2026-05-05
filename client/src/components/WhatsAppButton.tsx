import { Phone } from 'lucide-react';

/**
 * WhatsApp Button - MangoTech
 * Floating WhatsApp button on the left side with phone icon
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
      <Phone size={28} className="text-white" />
    </a>
  );
}
