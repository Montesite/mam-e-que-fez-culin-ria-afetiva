import { Heart, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-muted via-background to-muted/50" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-highlight/20 rounded-full blur-2xl" />
      
      {/* Floating Hearts - Hidden on small mobile */}
      <div className="absolute top-1/4 left-[10%] text-secondary/30 animate-float hidden sm:block">
        <Heart size={40} fill="currentColor" />
      </div>
      <div className="absolute bottom-1/3 right-[15%] text-accent/30 animate-float hidden sm:block" style={{ animationDelay: '1s' }}>
        <Heart size={32} fill="currentColor" />
      </div>
      <div className="absolute top-1/2 left-1/4 text-primary/20 animate-float hidden md:block" style={{ animationDelay: '2s' }}>
        <Sparkles size={28} />
      </div>

      <div className="container-custom relative z-10 px-4 sm:px-6 md:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-3 sm:px-4 py-2 rounded-full mb-4 sm:mb-6 font-semibold text-sm sm:text-base">
              <Heart size={16} className="sm:w-[18px] sm:h-[18px]" fill="currentColor" />
              <span>Alimentação saudável com amor</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-4 sm:mb-6 leading-tight">
              Mamãe Que Fez
            </h1>
            
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-6 sm:mb-8 leading-relaxed">
              Seu filho mais saudável com{' '}
              <span className="text-primary font-bold">comida de verdade</span>
            </h2>
            
            <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-xl mx-auto lg:mx-0">
              Desde 2019 auxiliando mais de <span className="font-bold text-accent">3.000 famílias</span> em Cuiabá-MT 
              com alimentação saudável e inclusiva para bebês e crianças. Comida com gostinho de mãe!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="https://wa.me/5565999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent inline-flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Peça agora
              </a>
              <a
                href="#sobre"
                className="btn-outline-primary inline-flex items-center justify-center"
              >
                Conheça nossa história
              </a>
            </div>
          </div>
          
          {/* Image */}
          <div className="relative animate-slide-up mt-4 lg:mt-0" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 rounded-3xl blur-2xl" />
              <img
                src="/logo.png"
                alt="Mamãe Que Fez - Comidinhas saudáveis para bebês e crianças"
                className="relative w-full max-w-[280px] sm:max-w-sm md:max-w-md mx-auto drop-shadow-2xl"
              />
            </div>
            
            {/* Stats Card */}
            <div className="absolute -bottom-2 left-0 sm:-bottom-4 sm:-left-4 bg-card rounded-xl sm:rounded-2xl shadow-xl p-3 sm:p-4 animate-float">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <Heart className="text-accent w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" />
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-foreground">+3.000</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">Famílias atendidas</p>
                </div>
              </div>
            </div>
            
            {/* Since Card */}
            <div className="absolute -top-2 right-0 sm:-top-4 sm:-right-4 bg-card rounded-xl sm:rounded-2xl shadow-xl p-3 sm:p-4 animate-float" style={{ animationDelay: '1.5s' }}>
              <div className="text-center">
                <p className="text-xs sm:text-sm text-muted-foreground">Desde</p>
                <p className="text-xl sm:text-2xl font-bold text-primary">2019</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
