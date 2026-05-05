import { Cloud, Database, Network, Code2, Zap } from 'lucide-react';

/**
 * Services Grid - MangoTech
 * Grid of 5 service cards with icons
 * Design: Minimalist cards with hover effects and accent color accents
 */

const services = [
  {
    id: 1,
    title: 'Informatização de Processos',
    description: 'Automatize e otimize seus processos corporativos com soluções tecnológicas personalizadas.',
    icon: Zap,
    color: 'text-accent',
  },
  {
    id: 2,
    title: 'Gestão de Bancos de Dados',
    description: 'Administração segura, eficiente e escalável de seus dados empresariais críticos.',
    icon: Database,
    color: 'text-primary',
  },
  {
    id: 3,
    title: 'Infraestrutura de Redes',
    description: 'Redes robustas e seguras que garantem conectividade e performance para sua operação.',
    icon: Network,
    color: 'text-accent',
  },
  {
    id: 4,
    title: 'Desenvolvimento Web/Apps',
    description: 'Aplicações web e mobile modernas, responsivas e focadas na experiência do usuário.',
    icon: Code2,
    color: 'text-primary',
  },
  {
    id: 5,
    title: 'Soluções em Cloud',
    description: 'Migração e gerenciamento de infraestrutura em nuvem com máxima segurança e disponibilidade.',
    icon: Cloud,
    color: 'text-accent',
  },
];

export default function ServicesGrid() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Nossos Serviços
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Soluções completas em tecnologia para transformar sua empresa
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="card-hover bg-white rounded-xl p-6 border border-border shadow-sm hover:shadow-lg"
              >
                {/* Icon */}
                <div className={`${service.color} mb-4`}>
                  <Icon size={40} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  {service.description}
                </p>

                {/* Accent Line */}
                <div className="mt-6 h-1 w-12 bg-accent rounded-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
