import { useState } from 'react';
import { Menu, X, Mail } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

/**
 * Header Component - MangoTech
 * Navigation bar with glassmorphism effect
 * Design: Dark theme with orange accent
 */

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { label: 'Início', href: '#home' },
    { label: 'Serviços', href: '#services' },
    { label: 'Stack', href: '#tech-stack' },
    { label: 'Cases', href: '#cases' },
    { label: 'Orçamento', href: '#calculator' },
  ];

  return (
    <header className="sticky top-0 z-50 glass-card border-b border-border">
      <div className="container flex items-center justify-between h-20">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">M</span>
          </div>
          <span className="font-bold text-xl gradient-text hidden sm:inline">MangoTech</span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-foreground hover:text-primary transition-colors duration-300 font-medium"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Side - Email, Theme Toggle, Mobile Menu */}
        <div className="flex items-center gap-4">
          {/* Email */}
          <a
            href="mailto:mangotechcontact@gmail.com"
            className="hidden sm:flex items-center gap-2 text-foreground hover:text-primary transition-colors"
            title="Enviar email"
          >
            <Mail size={20} />
            <span className="text-sm font-medium hidden lg:inline">mangotechcontact@gmail.com</span>
          </a>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav className="md:hidden border-t border-border bg-card/80 backdrop-blur-md">
          <div className="container py-4 space-y-3">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block text-foreground hover:text-primary transition-colors font-medium py-2"
              >
                {item.label}
              </a>
            ))}
            <a
              href="mailto:mangotechcontact@gmail.com"
              className="flex items-center gap-2 text-foreground hover:text-primary transition-colors font-medium py-2"
            >
              <Mail size={18} />
              mangotechcontact@gmail.com
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
