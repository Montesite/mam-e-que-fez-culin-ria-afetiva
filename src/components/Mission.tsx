import { Target, Eye, Heart, Shield, Utensils, Users, HandHeart } from 'lucide-react';

const Mission = () => {
  const values = [
    {
      icon: Shield,
      title: 'Segurança alimentar',
      description: 'Rigoroso controle de qualidade em todas as etapas da produção',
      color: 'bg-primary/10 text-primary',
    },
    {
      icon: Heart,
      title: 'Comida afetiva',
      description: 'Cada refeição é preparada com amor e carinho, como se fosse para nossos próprios filhos',
      color: 'bg-secondary/10 text-secondary',
    },
    {
      icon: HandHeart,
      title: 'Empatia',
      description: 'Entendemos os desafios da maternidade e estamos aqui para ajudar',
      color: 'bg-accent/10 text-accent',
    },
    {
      icon: Users,
      title: 'Rede de apoio',
      description: 'Somos sua parceira na jornada alimentar dos seus filhos',
      color: 'bg-highlight/10 text-highlight-foreground',
    },
  ];

  return (
    <section id="missao" className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <span className="inline-flex items-center gap-2 bg-accent/10 text-accent px-3 sm:px-4 py-2 rounded-full mb-4 font-semibold text-xs sm:text-sm">
            <Target size={14} className="sm:w-4 sm:h-4" />
            O que nos move
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 px-2">
            Missão, visão e <span className="text-primary">valores</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            Nosso compromisso com a alimentação saudável das crianças brasileiras
          </p>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-10 sm:mb-16">
          {/* Mission Card */}
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 text-primary-foreground card-hover">
            <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-primary-foreground/20 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
              <Target size={24} className="sm:w-7 sm:h-7 md:w-8 md:h-8" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Nossa missão</h3>
            <p className="text-primary-foreground/90 text-base sm:text-lg leading-relaxed">
              Apoiar as famílias com a alimentação das crianças, de forma prática e saudável, 
              sempre com gostinho de <span className="font-bold">comida de mãe</span>.
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-gradient-to-br from-accent to-accent/80 rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 text-accent-foreground card-hover">
            <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-accent-foreground/20 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
              <Eye size={24} className="sm:w-7 sm:h-7 md:w-8 md:h-8" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Nossa visão</h3>
            <p className="text-accent-foreground/90 text-base sm:text-lg leading-relaxed">
              Estar presente nas <span className="font-bold">10 maiores cidades de Mato Grosso</span> até 2026, 
              levando alimentação saudável para mais famílias.
            </p>
          </div>
        </div>

        {/* Values */}
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-center mb-6 sm:mb-8 text-foreground">
            Nossos valores
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-card rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 border border-border/50 card-hover text-center"
              >
                <div className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 ${value.color} rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4`}>
                  <value.icon size={20} className="sm:w-6 sm:h-6 md:w-7 md:h-7" />
                </div>
                <h4 className="text-sm sm:text-base md:text-lg font-bold text-foreground mb-1 sm:mb-2">{value.title}</h4>
                <p className="text-xs sm:text-sm text-muted-foreground line-clamp-3">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;
