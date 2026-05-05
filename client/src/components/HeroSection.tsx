import { ArrowRight } from 'lucide-react';

/**
 * Hero Section - MangoTech
 * Main landing section with CTA button
 * Design: Asymmetric layout with background image (70% left, 30% right)
 * Background: Deep blue with geometric elements
 */

export default function HeroSection() {
  const heroImage = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663521677179/H9gBymbNopQGh7QmfeXrWW/mangotech-hero-bg-YhC4u325BtJ2NCwAnjUEJi.webp';

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-white"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage: `url('${heroImage}')`,
        }}
      />

      {/* Content */}
      <div className="container relative z-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="flex flex-col gap-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-primary leading-tight">
                Transformação Digital e Informatização Corporativa
              </h1>
              <p className="text-lg text-foreground/80 leading-relaxed">
                Soluções completas em infraestrutura, cloud e automação para modernizar sua empresa.
                Confiabilidade, segurança e inovação em cada projeto.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary flex items-center justify-center gap-2 group">
                Solicitar Consultoria
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="btn-secondary">
                Saiba Mais
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-8 pt-8 border-t border-border">
              <div>
                <p className="text-2xl font-bold text-accent">500+</p>
                <p className="text-sm text-foreground/70">Projetos Realizados</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-accent">98%</p>
                <p className="text-sm text-foreground/70">Satisfação de Clientes</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-accent">15+</p>
                <p className="text-sm text-foreground/70">Anos de Experiência</p>
              </div>
            </div>
          </div>

          {/* Right Side - Visual Element */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-full h-96">
              <img
                src={heroImage}
                alt="Transformação Digital"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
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
  );
}
