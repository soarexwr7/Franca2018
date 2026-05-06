import { useState } from 'react';
import { ChevronRight, ChevronLeft, Send, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { toast } from 'sonner';

// Initialize EmailJS
emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '');

/**
 * ProjectDiagnosticCalculator - MangoTech
 * Ferramenta inteligente de diagnóstico de projetos
 * Gera faixas de estimativa, classifica complexidade e coleta dados para leads
 */

interface ProjectData {
  projectType: string;
  pages: string;
  hasLogin: boolean;
  integrations: string[];
  design: string;
  timeline: string;
  clientName: string;
  clientEmail: string;
  clientCompany: string;
  clientPhone: string;
  additionalInfo: string;
}

interface EstimateRange {
  minValue: number;
  maxValue: number;
  minDays: number;
  maxDays: number;
  complexity: 'Simples' | 'Médio' | 'Complexo';
  complexityEmoji: string;
}

const projectDiagnostic = {
  // Calcular estimativa baseada nas respostas
  calculateEstimate(data: ProjectData): EstimateRange {
    let baseValue = 0;
    let baseDays = 0;
    let complexity = 0;

    // Tipo de projeto
    const projectTypeValues: Record<string, { value: number; days: number; complexity: number }> = {
      'landing-page': { value: 2000, days: 7, complexity: 1 },
      'site-institucional': { value: 3000, days: 10, complexity: 1.5 },
      'ecommerce': { value: 8000, days: 30, complexity: 3 },
      'sistema-web': { value: 10000, days: 40, complexity: 3.5 },
      'outro': { value: 5000, days: 20, complexity: 2 },
    };

    const projectType = projectTypeValues[data.projectType] || projectTypeValues['outro'];
    baseValue = projectType.value;
    baseDays = projectType.days;
    complexity = projectType.complexity;

    // Quantidade de páginas
    const pagesMultiplier: Record<string, number> = {
      '1-3': 0.5,
      '4-8': 1,
      '9-15': 1.5,
      '15+': 2.5,
    };
    const pageMultiplier = pagesMultiplier[data.pages] || 1;
    baseValue *= pageMultiplier;
    baseDays *= pageMultiplier;
    complexity *= pageMultiplier;

    // Login/área restrita
    if (data.hasLogin) {
      baseValue *= 1.3;
      baseDays *= 1.2;
      complexity += 0.5;
    }

    // Integrações
    complexity += data.integrations.length * 0.5;
    baseValue += data.integrations.length * 1500;
    baseDays += data.integrations.length * 5;

    // Design
    const designMultiplier: Record<string, number> = {
      'simples': 1,
      'personalizado': 1.5,
      'alto-padrao': 2.2,
    };
    const designMult = designMultiplier[data.design] || 1;
    baseValue *= designMult;
    baseDays *= designMult;
    complexity *= designMult;

    // Timeline (urgência)
    let timelineMultiplier = 1;
    if (data.timeline === 'urgente') {
      timelineMultiplier = 1.4;
    } else if (data.timeline === 'sem-pressa') {
      timelineMultiplier = 0.8;
    }

    // Calcular faixas
    const minValue = Math.round(baseValue * 0.8);
    const maxValue = Math.round(baseValue * 1.3);
    const minDays = Math.round(baseDays * 0.7 * timelineMultiplier);
    const maxDays = Math.round(baseDays * 1.2 * timelineMultiplier);

    // Classificar complexidade
    let complexityLevel: 'Simples' | 'Médio' | 'Complexo' = 'Simples';
    let complexityEmoji = '🟢';
    
    if (complexity > 3) {
      complexityLevel = 'Complexo';
      complexityEmoji = '🔴';
    } else if (complexity > 1.5) {
      complexityLevel = 'Médio';
      complexityEmoji = '🟡';
    }

    return {
      minValue,
      maxValue,
      minDays,
      maxDays,
      complexity: complexityLevel,
      complexityEmoji,
    };
  },

  // Gerar perguntas inteligentes adicionais baseadas nas respostas
  generateFollowUpQuestions(data: ProjectData): string[] {
    const questions: string[] = [];

    if (data.projectType === 'ecommerce') {
      questions.push('Você já tem um gateway de pagamento definido?');
    }

    if (data.integrations.includes('api')) {
      questions.push('Quais APIs você precisa integrar?');
    }

    if (data.design === 'alto-padrao') {
      questions.push('Você tem referências de design que gostaria de compartilhar?');
    }

    if (data.timeline === 'urgente') {
      questions.push('Qual é a data limite para o projeto?');
    }

    return questions.slice(0, 3);
  },
};

export default function ProjectDiagnosticCalculator() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<ProjectData>({
    projectType: '',
    pages: '',
    hasLogin: false,
    integrations: [],
    design: '',
    timeline: '',
    clientName: '',
    clientEmail: '',
    clientCompany: '',
    clientPhone: '',
    additionalInfo: '',
  });
  const [estimate, setEstimate] = useState<EstimateRange | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isSendingEmail, setIsSendingEmail] = useState(false);

  const steps = [
    {
      title: 'Tipo de Projeto',
      description: 'Qual tipo de projeto você está pensando?',
      type: 'select',
      options: [
        { value: 'landing-page', label: 'Landing Page' },
        { value: 'site-institucional', label: 'Site Institucional' },
        { value: 'ecommerce', label: 'E-commerce' },
        { value: 'sistema-web', label: 'Sistema Web' },
        { value: 'outro', label: 'Outro' },
      ],
      key: 'projectType',
    },
    {
      title: 'Escopo do Projeto',
      description: 'Quantas páginas ou funcionalidades?',
      type: 'select',
      options: [
        { value: '1-3', label: '1-3 páginas' },
        { value: '4-8', label: '4-8 páginas' },
        { value: '9-15', label: '9-15 páginas' },
        { value: '15+', label: 'Mais de 15 páginas' },
      ],
      key: 'pages',
    },
    {
      title: 'Funcionalidades',
      description: 'Seu projeto precisa de:',
      type: 'checkbox',
      options: [
        { value: 'login', label: 'Área de login/restrita' },
        { value: 'api', label: 'Integração com APIs' },
        { value: 'pagamento', label: 'Gateway de pagamento' },
        { value: 'banco-dados', label: 'Banco de dados complexo' },
      ],
      key: 'integrations',
    },
    {
      title: 'Design',
      description: 'Qual nível de design você deseja?',
      type: 'select',
      options: [
        { value: 'simples', label: 'Simples e funcional' },
        { value: 'personalizado', label: 'Personalizado' },
        { value: 'alto-padrao', label: 'Alto padrão (UI/UX avançado)' },
      ],
      key: 'design',
    },
    {
      title: 'Timeline',
      description: 'Qual é sua urgência?',
      type: 'select',
      options: [
        { value: 'urgente', label: 'Urgente (2-4 semanas)' },
        { value: 'normal', label: 'Normal (1-3 meses)' },
        { value: 'sem-pressa', label: 'Sem pressa (3+ meses)' },
      ],
      key: 'timeline',
    },
    {
      title: 'Seus Dados',
      description: 'Para gerar o diagnóstico, precisamos de seus dados:',
      type: 'form',
      fields: [
        { name: 'clientName', label: 'Nome completo', type: 'text', required: true },
        { name: 'clientEmail', label: 'Email', type: 'email', required: true },
        { name: 'clientCompany', label: 'Empresa', type: 'text', required: true },
        { name: 'clientPhone', label: 'Telefone', type: 'tel', required: true },
      ],
    },
  ];

  const currentStep = steps[step];
  const progress = ((step + 1) / steps.length) * 100;

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      // Calcular estimativa final
      const finalEstimate = projectDiagnostic.calculateEstimate(data);
      setEstimate(finalEstimate);
      setShowResult(true);
    }
  };

  const handlePrevious = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const handleSelectChange = (value: string, key: string) => {
    setData({ ...data, [key]: value });
  };

  const handleCheckboxChange = (value: string) => {
    const integrations = data.integrations.includes(value)
      ? data.integrations.filter((i) => i !== value)
      : [...data.integrations, value];
    setData({ ...data, integrations });
  };

  const handleFormChange = (field: string, value: string) => {
    setData({ ...data, [field]: value });
  };

  const isStepValid = () => {
    if (currentStep.type === 'select' && currentStep.key === 'projectType') {
      return data.projectType !== '';
    }
    if (currentStep.type === 'select' && currentStep.key === 'pages') {
      return data.pages !== '';
    }
    if (currentStep.type === 'select' && currentStep.key === 'design') {
      return data.design !== '';
    }
    if (currentStep.type === 'select' && currentStep.key === 'timeline') {
      return data.timeline !== '';
    }
    if (currentStep.type === 'form') {
      return (
        data.clientName.trim() !== '' &&
        data.clientEmail.trim() !== '' &&
        data.clientCompany.trim() !== '' &&
        data.clientPhone.trim() !== ''
      );
    }
    return true;
  };

  if (showResult && estimate) {
    return (
      <div className="w-full max-w-2xl mx-auto">
        {/* Result Card */}
        <div className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-slate-900/50 dark:to-slate-800/50 rounded-3xl p-8 border border-orange-200/50 dark:border-orange-500/20">
          {/* Complexity Badge */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="text-4xl">{estimate.complexityEmoji}</span>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Nível de Complexidade</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{estimate.complexity}</p>
            </div>
          </div>

          {/* Estimates */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Value Range */}
            <div className="bg-white/60 dark:bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/40">
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Faixa de Investimento</p>
              <p className="text-lg font-bold text-orange-600 dark:text-orange-400">
                R$ {(estimate.minValue / 1000).toFixed(1)}k - R$ {(estimate.maxValue / 1000).toFixed(1)}k
              </p>
            </div>

            {/* Timeline Range */}
            <div className="bg-white/60 dark:bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/40">
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Prazo Estimado</p>
              <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                {estimate.minDays} - {estimate.maxDays} dias
              </p>
            </div>
          </div>

          {/* Warning */}
          <div className="bg-yellow-50 dark:bg-yellow-500/10 border border-yellow-200 dark:border-yellow-500/30 rounded-xl p-4 mb-6 flex gap-3">
            <AlertCircle size={20} className="text-yellow-600 dark:text-yellow-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-yellow-900 dark:text-yellow-200">Aviso Importante</p>
              <p className="text-xs text-yellow-800 dark:text-yellow-300 mt-1">
                Esta é apenas uma estimativa inicial. O valor e prazo podem variar após uma análise detalhada com nossa equipe especializada.
              </p>
            </div>
          </div>

          {/* Project Summary */}
          <div className="bg-white/40 dark:bg-white/5 backdrop-blur-md rounded-2xl p-4 mb-6 border border-white/40">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Resumo do Projeto</h4>
            <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
              <p><span className="font-semibold">Tipo:</span> {data.projectType}</p>
              <p><span className="font-semibold">Escopo:</span> {data.pages}</p>
              <p><span className="font-semibold">Design:</span> {data.design}</p>
              <p><span className="font-semibold">Timeline:</span> {data.timeline}</p>
            </div>
          </div>

          {/* CTA */}
          <div className="space-y-3">
            <p className="text-center text-sm text-gray-600 dark:text-gray-400">
              Quer uma estimativa mais precisa? Entre em contato com nossa equipe especializada!
            </p>
            <button
              onClick={async () => {
                setIsSendingEmail(true);
                try {
                  await emailjs.send(
                    import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
                    import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
                    {
                      user_email: data.clientEmail,
                      user_name: data.clientName,
                      client_company: data.clientCompany,
                      client_whatsapp: data.clientPhone,
                      service_type: data.projectType,
                      complexity: estimate?.complexity,
                      urgency: data.timeline,
                      total_price: `R$ ${(estimate?.minValue || 0) / 1000}k - R$ ${(estimate?.maxValue || 0) / 1000}k`,
                      total_days: `${estimate?.minDays} - ${estimate?.maxDays} dias`,
                    }
                  );
                  toast.success('Diagnóstico enviado! Entraremos em contato em breve.');
                  setTimeout(() => {
                    window.location.href = 'https://wa.me/5521994467021?text=Olá, realizei o diagnóstico de projeto no site e gostaria de uma estimativa mais precisa.';
                  }, 1000);
                } catch (error) {
                  toast.error('Erro ao enviar diagnóstico. Tente novamente.');
                } finally {
                  setIsSendingEmail(false);
                }
              }}
              disabled={isSendingEmail}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 disabled:from-gray-400 disabled:to-gray-400 text-white font-semibold py-3 rounded-xl transition-all shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 flex items-center justify-center gap-2 disabled:cursor-not-allowed"
            >
              <Send size={18} />
              {isSendingEmail ? 'Enviando...' : 'Conversar com Especialista'}
            </button>
            <button
              onClick={() => {
                setStep(0);
                setData({
                  projectType: '',
                  pages: '',
                  hasLogin: false,
                  integrations: [],
                  design: '',
                  timeline: '',
                  clientName: '',
                  clientEmail: '',
                  clientCompany: '',
                  clientPhone: '',
                  additionalInfo: '',
                });
                setShowResult(false);
              }}
              className="w-full bg-white/40 dark:bg-white/10 hover:bg-white/60 dark:hover:bg-white/20 text-gray-900 dark:text-white font-semibold py-3 rounded-xl transition-all border border-white/40 backdrop-blur-md"
            >
              Fazer Novo Diagnóstico
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{currentStep.title}</h2>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {step + 1} de {steps.length}
          </span>
        </div>
        <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-white/50 dark:bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/40 mb-6">
        <p className="text-gray-700 dark:text-gray-300 mb-6">{currentStep.description}</p>

        {/* Select Options */}
        {currentStep.type === 'select' && (
          <div className="space-y-3">
            {currentStep.options?.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSelectChange(option.value, currentStep.key || '')}
                className={`w-full p-4 rounded-xl border-2 transition-all text-left font-medium ${
                  data[currentStep.key as keyof ProjectData] === option.value
                    ? 'border-orange-500 bg-orange-50 dark:bg-orange-500/20 text-orange-900 dark:text-orange-200'
                    : 'border-gray-200 dark:border-gray-700 bg-white/30 dark:bg-white/5 text-gray-900 dark:text-white hover:border-orange-300 dark:hover:border-orange-500/50'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}

        {/* Checkbox Options */}
        {currentStep.type === 'checkbox' && (
          <div className="space-y-3">
            {currentStep.options?.map((option) => (
              <label
                key={option.value}
                className="flex items-center p-4 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white/30 dark:bg-white/5 cursor-pointer hover:border-orange-300 dark:hover:border-orange-500/50 transition-all"
              >
                <input
                  type="checkbox"
                  checked={data.integrations.includes(option.value)}
                  onChange={() => handleCheckboxChange(option.value)}
                  className="w-5 h-5 rounded accent-orange-500"
                />
                <span className="ml-3 font-medium text-gray-900 dark:text-white">{option.label}</span>
              </label>
            ))}
          </div>
        )}

        {/* Form Fields */}
        {currentStep.type === 'form' && (
          <div className="space-y-4">
            {currentStep.fields?.map((field) => (
              <div key={field.name}>
                <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                  {field.label}
                  {field.required && <span className="text-red-500">*</span>}
                </label>
                <input
                  type={field.type}
                  value={(data[field.name as keyof ProjectData] as string) || ''}
                  onChange={(e) => handleFormChange(field.name, e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white/30 dark:bg-white/5 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
                  placeholder={`Digite seu ${field.label.toLowerCase()}`}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-4">
        <button
          onClick={handlePrevious}
          disabled={step === 0}
          className="flex-1 py-3 px-4 rounded-xl border-2 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white font-semibold hover:border-orange-300 dark:hover:border-orange-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
        >
          <ChevronLeft size={20} />
          Anterior
        </button>
        <button
          onClick={handleNext}
          disabled={!isStepValid()}
          className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50"
        >
          {step === steps.length - 1 ? (
            <>
              <Send size={20} />
              Gerar Diagnóstico
            </>
          ) : (
            <>
              Próximo
              <ChevronRight size={20} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
