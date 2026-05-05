/**
 * Tech Stack - MangoTech
 * Showcase of technologies and tools used
 * Design: Glassmorphism with gradient accents
 */

const technologies = [
  { name: 'Java', category: 'Backend' },
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'PHP', category: 'Backend' },
  { name: 'Python', category: 'Backend' },
  { name: 'React', category: 'Frontend' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'MySQL', category: 'Database' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'Kubernetes', category: 'DevOps' },
  { name: 'GitHub', category: 'Tools' },
  { name: 'AWS', category: 'Cloud' },
  { name: 'Azure', category: 'Cloud' },
  { name: 'Google Cloud', category: 'Cloud' },
  { name: 'Node.js', category: 'Runtime' },
  { name: 'TypeScript', category: 'Language' },
];

const categories = ['Backend', 'Frontend', 'Database', 'DevOps', 'Tools', 'Cloud', 'Runtime', 'Language'];

export default function TechStack() {
  return (
    <section id="tech-stack" className="py-20 bg-background">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nossa <span className="gradient-text">Stack</span> Tecnológica
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Utilizamos as melhores e mais modernas tecnologias para garantir qualidade e performance
          </p>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-12">
          {technologies.map((tech, index) => (
            <div
              key={tech.name}
              className="glass-card card-hover p-4 text-center border-border fade-in-up"
              style={{ animationDelay: `${(index % 8) * 0.05}s` }}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                <span className="text-white font-bold text-lg">
                  {tech.name.substring(0, 2).toUpperCase()}
                </span>
              </div>
              <p className="font-semibold text-foreground text-sm">{tech.name}</p>
              <p className="text-xs text-foreground/60 mt-1">{tech.category}</p>
            </div>
          ))}
        </div>

        {/* Categories Info */}
        <div className="glass-card p-8 border-border text-center">
          <h3 className="text-2xl font-bold text-foreground mb-6">
            Cobertura Completa de Tecnologias
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => (
              <div key={category} className="p-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg border border-primary/20">
                <p className="font-semibold text-foreground">{category}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
