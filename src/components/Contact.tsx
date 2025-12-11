import { MapPin, Phone, Mail, Clock, Instagram } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Endereço',
      content: 'Rua General João Severiano da Fonseca, 376',
      link: 'https://share.google/ICEIbBCDMFbkUsaUt',
    },
    {
      icon: Phone,
      title: 'WhatsApp',
      content: 'Mamãe Que Fez',
      link: 'https://wa.me/5565999999999',
    },
    {
      icon: Mail,
      title: 'E-mail',
      content: 'comidinhasmamaequefez@gmail.com',
      link: 'mailto:comidinhasmamaequefez@gmail.com',
    },
    {
      icon: Clock,
      title: 'Horário de funcionamento',
      content: 'Seg-Sex: 9h às 17:30 | Sáb: 9h às 13h',
      link: null,
    },
  ];

  return (
    <section id="contato" className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 sm:px-4 py-2 rounded-full mb-4 font-semibold text-xs sm:text-sm">
            <Phone size={14} className="sm:w-4 sm:h-4" />
            Fale conosco
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 px-2">
            Entre em <span className="text-primary">contato</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            Estamos prontos para atender você e sua família
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Info */}
          <div className="space-y-4 sm:space-y-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 bg-muted/50 rounded-xl sm:rounded-2xl card-hover"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                  <info.icon className="text-primary w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-foreground mb-1 text-sm sm:text-base">{info.title}</h3>
                  {info.link ? (
                    <a
                      href={info.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors text-sm sm:text-base break-words"
                    >
                      {info.content}
                    </a>
                  ) : (
                    <p className="text-muted-foreground text-sm sm:text-base">{info.content}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Social Media */}
            <div className="pt-4">
              <h3 className="font-semibold text-foreground mb-4">Siga-nos nas redes sociais</h3>
              <a
                href="https://www.instagram.com/comidinhasmamaequefez"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity"
              >
                <Instagram size={20} />
                @comidinhasmamaequefez
              </a>
            </div>

            {/* CTA Card */}
            <div className="bg-gradient-to-br from-accent to-accent/80 rounded-2xl sm:rounded-3xl p-5 sm:p-8 text-accent-foreground mt-6 sm:mt-8">
              <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">Pronto para começar?</h3>
              <p className="text-accent-foreground/90 mb-4 sm:mb-6 text-sm sm:text-base">
                Entre em contato pelo WhatsApp e descubra como podemos ajudar na alimentação saudável do seu filho!
              </p>
              <a
                href="https://wa.me/5565999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-accent px-6 py-3 rounded-full font-semibold hover:bg-white/90 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Falar no WhatsApp
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="relative">
            <div className="bg-muted rounded-2xl sm:rounded-3xl overflow-hidden h-full min-h-[300px] sm:min-h-[400px] lg:min-h-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3843.7539682689!2d-56.06!3d-15.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDM2JzAwLjAiUyA1NsKwMDMnMzYuMCJX!5e0!3m2!1spt-BR!2sbr!4v1620000000000!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '400px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Mamãe Que Fez"
                className="grayscale-[30%]"
              />
            </div>
            
            {/* Map Overlay Card */}
            <div className="absolute bottom-2 left-2 right-2 sm:bottom-4 sm:left-4 sm:right-4 bg-card/95 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-lg">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/10 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-primary w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-foreground text-xs sm:text-sm">Mamãe Que Fez</p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">Cuiabá - MT</p>
                </div>
                <a
                  href="https://share.google/ICEIbBCDMFbkUsaUt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-semibold text-xs sm:text-sm hover:underline whitespace-nowrap"
                >
                  Ver no mapa
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
