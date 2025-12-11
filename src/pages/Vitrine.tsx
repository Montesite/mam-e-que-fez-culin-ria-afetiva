import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const Vitrine = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Lock body scroll
    document.body.style.overflow = 'hidden';
    
    return () => {
      // Restore scroll when leaving page
      document.body.style.overflow = 'auto';
    };
  }, []);

  const navLinks = [
    { href: '/', label: 'Início', isRoute: true },
    { href: '/#sobre', label: 'Sobre', isRoute: false },
    { href: '/#missao', label: 'Missão', isRoute: false },
    { href: '/#produtos', label: 'Produtos', isRoute: false },
    { href: '/vitrine', label: 'Vitrine', isRoute: true },
    { href: '/#servicos', label: 'Serviços', isRoute: false },
    { href: '/#contato', label: 'Contato', isRoute: false },
  ];

  return (
    <div className="h-screen w-full flex flex-col overflow-hidden">
      {/* Header - Fixed 80px height */}
      <header className="h-20 min-h-[80px] bg-background shadow-lg z-50 flex-shrink-0">
        <div className="container-custom h-full flex items-center justify-between px-4 md:px-8">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="Mamãe Que Fez - Logo"
              className="h-14 md:h-16 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              link.isRoute ? (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-foreground/80 hover:text-primary font-semibold transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-foreground/80 hover:text-primary font-semibold transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </a>
              )
            ))}
            <a
              href="https://wa.me/5565999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Fale conosco
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden absolute top-20 left-0 right-0 bg-background shadow-lg transition-all duration-300 z-40 ${
            isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
        >
          <nav className="flex flex-col p-4 gap-2">
            {navLinks.map((link) => (
              link.isRoute ? (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-foreground/80 hover:text-primary hover:bg-muted font-semibold py-3 px-4 rounded-lg transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-foreground/80 hover:text-primary hover:bg-muted font-semibold py-3 px-4 rounded-lg transition-colors duration-200"
                >
                  {link.label}
                </a>
              )
            ))}
            <a
              href="https://wa.me/5565999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-center mt-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Fale conosco
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content - iframe */}
      {/* Height: 100vh - 80px (header) - 63px (badge) = calc(100vh - 143px) */}
      <main className="flex-1 w-full" style={{ height: 'calc(100vh - 80px - 63px)' }}>
        <iframe
          src="https://comidinhasmamaequefez.egestor.com.br/vitrine/"
          title="Demonstração de Vitrine"
          className="w-full h-full border-none"
          style={{ width: '100%', height: '100%', border: 'none' }}
        />
      </main>

      {/* Badge placeholder - 63px height */}
      <div className="h-[63px] min-h-[63px] w-full flex-shrink-0" />
    </div>
  );
};

export default Vitrine;
