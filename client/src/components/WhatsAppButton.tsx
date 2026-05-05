import { MessageCircle } from 'lucide-react';

/**
 * WhatsApp Button - MangoTech
 * Floating WhatsApp button on the left side
 */

export default function WhatsAppButton() {
  const whatsappNumber = '5511999999999'; // Replace with actual number
  const whatsappMessage = 'Olá! Gostaria de solicitar uma consultoria com a MangoTech.';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed left-6 bottom-6 z-40 bg-gradient-to-r from-primary to-accent text-white p-4 rounded-full hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-110 animate-in fade-in slide-in-from-left-4"
      aria-label="WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  );
}
