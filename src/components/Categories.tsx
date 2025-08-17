import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import heroDiamondRing from "@/assets/hero-diamond-ring.jpg";
import luxuryWatch from "@/assets/luxury-watch.png";
import bracelet from "@/assets/bracelet.png";

const categories = [
  {
    title: "Обручальные кольца",
    subtitle: "С бриллиантами и авторские дизайны",
    image: heroDiamondRing,
    items: ["С бриллиантами", "Авторские дизайны", "Классические модели"],
  },
  {
    title: "Швейцарские часы",
    subtitle: "Rolex, Patek Philippe, винтажные модели",
    image: luxuryWatch,
    items: ["Rolex", "Patek Philippe", "Винтажные модели"],
  },
  {
    title: "Эксклюзивные коллекции",
    subtitle: "Единичные экземпляры и изделия под заказ",
    image: bracelet,
    items: ["Единичные экземпляры", "Под заказ", "Лимитированные серии"],
  },
];

const Categories = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-cormorant font-bold mb-4 text-black">
            Категории изделий
          </h2>
          <p className="text-lg font-montserrat text-muted-foreground max-w-2xl mx-auto">
            Откройте для себя мир роскошных украшений и швейцарских часов
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <Card
              key={index}
              className="card-luxury card-3d group cursor-pointer border-0 overflow-hidden"
            >
              <div className="aspect-square relative overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-black opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-cormorant font-semibold mb-3 text-black group-hover:text-gold transition-colors duration-300">
                  {category.title}
                </h3>
                <p className="text-muted-foreground mb-6 font-montserrat">
                  {category.subtitle}
                </p>

                <ul className="space-y-2 mb-6">
                  {category.items.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="text-sm font-montserrat text-muted-foreground flex items-center"
                    >
                      <div className="w-1 h-1 bg-gold rounded-full mr-3"></div>
                      {item}
                    </li>
                  ))}
                </ul>

                <Link
                  to={
                    category.title === "Швейцарские часы"
                      ? "/catalog?category=Часы"
                      : category.title === "Эксклюзивные коллекции"
                      ? "/catalog?category=Эксклюзивные коллекции"
                      : category.title === "Обручальные кольца"
                      ? "/catalog?category=Кольца"
                      : "/catalog"
                  }
                  className="gold-underline text-black font-montserrat font-medium text-sm uppercase tracking-wide"
                >
                  Смотреть все
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
