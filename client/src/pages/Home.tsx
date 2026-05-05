import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ServicesGrid from '@/components/ServicesGrid';
import BudgetCalculator from '@/components/BudgetCalculator';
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

        {/* Budget Calculator */}
        <BudgetCalculator />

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
