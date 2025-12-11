import { Heart, Quote } from 'lucide-react';

const About = () => {
  return (
    <section id="sobre" className="section-padding bg-muted/30">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 sm:px-4 py-2 rounded-full mb-4 font-semibold text-xs sm:text-sm">
            <Heart size={14} className="sm:w-4 sm:h-4" fill="currentColor" />
            Nossa história
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 px-2">
            Conheça a <span className="text-primary">Mamãe Que Fez</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            Uma história de amor, dedicação e comida de verdade para os pequenos
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-secondary/20 to-accent/20 rounded-3xl blur-xl" />
            <div className="relative bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 border border-border/50">
              <img
                src="/logo.png"
                alt="Mayana - Fundadora da Mamãe Que Fez"
                className="w-full max-w-[250px] sm:max-w-sm mx-auto rounded-xl sm:rounded-2xl"
              />
            </div>
            
            {/* Quote Card - Mobile version inline */}
            <div className="mt-4 bg-card rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 md:hidden">
              <Quote className="text-primary/30 mb-2" size={24} />
              <p className="text-sm text-muted-foreground italic">
                "Minha empresa é a extensão de quem eu sou"
              </p>
              <p className="text-sm font-semibold text-primary mt-2">— Mayana</p>
            </div>
            
            {/* Quote Card - Desktop version */}
            <div className="absolute -bottom-6 -right-6 bg-card rounded-2xl shadow-xl p-6 max-w-xs hidden md:block">
              <Quote className="text-primary/30 mb-2" size={32} />
              <p className="text-sm text-muted-foreground italic">
                "Minha empresa é a extensão de quem eu sou"
              </p>
              <p className="text-sm font-semibold text-primary mt-2">— Mayana</p>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div className="prose prose-lg">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Eu sou a <span className="font-bold text-primary">Mayana</span>, a Mamãe Que Fez.
              </p>
              
              <p className="text-muted-foreground leading-relaxed">
                Minha empresa, que é a extensão de quem eu sou, nasceu junto com meu primeiro filho, 
                o <span className="font-semibold">Henrique</span>, e com a necessidade de recomeçar minha vida 
                profissional depois da maternidade.
              </p>
              
              <p className="text-muted-foreground leading-relaxed">
                A introdução alimentar do meu filho trouxe um mundo de descobertas e desafios, 
                e percebi que conseguir oferecer refeições saudáveis e balanceadas, junto a tantas 
                outras demandas seria bem um dos grandes. E se eu me sentia assim, certamente 
                outras mães também se sentiriam.
              </p>
              
              <p className="text-muted-foreground leading-relaxed">
                E foi por este motivo que decidi conciliar meu amor pela cozinha com a possibilidade 
                de auxiliar a rotina de outras famílias e ser a <span className="font-semibold text-accent">rede de apoio</span> que 
                facilitaria uma vida alimentar saudável desde a introdução alimentar, promovendo mais 
                tempo de qualidade para as famílias e muita saúde e memória afetiva para os bebês e crianças.
              </p>
            </div>

            <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-6 border-l-4 border-primary">
              <p className="text-lg font-semibold text-foreground mb-2">
                Tem sido uma jornada incrível!
              </p>
              <p className="text-muted-foreground">
                Desde 2019 já auxiliamos a introdução e a rotina alimentar de mais de{' '}
                <span className="font-bold text-primary">3.000 crianças</span> em Cuiabá-MT e região.
              </p>
            </div>

            <p className="text-lg text-muted-foreground italic">
              Minha família cresceu, a Mamãe Que Fez cresceu, e estou muito feliz em te ter 
              por aqui e poder ser sua rede de apoio também.
            </p>

            <a
              href="https://wa.me/5565999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2"
            >
              <Heart size={18} />
              Quero fazer parte
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
