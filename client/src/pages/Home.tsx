import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ServicesGrid from '@/components/ServicesGrid';
import ContactForm from '@/components/ContactForm';
import TechStack from '@/components/TechStack';
import CasesSection from '@/components/CasesSection';
import MangoAIChatbot from '@/components/MangoAIChatbot';
import Footer from '@/components/Footer';

/**
 * Home Page - MangoTech
 * Complete landing page with all sections
 * Design: Minimalist Corporate Contemporâneo
 */

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection />

        {/* Services Grid */}
        <ServicesGrid />

        {/* Contact Section */}
        <section className="py-20 px-4 bg-section-light">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">Tem um projeto em mente?</h2>
              <p className="text-lg text-foreground/70">Entre em contato com nossa equipe via email!</p>
            </div>
            <ContactForm />
          </div>
        </section>

        {/* Tech Stack */}
        <TechStack />

        {/* Cases Section */}
        <CasesSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* MangoAI Chatbot */}
      <MangoAIChatbot />
    </div>
  );
}
