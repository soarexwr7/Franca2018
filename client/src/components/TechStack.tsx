/**
 * Tech Stack - MangoTech
 * Showcase of technologies and tools used
 * Design: Glassmorphism with gradient accents
 */

const technologies = [
  { name: 'Java', emoji: '☕', category: 'Backend' },
  { name: 'JavaScript', emoji: '⚡', category: 'Frontend' },
  { name: 'PHP', emoji: '🐘', category: 'Backend' },
  { name: 'Python', emoji: '🐍', category: 'Backend' },
  { name: 'React', emoji: '⚛️', category: 'Frontend' },
  { name: 'MongoDB', emoji: '🍃', category: 'Database' },
  { name: 'MySQL', emoji: '🗄️', category: 'Database' },
  { name: 'PostgreSQL', emoji: '🐘', category: 'Database' },
  { name: 'GitHub', emoji: '🐙', category: 'Tools' },
  { name: 'AWS', emoji: '☁️', category: 'Cloud' },
  { name: 'Azure', emoji: '☁️', category: 'Cloud' },
  { name: 'Node.js', emoji: '🟢', category: 'Runtime' },
  { name: 'TypeScript', emoji: '📘', category: 'Language' },
  { name: 'Vue.js', emoji: '💚', category: 'Frontend' },
  { name: 'Express', emoji: '🚂', category: 'Backend' },
  { name: 'Redis', emoji: '🔴', category: 'Cache' },
];

export default function TechStack() {
  return (
    <section id="tech-stack" className="py-20 section-light">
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
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {technologies.map((tech, index) => (
            <div
              key={tech.name}
              className="glass-card card-hover p-4 text-center border-border fade-in-up group"
              style={{ animationDelay: `${(index % 8) * 0.05}s` }}
            >
              <div className="text-4xl mb-3 group-hover:scale-125 transition-transform duration-300">
                {tech.emoji}
              </div>
              <p className="font-semibold text-foreground text-sm">{tech.name}</p>
              <p className="text-xs text-foreground/60 mt-1">{tech.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
