import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-diamond-ring.jpg";
import { Link } from "react-router-dom";
import { useScrollToElement } from "@/hooks/useScrollToElement";
const Hero = () => {
  const scrollToContact = useScrollToElement("contact");
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Эксклюзивное бриллиантовое кольцо на черном бархате"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
        <h1 className="text-5xl md:text-7xl font-cormorant font-bold mb-6 text-appear visible">
          Шедевры ювелирного искусства
        </h1>
        <p className="text-xl md:text-2xl font-montserrat font-light mb-12 opacity-90 text-appear visible">
          Эксклюзивные украшения и швейцарские часы
          <br />с пожизненной гарантией
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center text-appear visible">
          <Link to="/catalog">
            <Button className="btn-primary">Каталог изделий</Button>
          </Link>
          <Button className="btn-secondary" onClick={scrollToContact}>
            Консультация эксперта
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
