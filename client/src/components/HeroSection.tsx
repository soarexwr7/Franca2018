import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLocation } from 'wouter';
import ConsultationModal from './ConsultationModal';

/**
 * Hero Section - MangoTech
 * Main landing section with centralized layout
 * Design: Dark theme with vibrant orange/red gradient
 */

export default function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [, navigate] = useLocation();

  const handleWhatsApp = () => {
    const whatsappNumber = '5521994467021';
    const whatsappMessage = 'Olá! Gostaria de solicitar uma consultoria com a MangoTech.';
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappLink, '_blank');
  };

  const handleKnowSolutions = () => {
    navigate('#services');
    setTimeout(() => {
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <>
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background py-20"
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/80 to-background/60" />

        {/* Content - Centered */}
        <div className="container relative z-10 text-center">
          <div className="max-w-4xl mx-auto space-y-8 fade-in-up">
            {/* Brand Name */}
            <div className="flex justify-center w-full px-2 sm:px-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl font-bold gradient-text text-center leading-tight max-w-full">
                Mango Tech
              </h1>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h2 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
                Transformando sua empresa através da <span className="gradient-text">tecnologia</span>
              </h2>
              <p className="text-lg text-foreground/80 leading-relaxed max-w-3xl mx-auto">
                Soluções completas em infraestrutura, cloud e automação para modernizar sua empresa.
                Confiabilidade, segurança e inovação em cada projeto.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <button
                onClick={handleWhatsApp}
                className="btn-primary flex items-center justify-center gap-2 group"
              >
                Solicitar Consultoria
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={handleKnowSolutions}
                className="btn-secondary"
              >
                Conhecer Soluções
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-12 pt-12 border-t border-border">
              <div className="text-center">
                <p className="text-3xl font-bold gradient-text">60+</p>
                <p className="text-sm text-foreground/70">Projetos Realizados</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold gradient-text">98%</p>
                <p className="text-sm text-foreground/70">Satisfação de Clientes</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold gradient-text">24/7</p>
                <p className="text-sm text-foreground/70">Suporte Especializado</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-primary rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Consultation Modal */}
      <ConsultationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
