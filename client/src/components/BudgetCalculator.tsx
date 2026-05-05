import { useState } from 'react';
import { Send, Zap } from 'lucide-react';

/**
 * Budget Calculator - MangoTech
 * Interactive calculator with value and timeline estimation
 * Design: Modern glassmorphism with smooth animations
 */

const services = [
  { value: 'cloud', label: 'Cloud', multiplier: 1.5, icon: '☁️' },
  { value: 'networks', label: 'Redes', multiplier: 1.2, icon: '🌐' },
  { value: 'software', label: 'Software', multiplier: 2.0, icon: '💻' },
  { value: 'databases', label: 'Bancos de Dados', multiplier: 1.3, icon: '🗄️' },
  { value: 'automation', label: 'Automação', multiplier: 1.8, icon: '⚙️' },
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
    <section id="calculator" className="py-20 section-light relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-accent/10 to-primary/10 rounded-full blur-3xl -z-10" />

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="text-primary" size={28} />
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Calculadora de <span className="gradient-text">Orçamento</span>
            </h2>
          </div>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Obtenha uma estimativa em tempo real do seu projeto com nossa calculadora inteligente
          </p>
        </div>

        {/* Calculator - Centered */}
        <div className="max-w-3xl mx-auto fade-in-up">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Service Type */}
            <div className="glass-card p-6 border-border">
              <label className="block text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                <span className="text-xl">🎯</span> Escolha o Serviço
              </label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {services.map((service) => (
                  <button
                    key={service.value}
                    type="button"
                    onClick={() => setServiceType(service.value)}
                    className={`glass-card p-4 text-center transition-all duration-300 transform hover:scale-105 ${
                      serviceType === service.value
                        ? 'border-primary bg-gradient-to-br from-primary/30 to-accent/30 shadow-lg shadow-primary/20'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <p className="text-2xl mb-2">{service.icon}</p>
                    <p className="text-sm font-semibold text-foreground">{service.label}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Complexity */}
            <div className="glass-card p-6 border-border">
              <label className="block text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                <span className="text-xl">📊</span> Porte/Complexidade
              </label>
              <div className="grid grid-cols-3 gap-3">
                {complexities.map((comp) => (
                  <button
                    key={comp.value}
                    type="button"
                    onClick={() => setComplexity(comp.value)}
                    className={`glass-card p-4 text-center transition-all duration-300 transform hover:scale-105 ${
                      complexity === comp.value
                        ? 'border-primary bg-gradient-to-br from-primary/30 to-accent/30 shadow-lg shadow-primary/20'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <p className="text-sm font-semibold text-foreground">{comp.label}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Urgency */}
            <div className="glass-card p-6 border-border">
              <label className="block text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                <span className="text-xl">⏱️</span> Prazo Desejado
              </label>
              <div className="grid grid-cols-3 gap-3">
                {urgencies.map((urg) => (
                  <button
                    key={urg.value}
                    type="button"
                    onClick={() => setUrgency(urg.value)}
                    className={`glass-card p-4 text-center transition-all duration-300 transform hover:scale-105 ${
                      urgency === urg.value
                        ? 'border-primary bg-gradient-to-br from-primary/30 to-accent/30 shadow-lg shadow-primary/20'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <p className="text-sm font-semibold text-foreground">{urg.label}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Results */}
            <div className="glass-card p-8 border-primary/50 bg-gradient-to-br from-primary/10 to-accent/10 shadow-lg shadow-primary/20">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <p className="text-xs text-foreground/70 uppercase tracking-widest mb-2 font-bold">Investimento Estimado</p>
                  <p className="text-4xl font-bold gradient-text">R$ {totalPrice.toLocaleString()}</p>
                  <p className="text-xs text-foreground/60 mt-2">Valor base para o projeto</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-foreground/70 uppercase tracking-widest mb-2 font-bold">Prazo Estimado</p>
                  <p className="text-4xl font-bold gradient-text">{totalDays}-{maxDays} dias</p>
                  <p className="text-xs text-foreground/60 mt-2">Tempo de execução</p>
                </div>
              </div>
            </div>

            {/* Premium Form */}
            <div className="glass-card p-6 border-border space-y-4">
              <p className="text-sm font-semibold text-foreground flex items-center gap-2">
                <span className="text-xl">📋</span> Seus Dados
              </p>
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
                placeholder="00 00000-0000"
                className="premium-input w-full py-3 text-foreground placeholder-foreground/50"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full btn-accent flex items-center justify-center gap-2 group text-lg font-semibold py-4 hover:shadow-xl hover:shadow-accent/50"
            >
              Enviar Orçamento
              <Send size={22} className="group-hover:translate-x-1 transition-transform" />
            </button>

            {submitted && (
              <div className="glass-card border-primary/50 p-6 text-center bg-gradient-to-r from-primary/20 to-accent/20 animate-in fade-in">
                <p className="text-lg font-semibold gradient-text">
                  ✓ Dados enviados com sucesso!
                </p>
                <p className="text-foreground/70 mt-2">
                  Nossa equipe entrará em contato em breve.
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
