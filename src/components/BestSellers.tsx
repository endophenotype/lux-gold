import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ProductModal from "@/components/ProductModal";
import luxuryWatch from "@/assets/luxury-watch.png";
import goldNecklace from "@/assets/gold-necklace.jpg";
import diamondEarrings from "@/assets/diamond-earrings.jpg";

const bestSellers = [
  {
    id: 1,
    name: "Rolex Submariner",
    description: "Легендарные швейцарские часы для дайвинга",
    price: "По запросу",
    image: luxuryWatch,
    badge: "Эксклюзив",
    category: "Часы",
    details: "Часы Rolex Submariner — это воплощение надежности и точности. Созданные для профессиональных дайверов, они способны выдержать давление на глубине до 300 метров."
  },
  {
    id: 2,
    name: "Золотое колье с подвеской",
    description: "Элегантное украшение из золота 750 пробы",
    price: "От $5,000",
    image: goldNecklace,
    badge: "Хит продаж",
    category: "Колье",
    details: "Изысканное золотое колье, выполненное из золота высшей 750 пробы. Каждая деталь тщательно проработана мастерами ювелирного дела."
  },
  {
    id: 3,
    name: "Бриллиантовые серьги",
    description: "Классические серьги с бриллиантами 2 карата",
    price: "От $12,000",
    image: diamondEarrings,
    badge: "Премиум",
    category: "Серьги",
    details: "Роскошные серьги с натуральными бриллиантами общим весом 2 карата. Безупречная огранка обеспечивает максимальное сияние камней."
  }
];

const BestSellers = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <section className="py-20 px-6 bg-light-gray">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-cormorant font-bold mb-4 text-black">
            Хиты продаж
          </h2>
          <p className="text-lg font-montserrat text-muted-foreground max-w-2xl mx-auto">
            Самые востребованные изделия нашей коллекции
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bestSellers.map((item) => (
            <Card key={item.id} className="card-luxury group border-0 overflow-hidden">
              <div className="relative overflow-hidden">
                <img 
                  src={item.image}
                  alt={item.name}
                  className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-gold text-black px-3 py-1 text-xs font-montserrat font-medium uppercase tracking-wide">
                    {item.badge}
                  </span>
                </div>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-cormorant font-semibold mb-2 text-black">
                  {item.name}
                </h3>
                <p className="text-muted-foreground mb-4 font-montserrat text-sm">
                  {item.description}
                </p>
                
                <div className="flex items-center justify-between mb-6">
                  <span className="text-lg font-cormorant font-semibold text-gold">
                    {item.price}
                  </span>
                </div>
                
                <Button 
                  className="btn-luxury w-full"
                  onClick={() => setSelectedProduct(item)}
                >
                  Подробнее
                </Button>
              </div>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link to="/catalog">
            <Button className="btn-luxury">
              Посмотреть весь каталог
            </Button>
          </Link>
        </div>
      </div>
      
      {/* Product Modal */}
      <ProductModal 
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
};

export default BestSellers;