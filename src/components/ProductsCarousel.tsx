import { useEffect, useState, useCallback } from 'react';
import { UtensilsCrossed, X } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import { Dialog, DialogContent } from '@/components/ui/dialog';

import bolinhoCenoura from '@/assets/products/bolinho-cenoura.jpg';
import fase1ArrozFeijao from '@/assets/products/fase1-arroz-feijao.jpg';
import fase1CarneAbobora from '@/assets/products/fase1-carne-abobora.jpg';
import fase2DesfiadinhoAbobora from '@/assets/products/fase2-desfiadinho-abobora.jpg';
import fase2PolentaFrango from '@/assets/products/fase2-polenta-frango.jpg';
import fase2RefogadinhoCarne from '@/assets/products/fase2-refogadinho-carne.jpg';
import fase3FrangoCremoso from '@/assets/products/fase3-frango-cremoso.jpg';
import fase3Macarronada from '@/assets/products/fase3-macarronada.jpg';

const products = [
  {
    image: fase1ArrozFeijao,
    title: 'Amassadinho de arroz, feijão e frango',
    phase: 'Fase 1 - Sem sal',
  },
  {
    image: fase1CarneAbobora,
    title: 'Amassadinho de carne com abóbora',
    phase: 'Fase 1 - Sem sal',
  },
  {
    image: fase2DesfiadinhoAbobora,
    title: 'Desfiadinho de abóbora',
    phase: 'Fase 2 - Sem sal',
  },
  {
    image: fase2PolentaFrango,
    title: 'Polenta com frango e ragu de legumes',
    phase: 'Fase 2 - Sem sal',
  },
  {
    image: fase2RefogadinhoCarne,
    title: 'Refogadinho de carne',
    phase: 'Fase 2 - Sem sal',
  },
  {
    image: fase3FrangoCremoso,
    title: 'Frango cremoso',
    phase: 'Fase 3 - Com sal',
  },
  {
    image: fase3Macarronada,
    title: 'Macarronada turbinada',
    phase: 'Fase 3 - Com sal',
  },
  {
    image: bolinhoCenoura,
    title: 'Bolinho de cenoura com gotas de chocolate',
    phase: 'Lanchinho saudável',
  },
];

const ProductsCarousel = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedImage, setSelectedImage] = useState<typeof products[0] | null>(null);

  useEffect(() => {
    if (!api) return;

    // Auto-play every 3 seconds - doesn't pause on hover
    const autoplay = setInterval(() => {
      api.scrollNext();
    }, 3000);

    return () => clearInterval(autoplay);
  }, [api]);

  return (
    <section id="produtos" className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <span className="inline-flex items-center gap-2 bg-highlight/20 text-highlight-foreground px-3 sm:px-4 py-2 rounded-full mb-4 font-semibold text-xs sm:text-sm">
            <UtensilsCrossed size={14} className="sm:w-4 sm:h-4" />
            Nossos produtos
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 px-2">
            Comidinhas feitas com <span className="text-primary">amor</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            Conheça algumas das nossas delícias preparadas especialmente para os pequenos
          </p>
        </div>

        {/* Carousel */}
        <Carousel
          setApi={setApi}
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto px-2 sm:px-0"
        >
          <CarouselContent className="-ml-2 sm:-ml-3 md:-ml-4">
            {products.map((product, index) => (
              <CarouselItem key={index} className="pl-2 sm:pl-3 md:pl-4 basis-[80%] sm:basis-1/2 lg:basis-1/3">
                <div 
                  className="p-1 cursor-pointer group"
                  onClick={() => setSelectedImage(product)}
                >
                  <div className="relative overflow-hidden rounded-2xl bg-card border border-border/50 card-hover">
                    <div className="aspect-square">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    {/* Overlay with info */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/90 via-foreground/50 to-transparent p-4">
                      <span className="inline-block bg-accent text-accent-foreground text-xs font-semibold px-2 py-1 rounded-full mb-1">
                        {product.phase}
                      </span>
                      <h3 className="text-sm md:text-base font-bold text-background line-clamp-2">
                        {product.title}
                      </h3>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex -left-4 sm:-left-6 md:-left-10 lg:-left-12 w-8 h-8 sm:w-10 sm:h-10" />
          <CarouselNext className="hidden sm:flex -right-4 sm:-right-6 md:-right-10 lg:-right-12 w-8 h-8 sm:w-10 sm:h-10" />
        </Carousel>

        {/* Image Lightbox */}
        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-4xl p-0 overflow-hidden bg-transparent border-none">
            {selectedImage && (
              <div className="relative">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full h-auto max-h-[85vh] object-contain rounded-lg"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/90 via-foreground/60 to-transparent p-6 rounded-b-lg">
                  <span className="inline-block bg-accent text-accent-foreground text-sm font-semibold px-3 py-1 rounded-full mb-2">
                    {selectedImage.phase}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold text-background">
                    {selectedImage.title}
                  </h3>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="https://wa.me/5565999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Faça seu pedido
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProductsCarousel;
