import { Mail, Phone, MapPin, Facebook, Instagram } from 'lucide-react';

/**
 * Footer - MangoTech
 * Professional footer with contact info, social links, and legal links
 * Design: Minimalist dark footer with accent colors
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer Content */}
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold text-lg">M</span>
              </div>
              <span className="font-bold text-lg">MangoTech</span>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              Soluções em tecnologia para transformar sua empresa. Confiabilidade, segurança e inovação em cada projeto.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-4">Serviços</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><a href="#services" className="hover:text-accent transition-colors">Cloud</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Infraestrutura</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Desenvolvimento</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Automação</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contato</h4>
            <div className="space-y-3 text-sm">
              <a
                href="https://wa.me/5521994467021?text=Olá, vim pelo site e gostaria de um orçamento."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-accent transition-colors"
              >
                <Phone size={16} />
                <span>WhatsApp</span>
              </a>
              <a
                href="mailto:contato@mangotech.com"
                className="flex items-center gap-2 hover:text-accent transition-colors"
              >
                <Mail size={16} />
                <span>E-mail</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span className="text-xs">
                  Est. de Manguariba, 370<br />
                  Paciência, Rio de Janeiro - RJ<br />
                  23065-000
                </span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Redes Sociais</h4>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/mangotech_ofc"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center hover:bg-accent hover:text-primary transition-all"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://www.facebook.com/share/1E3nG6KWua/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center hover:bg-accent hover:text-primary transition-all"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 py-8" />

        {/* Legal Links & Copyright */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Legal Links */}
          <div className="flex flex-col sm:flex-row gap-4 text-xs opacity-80">
            <a href="#lgpd" className="hover:text-accent transition-colors">
              LGPD
            </a>
            <span className="hidden sm:inline">•</span>
            <a href="#termos" className="hover:text-accent transition-colors">
              Termos de Uso
            </a>
            <span className="hidden sm:inline">•</span>
            <a href="#privacidade" className="hover:text-accent transition-colors">
              Política de Privacidade
            </a>
          </div>

          {/* Copyright */}
          <div className="text-xs opacity-80 text-center md:text-right">
            © {currentYear} MangoTech - Soluções em Tecnologia. Todos os direitos reservados.
          </div>
        </div>
      </div>

      {/* Legal Modals (Hidden - would be shown in modals) */}
      <div className="hidden">
        {/* LGPD */}
        <div id="lgpd" className="modal-content">
          <h3>Lei Geral de Proteção de Dados (LGPD)</h3>
          <p>
            A MangoTech está comprometida com a proteção de seus dados pessoais de acordo com a LGPD.
            Todos os dados coletados através de formulários e consultoria são tratados de forma confidencial
            e segura, utilizando as melhores práticas de segurança da informação.
          </p>
        </div>

        {/* Termos de Uso */}
        <div id="termos" className="modal-content">
          <h3>Termos de Uso</h3>
          <p>
            Ao acessar este site, você concorda em cumprir estes termos de uso. O conteúdo deste site
            é fornecido apenas para fins informativos. A MangoTech reserva-se o direito de modificar
            estes termos a qualquer momento.
          </p>
        </div>

        {/* Política de Privacidade */}
        <div id="privacidade" className="modal-content">
          <h3>Política de Privacidade</h3>
          <p>
            Sua privacidade é importante para nós. Os dados de orçamento e consultoria fornecidos
            são tratados como confidenciais e não serão compartilhados com terceiros sem sua autorização.
            Utilizamos essas informações apenas para melhorar nossos serviços e entrar em contato com você.
          </p>
        </div>
      </div>
    </footer>
  );
}
