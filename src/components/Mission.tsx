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
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-4 font-semibold text-sm">
            <Target size={16} />
            O que nos move
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Missão, visão e <span className="text-primary">valores</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Nosso compromisso com a alimentação saudável das crianças brasileiras
          </p>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Mission Card */}
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-8 text-primary-foreground card-hover">
            <div className="w-16 h-16 bg-primary-foreground/20 rounded-2xl flex items-center justify-center mb-6">
              <Target size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Nossa missão</h3>
            <p className="text-primary-foreground/90 text-lg leading-relaxed">
              Apoiar as famílias com a alimentação das crianças, de forma prática e saudável, 
              sempre com gostinho de <span className="font-bold">comida de mãe</span>.
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-gradient-to-br from-accent to-accent/80 rounded-3xl p-8 text-accent-foreground card-hover">
            <div className="w-16 h-16 bg-accent-foreground/20 rounded-2xl flex items-center justify-center mb-6">
              <Eye size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Nossa visão</h3>
            <p className="text-accent-foreground/90 text-lg leading-relaxed">
              Estar presente nas <span className="font-bold">10 maiores cidades de Mato Grosso</span> até 2026, 
              levando alimentação saudável para mais famílias.
            </p>
          </div>
        </div>

        {/* Values */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground">
            Nossos valores
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl p-6 border border-border/50 card-hover text-center"
              >
                <div className={`w-14 h-14 ${value.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <value.icon size={28} />
                </div>
                <h4 className="text-lg font-bold text-foreground mb-2">{value.title}</h4>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;
