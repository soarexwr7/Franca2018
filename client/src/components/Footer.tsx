import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

/**
 * Footer - MangoTech
 * Professional footer with contact info and legal links
 * Design: Dark theme with glassmorphism
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border">
      {/* Main Footer Content */}
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <span className="font-bold text-lg gradient-text">MangoTech</span>
            </div>
            <p className="text-sm text-foreground/70 leading-relaxed">
              Soluções em tecnologia para transformar sua empresa. Confiabilidade, segurança e inovação em cada projeto.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg text-foreground mb-4">Serviços</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li><a href="#services" className="hover:text-primary transition-colors">Cloud</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Infraestrutura</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Desenvolvimento</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Automação</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg text-foreground mb-4">Contato</h4>
            <div className="space-y-3 text-sm">
              <a
                href="https://wa.me/5521994467021?text=Olá, vim pelo site e gostaria de um orçamento."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors"
              >
                <Phone size={16} />
                <span>WhatsApp</span>
              </a>
              <a
                href="mailto:mangotechcontact@gmail.com"
                className="flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors"
              >
                <Mail size={16} />
                <span>mangotechcontact@gmail.com</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span className="text-xs text-foreground/70">
                  Est. de Manguariba, 370<br />
                  Paciência, Rio de Janeiro - RJ<br />
                  23065-000
                </span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-bold text-lg text-foreground mb-4">Redes Sociais</h4>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/mangotech_ofc"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 glass-card flex items-center justify-center hover:border-primary transition-all hover:scale-110"
              >
                <Instagram size={28} className="text-primary" />
              </a>
              <a
                href="https://www.facebook.com/share/1E3nG6KWua/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 glass-card flex items-center justify-center hover:border-primary transition-all hover:scale-110"
              >
                <Facebook size={28} className="text-primary" />
              </a>
              <a
                href="https://x.com/Mangotech1043"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 glass-card flex items-center justify-center hover:border-primary transition-all hover:scale-110"
              >
                <Twitter size={28} className="text-primary" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border py-8" />

        {/* Legal Links & Copyright */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Legal Links */}
          <div className="flex flex-col sm:flex-row gap-4 text-xs text-foreground/70">
            <a href="#lgpd" className="hover:text-primary transition-colors">
              LGPD
            </a>
            <span className="hidden sm:inline">•</span>
            <a href="#termos" className="hover:text-primary transition-colors">
              Termos de Uso
            </a>
            <span className="hidden sm:inline">•</span>
            <a href="#privacidade" className="hover:text-primary transition-colors">
              Política de Privacidade
            </a>
          </div>

          {/* Copyright */}
          <div className="text-xs text-foreground/70 text-center md:text-right">
            © {currentYear} MangoTech - Soluções em Tecnologia. Todos os direitos reservados.
          </div>
        </div>
      </div>
    </footer>
  );
}
