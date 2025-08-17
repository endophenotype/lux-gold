import { useState, useEffect } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, Filter } from "lucide-react";
import luxuryWatch from "@/assets/luxury-watch.png";
import bracelet from "@/assets/bracelet.png";
import clearance from "@/assets/clearance.jpg";
import goldNecklace from "@/assets/gold-necklace.jpg";
import diamondEarrings from "@/assets/diamond-earrings.jpg";
import heroDiamondRing from "@/assets/hero-diamond-ring.jpg";
import ProductModal from "@/components/ProductModal";

const allProducts = [
  {
    id: 1,
    name: "Rolex Submariner",
    description: "Легендарные швейцарские часы для дайвинга",
    price: "По запросу",
    image: luxuryWatch,
    badge: "Эксклюзив",
    category: "Часы",
    details:
      "Часы Rolex Submariner — это воплощение надежности и точности. Созданные для профессиональных дайверов, они способны выдержать давление на глубине до 300 метров.",
  },
  {
    id: 2,
    name: "Золотое колье с подвеской",
    description: "Элегантное украшение из золота 750 пробы",
    price: "От $5,000",
    image: goldNecklace,
    badge: "Хит продаж",
    category: "Колье",
    details:
      "Изысканное золотое колье, выполненное из золота высшей 750 пробы. Каждая деталь тщательно проработана мастерами ювелирного дела.",
  },
  {
    id: 3,
    name: "Бриллиантовые серьги",
    description: "Классические серьги с бриллиантами 2 карата",
    price: "От $12,000",
    image: diamondEarrings,
    badge: "Премиум",
    category: "Серьги",
    details:
      "Роскошные серьги с натуральными бриллиантами общим весом 2 карата. Безупречная огранка обеспечивает максимальное сияние камней.",
  },
  {
    id: 4,
    name: "Обручальное кольцо с бриллиантом",
    description: "Классическое кольцо с центральным бриллиантом 1 карат",
    price: "От $8,000",
    image: heroDiamondRing,
    badge: "Новинка",
    category: "Кольца",
    details:
      "Символ вечной любви — обручальное кольцо с центральным бриллиантом идеальной огранки. Изготовлено из платины высшей пробы.",
  },
  {
    id: 5,
    name: "Patek Philippe Calatrava",
    description: "Классические швейцарские часы с ручным заводом",
    price: "По запросу",
    image: clearance,
    badge: "Эксклюзив",
    category: "Часы",
    details:
      "Часы Patek Philippe Calatrava — эталон классических швейцарских часов. Минималистичный дизайн и превосходное качество.",
  },
  {
    id: 6,
    name: "Золотой браслет",
    description: "Изящный браслет из розового золота",
    price: "От $3,500",
    image: bracelet,
    badge: "Популярный",
    category: "Браслеты",
    details:
      "Элегантный браслет из розового золота 585 пробы. Утонченный дизайн подчеркнет изящество вашего запястья.",
  },
];

const categories = [
  "Все",
  "Кольца",
  "Серьги",
  "Колье",
  "Браслеты",
  "Часы",
  "Эксклюзивные коллекции",
];
const sortOptions = [
  { value: "price-asc", label: "По возрастанию цены" },
  { value: "price-desc", label: "По убыванию цены" },
  { value: "name", label: "По названию" },
  { value: "popular", label: "Популярные" },
];

const Catalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  // Получаем категорию из query-параметра, если есть
  const initialCategory = (() => {
    const param = searchParams.get("category");
    if (param && categories.includes(param)) return param;
    return "Все";
  })();

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState("popular");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Синхронизация selectedCategory при изменении query-параметра
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const param = params.get("category");
    if (param && categories.includes(param)) {
      setSelectedCategory(param);
    }
  }, [location.search]);

  // Фильтрация товаров
  const filteredProducts = allProducts.filter((product) => {
    if (selectedCategory === "Все") return true;
    if (selectedCategory === "Эксклюзивные коллекции") {
      // Включаем только нужные товары
      const exclusiveNames = [
        "Золотой браслет",
        "Золотое колье с подвеской",
        "Обручальное кольцо с бриллиантом",
        "Бриллиантовые серьги",
      ];
      return exclusiveNames.includes(product.name);
    }
    return product.category === selectedCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "name":
        return a.name.localeCompare(b.name);
      case "price-asc":
        return a.price.localeCompare(b.price);
      case "price-desc":
        return b.price.localeCompare(a.price);
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-light-gray py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center text-muted-foreground hover:text-gold transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Вернуться на главную
          </Link>
          <h1 className="text-4xl md:text-5xl font-cormorant font-bold text-black mb-4">
            Каталог изделий
          </h1>
          <p className="text-lg font-montserrat text-muted-foreground">
            Полная коллекция эксклюзивных украшений и швейцарских часов
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="py-8 px-6 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={
                    selectedCategory === category ? "default" : "outline"
                  }
                  onClick={() => {
                    if (category === "Все") {
                      setSearchParams({});
                      setSelectedCategory("Все");
                    } else {
                      setSearchParams({ category });
                    }
                  }}
                  className={selectedCategory === category ? "btn-luxury" : ""}
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-4">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Сортировать по" />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 h-full">
            {sortedProducts.map((product) => (
              <Card
                key={product.id}
                className="card-luxury group border-0 overflow-hidden"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-gold text-black">
                      {product.badge}
                    </Badge>
                  </div>
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </div>

                <div className="p-6 flex flex-col min-h-[300px] flex-1">
                  <h3 className="text-xl font-cormorant font-semibold mb-2 text-black">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground mb-4 font-montserrat text-sm">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between mb-6">
                    <span className="text-lg font-cormorant font-semibold text-gold">
                      {product.price}
                    </span>
                  </div>

                  <Button
                    className="btn-luxury w-full mt-auto"
                    onClick={() => setSelectedProduct(product)}
                  >
                    Подробнее
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {sortedProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground font-montserrat">
                В данной категории пока нет товаров
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};

export default Catalog;
