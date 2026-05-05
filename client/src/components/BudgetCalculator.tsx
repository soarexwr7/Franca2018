import { useState } from 'react';
import { Send } from 'lucide-react';

/**
 * Budget Calculator - MangoTech
 * Interactive calculator with value and timeline estimation
 * Design: Glassmorphism with gradient accents
 */

const services = [
  { value: 'cloud', label: 'Cloud', multiplier: 1.5 },
  { value: 'networks', label: 'Redes', multiplier: 1.2 },
  { value: 'software', label: 'Software', multiplier: 2.0 },
  { value: 'databases', label: 'Bancos de Dados', multiplier: 1.3 },
  { value: 'automation', label: 'Automação', multiplier: 1.8 },
];

const complexities = [
  { value: 'simple', label: 'Simples', multiplier: 0.8 },
  { value: 'intermediate', label: 'Intermediário', multiplier: 1.2 },
  { value: 'advanced', label: 'Avançado/Corporativo', multiplier: 2.0 },
];

const urgencies = [
  { value: 'flexible', label: 'Flexível', multiplier: 1.0 },
  { value: 'standard', label: 'Padrão', multiplier: 1.3 },
  { value: 'urgent', label: 'Urgente', multiplier: 1.8 },
];

export default function BudgetCalculator() {
  const [serviceType, setServiceType] = useState('cloud');
  const [complexity, setComplexity] = useState('simple');
  const [urgency, setUrgency] = useState('standard');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Calculate values
  const basePrice = 1500;
  const baseDays = 7;

  const serviceMultiplier = services.find(s => s.value === serviceType)?.multiplier || 1;
  const complexityMultiplier = complexities.find(c => c.value === complexity)?.multiplier || 1;
  const urgencyMultiplier = urgencies.find(u => u.value === urgency)?.multiplier || 1;

  const totalPrice = Math.round(basePrice * serviceMultiplier * complexityMultiplier);
  const totalDays = Math.round(baseDays * complexityMultiplier);
  const maxDays = totalDays + 5;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && company && whatsapp) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setName('');
        setCompany('');
        setWhatsapp('');
      }, 3000);
    }
  };

  return (
    <section id="calculator" className="py-20 bg-background">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="hidden lg:flex items-center justify-center fade-in-up">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663521677179/H9gBymbNopQGh7QmfeXrWW/mangotech-calculator-bg-RkzscJqnzYcWLXvEy83QV.webp"
              alt="Calculadora de Orçamento"
              className="w-full h-auto rounded-2xl shadow-2xl shadow-primary/30"
            />
          </div>

          {/* Right - Calculator Form */}
          <div className="space-y-8 fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-2">
                Calculadora de <span className="gradient-text">Orçamento</span>
              </h2>
              <p className="text-lg text-foreground/70">
                Obtenha uma estimativa em tempo real do seu projeto
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Service Type */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  Escolha o Serviço
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {services.map((service) => (
                    <button
                      key={service.value}
                      type="button"
                      onClick={() => setServiceType(service.value)}
                      className={`glass-card p-3 text-center transition-all ${
                        serviceType === service.value
                          ? 'border-primary bg-gradient-to-br from-primary/20 to-accent/20'
                          : 'border-border'
                      }`}
                    >
                      <p className="text-sm font-semibold text-foreground">{service.label}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Complexity */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  Porte/Complexidade
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {complexities.map((comp) => (
                    <button
                      key={comp.value}
                      type="button"
                      onClick={() => setComplexity(comp.value)}
                      className={`glass-card p-3 text-center transition-all ${
                        complexity === comp.value
                          ? 'border-primary bg-gradient-to-br from-primary/20 to-accent/20'
                          : 'border-border'
                      }`}
                    >
                      <p className="text-sm font-semibold text-foreground">{comp.label}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Urgency */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  Prazo Desejado
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {urgencies.map((urg) => (
                    <button
                      key={urg.value}
                      type="button"
                      onClick={() => setUrgency(urg.value)}
                      className={`glass-card p-3 text-center transition-all ${
                        urgency === urg.value
                          ? 'border-primary bg-gradient-to-br from-primary/20 to-accent/20'
                          : 'border-border'
                      }`}
                    >
                      <p className="text-sm font-semibold text-foreground">{urg.label}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Results */}
              <div className="glass-card p-6 space-y-4 border-primary/50">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-foreground/70 uppercase tracking-wide mb-1">Investimento Estimado</p>
                    <p className="text-3xl font-bold gradient-text">R$ {totalPrice.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-foreground/70 uppercase tracking-wide mb-1">Prazo Estimado</p>
                    <p className="text-3xl font-bold gradient-text">{totalDays}-{maxDays} dias</p>
                  </div>
                </div>
              </div>

              {/* Premium Form */}
              <div className="space-y-4 pt-4 border-t border-border">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu Nome"
                  className="premium-input w-full py-3 text-foreground placeholder-foreground/50"
                  required
                />
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Sua Empresa"
                  className="premium-input w-full py-3 text-foreground placeholder-foreground/50"
                  required
                />
                <input
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="21 99446-7021"
                  className="premium-input w-full py-3 text-foreground placeholder-foreground/50"
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full btn-accent flex items-center justify-center gap-2 group"
              >
                Enviar Orçamento
                <Send size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>

              {submitted && (
                <div className="glass-card border-primary/50 p-4 text-center text-primary">
                  ✓ Dados enviados com sucesso! Nossa equipe entrará em contato em breve.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
