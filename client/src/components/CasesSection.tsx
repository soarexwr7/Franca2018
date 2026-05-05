import { ArrowRight } from 'lucide-react';

/**
 * Cases Section - MangoTech
 * Showcase of fictional case studies
 * Design: Cards with hover effects and accent colors
 */

const cases = [
  {
    id: 1,
    company: 'SwiftLog',
    industry: 'Logística',
    challenge: 'Processos manuais causavam atrasos e erros nas entregas',
    solution: 'Implementamos sistema de rastreamento em tempo real com automação de processos',
    result: 'Redução de 45% no tempo de entrega e 98% de precisão operacional',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663521677179/H9gBymbNopQGh7QmfeXrWW/mangotech-cases-bg-h7dWgjh8rMtJJLk9SfdQWh.webp',
  },
  {
    id: 2,
    company: 'Vanguarda',
    industry: 'Financeiro',
    challenge: 'Infraestrutura legada comprometia segurança e performance',
    solution: 'Migração completa para cloud com arquitetura de alta disponibilidade',
    result: 'Aumento de 300% em capacidade de processamento com segurança nível enterprise',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663521677179/H9gBymbNopQGh7QmfeXrWW/mangotech-services-bg-J98D6i6Gt8eeuWay3DgLAb.webp',
  },
  {
    id: 3,
    company: 'TechRetail',
    industry: 'Varejo',
    challenge: 'Necessidade de integração entre múltiplos sistemas de vendas',
    solution: 'Desenvolvemos plataforma unificada com API robusta e dashboard em tempo real',
    result: '85% redução em tempo de sincronização de dados e melhor experiência do cliente',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663521677179/H9gBymbNopQGh7QmfeXrWW/mangotech-calculator-bg-RkzscJqnzYcWLXvEy83QV.webp',
  },
];

export default function CasesSection() {
  return (
    <section id="cases" className="py-20 bg-muted/30">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Estudos de Caso
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Conheça como transformamos empresas através de soluções tecnológicas inovadoras
          </p>
        </div>

        {/* Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cases.map((caseItem) => (
            <div
              key={caseItem.id}
              className="card-hover bg-white rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={caseItem.image}
                  alt={caseItem.company}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white">{caseItem.company}</h3>
                  <p className="text-sm text-white/80">{caseItem.industry}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                {/* Challenge */}
                <div>
                  <p className="text-xs font-semibold text-accent uppercase tracking-wide mb-1">
                    Desafio
                  </p>
                  <p className="text-sm text-foreground/80">{caseItem.challenge}</p>
                </div>

                {/* Solution */}
                <div>
                  <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-1">
                    Solução
                  </p>
                  <p className="text-sm text-foreground/80">{caseItem.solution}</p>
                </div>

                {/* Result */}
                <div className="bg-accent/10 rounded-lg p-4">
                  <p className="text-xs font-semibold text-accent uppercase tracking-wide mb-1">
                    Resultado
                  </p>
                  <p className="text-sm font-semibold text-accent">{caseItem.result}</p>
                </div>

                {/* CTA */}
                <button className="w-full flex items-center justify-center gap-2 text-accent hover:text-primary transition-colors font-semibold pt-4 border-t border-border">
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
