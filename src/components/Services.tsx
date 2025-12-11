import { Baby, Salad, Cookie, Soup, Apple, UtensilsCrossed, Check } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Baby,
      title: 'Introdução alimentar',
      description: 'Papinhas e comidinhas especialmente desenvolvidas para bebês em fase de introdução alimentar',
      features: ['A partir de 6 meses', 'Texturas adequadas', 'Nutrientes essenciais'],
      color: 'from-primary to-primary/70',
    },
    {
      icon: Salad,
      title: 'Refeições completas',
      description: 'Almoços e jantares balanceados para crianças de todas as idades',
      features: ['Proteínas de qualidade', 'Vegetais frescos', 'Porções adequadas'],
      color: 'from-accent to-accent/70',
    },
    {
      icon: Soup,
      title: 'Sopas nutritivas',
      description: 'Sopinhas caseiras e quentinhas, perfeitas para os dias mais frios',
      features: ['Ingredientes naturais', 'Sem conservantes', 'Receitas caseiras'],
      color: 'from-secondary to-secondary/70',
    },
    {
      icon: Cookie,
      title: 'Lanchinhos saudáveis',
      description: 'Opções práticas e nutritivas para os lanchinhos do dia a dia',
      features: ['Sem açúcar refinado', 'Opções integrais', 'Práticos para escola'],
      color: 'from-highlight to-highlight/70',
    },
  ];

  return (
    <section id="servicos" className="section-padding bg-muted/30">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <span className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-3 sm:px-4 py-2 rounded-full mb-4 font-semibold text-xs sm:text-sm">
            <UtensilsCrossed size={14} className="sm:w-4 sm:h-4" />
            O que oferecemos
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 px-2">
            Alimentação <span className="text-primary">saudável e inclusiva</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            Comidinhas preparadas com amor e ingredientes de qualidade para todas as fases da infância
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl sm:rounded-3xl overflow-hidden border border-border/50 card-hover group"
            >
              <div className={`bg-gradient-to-r ${service.color} p-4 sm:p-5 md:p-6`}>
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-white/20 rounded-xl sm:rounded-2xl flex items-center justify-center">
                  <service.icon size={24} className="text-white sm:w-7 sm:h-7 md:w-8 md:h-8" />
                </div>
              </div>
              <div className="p-4 sm:p-5 md:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 sm:mb-3">{service.title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">{service.description}</p>
                <ul className="space-y-1.5 sm:space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                      <Check size={14} className="text-accent flex-shrink-0 sm:w-4 sm:h-4" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 sm:mt-16 text-center">
          <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12">
            <Apple className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 text-accent mx-auto mb-4 sm:mb-6" />
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-3 sm:mb-4 px-2">
              Quer saber mais sobre nossos produtos?
            </h3>
            <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-xl mx-auto px-2">
              Entre em contato conosco pelo WhatsApp e descubra como podemos ajudar 
              na alimentação saudável do seu filho!
            </p>
            <a
              href="https://wa.me/5565999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent inline-flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Fale com a gente
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
