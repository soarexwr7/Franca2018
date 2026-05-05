import { useState } from 'react';
import { Send, Zap } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { toast } from 'sonner';

/**
 * Budget Calculator - MangoTech
 * Interactive calculator with value and timeline estimation
 * Integrated with EmailJS for form submission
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

// Initialize EmailJS
emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '');

export default function BudgetCalculator() {
  const [serviceType, setServiceType] = useState('cloud');
  const [complexity, setComplexity] = useState('simple');
  const [urgency, setUrgency] = useState('standard');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Calculate values
  const basePrice = 1500;
  const baseDays = 7;

  const serviceMultiplier = services.find(s => s.value === serviceType)?.multiplier || 1;
  const serviceLabel = services.find(s => s.value === serviceType)?.label || '';
  const complexityMultiplier = complexities.find(c => c.value === complexity)?.multiplier || 1;
  const complexityLabel = complexities.find(c => c.value === complexity)?.label || '';
  const urgencyMultiplier = urgencies.find(u => u.value === urgency)?.multiplier || 1;
  const urgencyLabel = urgencies.find(u => u.value === urgency)?.label || '';

  const totalPrice = Math.round(basePrice * serviceMultiplier * complexityMultiplier);
  const totalDays = Math.round(baseDays * complexityMultiplier);
  const maxDays = totalDays + 5;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !company || !email || !whatsapp) {
      toast.error('Por favor, preencha todos os campos');
      return;
    }

    setIsLoading(true);

    try {
      const templateParams = {
        user_email: email,
        user_name: name,
        company: company,
        email: email,
        whatsapp: whatsapp,
        service_type: serviceLabel,
        complexity: complexityLabel,
        urgency: urgencyLabel,
        total_price: `R$ ${totalPrice.toLocaleString('pt-BR')}`,
        total_days: totalDays,
      };

      const response = await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
        templateParams
      );

      console.log('Email enviado com sucesso:', response);
      toast.success('Orçamento enviado com sucesso! Entraremos em contato em breve.');
      setName('');
      setCompany('');
      setEmail('');
      setWhatsapp('');
    } catch (error: any) {
      console.error('Erro ao enviar email:', error);
      toast.error(`Erro ao enviar orçamento: ${error?.text || error?.message || 'Tente novamente'}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="calculator" className="py-20 bg-background relative overflow-hidden">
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

        {/* Calculator Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Calculator Controls */}
          <div className="space-y-8">
            {/* Service Type */}
            <div className="space-y-4">
              <label className="text-lg font-semibold text-foreground">Tipo de Serviço</label>
              <div className="grid grid-cols-2 gap-3">
                {services.map((service) => (
                  <button
                    key={service.value}
                    onClick={() => setServiceType(service.value)}
                    className={`p-4 rounded-lg border-2 transition-all duration-300 text-center ${
                      serviceType === service.value
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="text-2xl mb-2">{service.icon}</div>
                    <div className="font-medium text-sm">{service.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Complexity */}
            <div className="space-y-4">
              <label className="text-lg font-semibold text-foreground">Complexidade</label>
              <div className="grid grid-cols-2 gap-3">
                {complexities.map((c) => (
                  <button
                    key={c.value}
                    onClick={() => setComplexity(c.value)}
                    className={`p-4 rounded-lg border-2 transition-all duration-300 text-center ${
                      complexity === c.value
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="font-medium text-sm">{c.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Urgency */}
            <div className="space-y-4">
              <label className="text-lg font-semibold text-foreground">Urgência</label>
              <div className="grid grid-cols-2 gap-3">
                {urgencies.map((u) => (
                  <button
                    key={u.value}
                    onClick={() => setUrgency(u.value)}
                    className={`p-4 rounded-lg border-2 transition-all duration-300 text-center ${
                      urgency === u.value
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="font-medium text-sm">{u.label}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Results and Form */}
          <div className="space-y-8">
            {/* Results Card */}
            <div className="glass-card p-8 border-border space-y-6">
              <h3 className="text-2xl font-bold text-foreground">Estimativa do Projeto</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-border">
                  <span className="text-foreground/70">Valor Base:</span>
                  <span className="text-2xl font-bold gradient-text">R$ {totalPrice.toLocaleString('pt-BR')}</span>
                </div>
                
                <div className="flex justify-between items-center pb-4 border-b border-border">
                  <span className="text-foreground/70">Prazo Estimado:</span>
                  <span className="text-2xl font-bold text-primary">{totalDays} - {maxDays} dias</span>
                </div>

                <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
                  <p className="text-sm text-foreground/70 mb-2">Configuração:</p>
                  <ul className="space-y-1 text-sm text-foreground">
                    <li>• Serviço: <span className="font-semibold">{serviceLabel}</span></li>
                    <li>• Complexidade: <span className="font-semibold">{complexityLabel}</span></li>
                    <li>• Urgência: <span className="font-semibold">{urgencyLabel}</span></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="glass-card p-8 border-border space-y-4">
              <h3 className="text-xl font-bold text-foreground mb-6">Solicitar Orçamento</h3>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Nome</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome"
                  className="w-full premium-input px-4 py-2 bg-input text-foreground placeholder-foreground/50"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Empresa</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Nome da empresa"
                  className="w-full premium-input px-4 py-2 bg-input text-foreground placeholder-foreground/50"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full premium-input px-4 py-2 bg-input text-foreground placeholder-foreground/50"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">WhatsApp</label>
                <input
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="(21) 99446-7021"
                  className="w-full premium-input px-4 py-2 bg-input text-foreground placeholder-foreground/50"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Enviando...' : 'Enviar Orçamento'}
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
