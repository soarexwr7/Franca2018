import { useState } from 'react';
import { X, Send } from 'lucide-react';

/**
 * Consultation Modal - MangoTech
 * Modal form for consultation requests
 * Design: Glassmorphism with gradient accents
 */

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.company && formData.email && formData.phone) {
      setSubmitted(true);
      setTimeout(() => {
        setFormData({ name: '', company: '', email: '', phone: '' });
        setSubmitted(false);
        onClose();
      }, 2000);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="glass-card border-border w-full max-w-md mx-4 p-8 rounded-2xl relative animate-in fade-in scale-95 duration-300">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-muted rounded-lg transition-colors"
        >
          <X size={24} className="text-foreground" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Solicitar <span className="gradient-text">Consultoria</span>
          </h2>
          <p className="text-foreground/70">
            Preencha seus dados e nossa equipe entrará em contato em breve
          </p>
        </div>

        {/* Form */}
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Nome Completo
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Seu nome"
                className="premium-input w-full py-3 text-foreground placeholder-foreground/50"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Nome da Empresa
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Sua empresa"
                className="premium-input w-full py-3 text-foreground placeholder-foreground/50"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                E-mail
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="seu@email.com"
                className="premium-input w-full py-3 text-foreground placeholder-foreground/50"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Número de Telefone
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="00 00000-0000"
                className="premium-input w-full py-3 text-foreground placeholder-foreground/50"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full btn-primary flex items-center justify-center gap-2 group mt-6"
            >
              Enviar Solicitação
              <Send size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">✓</span>
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">Enviado com Sucesso!</h3>
            <p className="text-foreground/70">
              Obrigado! Nossa equipe entrará em contato em breve.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
