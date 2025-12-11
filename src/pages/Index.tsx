import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Mission from '@/components/Mission';
import ProductsCarousel from '@/components/ProductsCarousel';
import Services from '@/components/Services';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <Mission />
        <ProductsCarousel />
        <Services />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
