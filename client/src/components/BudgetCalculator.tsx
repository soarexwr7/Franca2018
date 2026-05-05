import { useState } from 'react';
import { Mail, Send } from 'lucide-react';

/**
 * Budget Calculator - MangoTech
 * Interactive calculator to qualify leads
 * Design: Minimalist form with complexity visualization
 */

const serviceTypes = [
  { value: 'cloud', label: 'Cloud' },
  { value: 'networks', label: 'Redes' },
  { value: 'software', label: 'Software' },
  { value: 'databases', label: 'Bancos de Dados' },
  { value: 'automation', label: 'Automação' },
];

const companySizes = [
  { value: 'small', label: 'Pequena (1-50 pessoas)' },
  { value: 'medium', label: 'Média (51-500 pessoas)' },
  { value: 'large', label: 'Grande (500+ pessoas)' },
];

const urgencies = [
  { value: 'standard', label: 'Padrão (2-3 meses)' },
  { value: 'critical', label: 'Crítica (2-4 semanas)' },
];

// Complexity calculation matrix
const complexityMatrix: Record<string, Record<string, Record<string, number>>> = {
  cloud: { small: { standard: 3, critical: 5 }, medium: { standard: 5, critical: 7 }, large: { standard: 7, critical: 9 } },
  networks: { small: { standard: 2, critical: 4 }, medium: { standard: 4, critical: 6 }, large: { standard: 6, critical: 8 } },
  software: { small: { standard: 4, critical: 6 }, medium: { standard: 6, critical: 8 }, large: { standard: 8, critical: 10 } },
  databases: { small: { standard: 3, critical: 5 }, medium: { standard: 5, critical: 7 }, large: { standard: 7, critical: 9 } },
  automation: { small: { standard: 2, critical: 4 }, medium: { standard: 4, critical: 6 }, large: { standard: 6, critical: 8 } },
};

export default function BudgetCalculator() {
  const [serviceType, setServiceType] = useState('cloud');
  const [companySize, setCompanySize] = useState('small');
  const [urgency, setUrgency] = useState('standard');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const complexity = complexityMatrix[serviceType]?.[companySize]?.[urgency] || 5;
  const complexityPercentage = (complexity / 10) * 100;

   const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };
  return (
    <section id="calculator" className="py-20 bg-white">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image/Visual */}
          <div className="hidden lg:flex items-center justify-center">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663521677179/H9gBymbNopQGh7QmfeXrWW/mangotech-calculator-bg-RkzscJqnzYcWLXvEy83QV.webp"
              alt="Calculadora de Orçamento"
              className="w-full h-auto rounded-2xl shadow-lg"
            />
          </div>

          {/* Right - Calculator Form */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-primary mb-2">
                Calculadora de Orçamento
              </h2>
              <p className="text-lg text-foreground/70">
                Obtenha uma estimativa inicial do seu projeto
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Service Type */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">
                  Tipo de Serviço
                </label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  {serviceTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Company Size */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">
                  Porte da Empresa
                </label>
                <select
                  value={companySize}
                  onChange={(e) => setCompanySize(e.target.value)}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  {companySizes.map((size) => (
                    <option key={size.value} value={size.value}>
                      {size.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Urgency */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">
                  Urgência
                </label>
                <select
                  value={urgency}
                  onChange={(e) => setUrgency(e.target.value)}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  {urgencies.map((urg) => (
                    <option key={urg.value} value={urg.value}>
                      {urg.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Complexity Visualization */}
              <div className="bg-muted/50 rounded-lg p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-primary">Complexidade do Projeto</span>
                  <span className="text-2xl font-bold text-accent">{complexity}/10</span>
                </div>
                <div className="w-full bg-border rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-primary to-accent h-full transition-all duration-500"
                    style={{ width: `${complexityPercentage}%` }}
                  />
                </div>
                <p className="text-sm text-foreground/70">
                  {complexity <= 3 && 'Projeto de baixa complexidade'}
                  {complexity > 3 && complexity <= 6 && 'Projeto de complexidade média'}
                  {complexity > 6 && 'Projeto de alta complexidade'}
                </p>
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">
                  Seu E-mail
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 text-foreground/50" size={20} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu@email.com"
                    className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full btn-accent flex items-center justify-center gap-2 group"
              >
                Enviar para Análise Técnica
                <Send size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>

              {submitted && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-green-800 text-center">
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
