import { Shield, Award, Gem, Lock } from "lucide-react";

const advantages = [
  {
    icon: Shield,
    title: "Пожизненная гарантия",
    description: "На все изделия собственного производства"
  },
  {
    icon: Gem,
    title: "Бесплатная гравировка",
    description: "Персонализация любого украшения"
  },
  {
    icon: Award,
    title: "Экспертная оценка",
    description: "Профессиональная оценка ваших украшений"
  },
  {
    icon: Lock,
    title: "Конфиденциальность",
    description: "Полная анонимность всех сделок"
  }
];

const Advantages = () => {
  return (
    <section className="py-20 px-6 bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-cormorant font-bold mb-4">
            Наши преимущества
          </h2>
          <p className="text-lg font-montserrat opacity-80 max-w-2xl mx-auto">
            Почему клиенты выбирают именно нас
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {advantages.map((advantage, index) => (
            <div 
              key={index}
              className="text-center group"
            >
              <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <advantage.icon className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-cormorant font-semibold mb-3">
                {advantage.title}
              </h3>
              <p className="font-montserrat opacity-80 text-sm leading-relaxed">
                {advantage.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Advantages;