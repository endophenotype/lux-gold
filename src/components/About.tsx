import { Card } from "@/components/ui/card";
import craftsmanImage from "@/assets/craftsman-workshop.png";

const About = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-cormorant font-bold mb-6 text-black">
              О нашем доме
            </h2>
            <p className="text-lg font-montserrat text-muted-foreground mb-6 leading-relaxed">
              Более 50 лет мы создаем украшения исключительного качества, 
              сочетая традиционное мастерство с современными технологиями. 
              Каждое изделие — это произведение искусства, созданное руками 
              опытных ювелиров.
            </p>
            <p className="text-lg font-montserrat text-muted-foreground mb-8 leading-relaxed">
              Наша коллекция включает эксклюзивные украшения и швейцарские часы 
              от ведущих мировых брендов. Мы гарантируем подлинность каждого изделия 
              и предоставляем пожизненную гарантию на все наши работы.
            </p>
            
            {/* Certificates */}
            <div className="flex items-center space-x-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mb-2">
                  <span className="text-black font-montserrat font-bold text-lg">GIA</span>
                </div>
                <p className="text-xs font-montserrat text-muted-foreground">Сертификат</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mb-2">
                  <span className="text-black font-montserrat font-bold text-xs">SWISS</span>
                </div>
                <p className="text-xs font-montserrat text-muted-foreground">Made</p>
              </div>
            </div>
          </div>
          
          <div>
            <Card className="card-luxury border-0 overflow-hidden">
              <img 
                src={craftsmanImage}
                alt="Мастер за работой в ювелирной мастерской"
                className="w-full aspect-square object-cover"
              />
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;