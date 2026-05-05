import { ArrowRight } from 'lucide-react';
import { useLocation } from 'wouter';

/**
 * Cases Section - MangoTech
 * Showcase of case studies with company logos
 * Design: Glassmorphism cards with gradient accents
 */

const cases = [
  {
    id: 'swiftlog',
    company: 'SwiftLog',
    industry: 'Logística',
    challenge: 'Processos manuais causavam atrasos e erros nas entregas',
    solution: 'Implementamos sistema de rastreamento em tempo real com automação de processos',
    result: 'Redução de 45% no tempo de entrega e 98% de precisão operacional',
    logo: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663521677179/H9gBymbNopQGh7QmfeXrWW/swiftlog-logo-3NiaRVbbiE4fSdVpjFg8Nd.webp',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663521677179/H9gBymbNopQGh7QmfeXrWW/mangotech-cases-bg-h7dWgjh8rMtJJLk9SfdQWh.webp',
  },
  {
    id: 'vanguarda',
    company: 'Vanguarda',
    industry: 'Financeiro',
    challenge: 'Infraestrutura legada comprometia segurança e performance',
    solution: 'Migração completa para cloud com arquitetura de alta disponibilidade',
    result: 'Aumento de 300% em capacidade de processamento com segurança nível enterprise',
    logo: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663521677179/H9gBymbNopQGh7QmfeXrWW/vanguarda-logo-4dki23QquGMS85RBNBUGSJ.webp',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663521677179/H9gBymbNopQGh7QmfeXrWW/mangotech-services-bg-J98D6i6Gt8eeuWay3DgLAb.webp',
  },
  {
    id: 'techretail',
    company: 'TechRetail',
    industry: 'Varejo',
    challenge: 'Necessidade de integração entre múltiplos sistemas de vendas',
    solution: 'Desenvolvemos plataforma unificada com API robusta e dashboard em tempo real',
    result: '85% redução em tempo de sincronização de dados e melhor experiência do cliente',
    logo: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663521677179/H9gBymbNopQGh7QmfeXrWW/techretail-logo-YBCdY2oVVHgVPfhoYcSZ7P.webp',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663521677179/H9gBymbNopQGh7QmfeXrWW/techretail-case-image-bYn8JVWMW2VgBUhK8Y44yJ.webp',
  },
];

export default function CasesSection() {
  const [, navigate] = useLocation();

  return (
    <section id="cases" className="py-20 section-orange">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Estudos de <span className="gradient-text">Caso</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Conheça como transformamos empresas através de soluções tecnológicas inovadoras
          </p>
        </div>

        {/* Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cases.map((caseItem, index) => (
            <div
              key={caseItem.id}
              className="glass-card card-hover overflow-hidden border-border fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={caseItem.image}
                  alt={caseItem.company}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                {/* Logo and Company Info */}
                <div className="flex items-center gap-4">
                  <img
                    src={caseItem.logo}
                    alt={caseItem.company}
                    className="w-16 h-16 object-contain"
                  />
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{caseItem.company}</h3>
                    <p className="text-sm text-foreground/80">{caseItem.industry}</p>
                  </div>
                </div>

                {/* Challenge */}
                <div>
                  <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-1">
                    Desafio
                  </p>
                  <p className="text-sm text-foreground/80">{caseItem.challenge}</p>
                </div>

                {/* Solution */}
                <div>
                  <p className="text-xs font-semibold gradient-text uppercase tracking-wide mb-1">
                    Solução
                  </p>
                  <p className="text-sm text-foreground/80">{caseItem.solution}</p>
                </div>

                {/* Result */}
                <div className="glass-card p-4 border-primary/50">
                  <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-1">
                    Resultado
                  </p>
                  <p className="text-sm font-semibold gradient-text">{caseItem.result}</p>
                </div>

                {/* CTA */}
                <button
                  onClick={() => navigate(`/case/${caseItem.id}`)}
                  className="w-full flex items-center justify-center gap-2 text-primary hover:text-accent transition-colors font-semibold pt-4 border-t border-border"
                >
                  Saiba Mais
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
