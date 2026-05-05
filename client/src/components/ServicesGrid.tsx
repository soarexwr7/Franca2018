import { Cloud, Database, Network, Code2, Zap } from 'lucide-react';

/**
 * Services Grid - MangoTech
 * Grid of 5 service cards with glassmorphism
 * Design: Dark theme with glass effect and gradient accents
 */

const services = [
  {
    id: 1,
    title: 'Informatização de Processos',
    description: 'Automatize e otimize seus processos corporativos com soluções tecnológicas personalizadas.',
    icon: Zap,
    color: 'from-primary to-accent',
  },
  {
    id: 2,
    title: 'Gestão de Bancos de Dados',
    description: 'Administração segura, eficiente e escalável de seus dados empresariais críticos.',
    icon: Database,
    color: 'from-accent to-primary',
  },
  {
    id: 3,
    title: 'Infraestrutura de Redes',
    description: 'Redes robustas e seguras que garantem conectividade e performance para sua operação.',
    icon: Network,
    color: 'from-primary to-accent',
  },
  {
    id: 4,
    title: 'Desenvolvimento Web/Apps',
    description: 'Aplicações web e mobile modernas, responsivas e focadas na experiência do usuário.',
    icon: Code2,
    color: 'from-accent to-primary',
  },
  {
    id: 5,
    title: 'Soluções em Cloud',
    description: 'Migração e gerenciamento de infraestrutura em nuvem com máxima segurança e disponibilidade.',
    icon: Cloud,
    color: 'from-primary to-accent',
  },
];

export default function ServicesGrid() {
  return (
    <section id="services" className="py-20 section-orange">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nossos <span className="gradient-text">Serviços</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Soluções completas em tecnologia para transformar sua empresa
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="glass-card card-hover p-6 group fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon with gradient background */}
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.color} p-2.5 mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon size={24} className="text-white" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  {service.description}
                </p>

                {/* Accent Line */}
                <div className={`mt-6 h-1 w-8 bg-gradient-to-r ${service.color} rounded-full group-hover:w-12 transition-all`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
