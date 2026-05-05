import { useRoute } from 'wouter';
import { ArrowLeft } from 'lucide-react';
import { useLocation } from 'wouter';

/**
 * Case Detail Page - MangoTech
 * Individual case study page with detailed information
 * Design: Dark theme with glassmorphism
 */

const caseDetails: Record<string, any> = {
  swiftlog: {
    company: 'SwiftLog',
    industry: 'Logística',
    year: 2023,
    duration: '4 meses',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663521677179/H9gBymbNopQGh7QmfeXrWW/mangotech-cases-bg-h7dWgjh8rMtJJLk9SfdQWh.webp',
    challenge: {
      title: 'Desafio',
      description: 'A SwiftLog enfrentava sérios problemas operacionais com seus processos manuais de rastreamento de entregas. Cada dia, centenas de pedidos eram processados manualmente, causando atrasos significativos e erros que impactavam a satisfação dos clientes. A empresa precisava de uma solução que modernizasse seus processos.',
      points: [
        'Processos 100% manuais e propensos a erros',
        'Falta de visibilidade em tempo real das entregas',
        'Baixa eficiência operacional',
        'Insatisfação dos clientes com atrasos',
      ],
    },
    solution: {
      title: 'Solução Implementada',
      description: 'Desenvolvemos um sistema integrado de rastreamento em tempo real com automação completa dos processos de logística, permitindo que a SwiftLog tivesse visibilidade total de suas operações.',
      points: [
        'Sistema de rastreamento GPS em tempo real',
        'Automação de processos de entrega',
        'Dashboard intuitivo para gerentes',
        'Integração com sistemas existentes',
        'Mobile app para motoristas',
      ],
    },
    results: {
      title: 'Resultados Alcançados',
      metrics: [
        { label: 'Redução no tempo de entrega', value: '45%' },
        { label: 'Precisão operacional', value: '98%' },
        { label: 'Aumento de satisfação', value: '+52%' },
        { label: 'Economia mensal', value: 'R$ 85k' },
      ],
    },
  },
  vanguarda: {
    company: 'Vanguarda',
    industry: 'Financeiro',
    year: 2023,
    duration: '6 meses',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663521677179/H9gBymbNopQGh7QmfeXrWW/mangotech-services-bg-J98D6i6Gt8eeuWay3DgLAb.webp',
    challenge: {
      title: 'Desafio',
      description: 'A Vanguarda operava com uma infraestrutura legada que comprometia tanto a segurança quanto a performance de seus sistemas. A empresa enfrentava gargalos de processamento e riscos de segurança que ameaçavam sua operação.',
      points: [
        'Infraestrutura legada e obsoleta',
        'Gargalos de performance',
        'Riscos de segurança críticos',
        'Falta de escalabilidade',
        'Custos operacionais elevados',
      ],
    },
    solution: {
      title: 'Solução Implementada',
      description: 'Realizamos uma migração completa para cloud com arquitetura de alta disponibilidade, implementando segurança em nível enterprise e escalabilidade automática.',
      points: [
        'Migração para AWS com redundância',
        'Arquitetura de alta disponibilidade',
        'Segurança nível enterprise',
        'Auto-scaling automático',
        'Backup e disaster recovery',
      ],
    },
    results: {
      title: 'Resultados Alcançados',
      metrics: [
        { label: 'Aumento de capacidade', value: '+300%' },
        { label: 'Tempo de uptime', value: '99.99%' },
        { label: 'Redução de custos', value: '40%' },
        { label: 'Tempo de resposta', value: '-60%' },
      ],
    },
  },
  techretail: {
    company: 'TechRetail',
    industry: 'Varejo',
    year: 2024,
    duration: '3 meses',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663521677179/H9gBymbNopQGh7QmfeXrWW/mangotech-calculator-bg-RkzscJqnzYcWLXvEy83QV.webp',
    challenge: {
      title: 'Desafio',
      description: 'A TechRetail operava com múltiplos sistemas de vendas desintegrados, causando inconsistências de dados e experiência ruim do cliente.',
      points: [
        'Múltiplos sistemas desintegrados',
        'Inconsistência de dados',
        'Experiência do cliente prejudicada',
        'Falta de visibilidade de estoque',
        'Processos manuais de reconciliação',
      ],
    },
    solution: {
      title: 'Solução Implementada',
      description: 'Desenvolvemos uma plataforma unificada com API robusta que integra todos os sistemas de vendas em um único dashboard em tempo real.',
      points: [
        'Plataforma unificada de vendas',
        'API robusta e escalável',
        'Dashboard em tempo real',
        'Sincronização automática de dados',
        'Relatórios avançados',
      ],
    },
    results: {
      title: 'Resultados Alcançados',
      metrics: [
        { label: 'Redução de tempo de sincronização', value: '85%' },
        { label: 'Satisfação do cliente', value: '+68%' },
        { label: 'Produtividade', value: '+45%' },
        { label: 'Erros de dados', value: '-92%' },
      ],
    },
  },
};

export default function CaseDetail() {
  const [, params] = useRoute('/case/:id');
  const [, navigate] = useLocation();
  const caseId = params?.id || '';
  const caseData = caseDetails[caseId];

  if (!caseData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Case não encontrado</h1>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Voltar para Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 glass-card border-b border-border">
        <div className="container h-20 flex items-center">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Voltar</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-16">
        {/* Hero Section */}
        <div className="mb-16 fade-in-up">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <h1 className="text-5xl font-bold text-foreground mb-4">
                {caseData.company}
              </h1>
              <p className="text-xl text-foreground/70 mb-6">{caseData.industry}</p>
              <div className="flex gap-8 text-foreground/70">
                <div>
                  <p className="text-sm uppercase tracking-wide text-primary">Ano</p>
                  <p className="text-lg font-semibold text-foreground">{caseData.year}</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-wide text-primary">Duração</p>
                  <p className="text-lg font-semibold text-foreground">{caseData.duration}</p>
                </div>
              </div>
            </div>
            <div className="h-96 rounded-2xl overflow-hidden shadow-2xl shadow-primary/30">
              <img
                src={caseData.image}
                alt={caseData.company}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Challenge Section */}
        <div className="mb-16 fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="glass-card p-8 border-border">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              {caseData.challenge.title}
            </h2>
            <p className="text-foreground/80 mb-6 leading-relaxed">
              {caseData.challenge.description}
            </p>
            <ul className="space-y-3">
              {caseData.challenge.points.map((point: string, i: number) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                  <span className="text-foreground/80">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Solution Section */}
        <div className="mb-16 fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="glass-card p-8 border-border border-primary/50">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              {caseData.solution.title}
            </h2>
            <p className="text-foreground/80 mb-6 leading-relaxed">
              {caseData.solution.description}
            </p>
            <ul className="space-y-3">
              {caseData.solution.points.map((point: string, i: number) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <span className="text-foreground/80">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Results Section */}
        <div className="fade-in-up" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-3xl font-bold text-foreground mb-8">
            {caseData.results.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {caseData.results.metrics.map((metric: any, i: number) => (
              <div key={i} className="glass-card p-6 border-border text-center">
                <p className="text-4xl font-bold gradient-text mb-2">
                  {metric.value}
                </p>
                <p className="text-sm text-foreground/70">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 glass-card p-8 border-border text-center">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Quer um resultado similar para sua empresa?
          </h3>
          <button
            onClick={() => navigate('/#calculator')}
            className="btn-primary"
          >
            Solicitar Consultoria
          </button>
        </div>
      </div>
    </div>
  );
}
