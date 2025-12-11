import { Heart, Instagram, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="container-custom section-padding">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <img
              src="/logo.png"
              alt="Mamãe Que Fez"
              className="h-20 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-background/70 mb-4 max-w-md">
              Alimentação saudável e inclusiva para bebês e crianças. 
              Comida de verdade com gostinho de mãe, desde 2019.
            </p>
            <p className="text-background/50 text-sm">
              CNPJ: 32.509.930/0001-61
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Navegação</h3>
            <ul className="space-y-2">
              <li>
                <a href="#inicio" className="text-background/70 hover:text-background transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#sobre" className="text-background/70 hover:text-background transition-colors">
                  Sobre nós
                </a>
              </li>
              <li>
                <a href="#missao" className="text-background/70 hover:text-background transition-colors">
                  Missão e valores
                </a>
              </li>
              <li>
                <a href="#servicos" className="text-background/70 hover:text-background transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#contato" className="text-background/70 hover:text-background transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="text-accent flex-shrink-0 mt-0.5" />
                <span className="text-background/70 text-sm">
                  Rua General João Severiano da Fonseca, 376, Cuiabá-MT
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="text-accent flex-shrink-0" />
                <a 
                  href="mailto:comidinhasmamaequefez@gmail.com" 
                  className="text-background/70 text-sm hover:text-background transition-colors"
                >
                  comidinhasmamaequefez@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Instagram size={18} className="text-accent flex-shrink-0" />
                <a 
                  href="https://www.instagram.com/comidinhasmamaequefez"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-background/70 text-sm hover:text-background transition-colors"
                >
                  @comidinhasmamaequefez
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-background/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/50 text-sm text-center md:text-left">
            © {currentYear} Mamãe Que Fez. Todos os direitos reservados.
          </p>
          <p className="text-background/50 text-sm flex items-center gap-1">
            Feito com <Heart size={14} className="text-secondary" fill="currentColor" /> em Cuiabá-MT
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
