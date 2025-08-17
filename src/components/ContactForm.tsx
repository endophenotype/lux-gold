import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";

const ContactForm = () => {
  return (
    <section id="contact" className="py-20 px-6 bg-black text-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-cormorant font-bold mb-6">
            Запросить консультацию
          </h2>
          <p className="text-lg font-montserrat opacity-80 max-w-2xl mx-auto">
            Наши эксперты подберут идеальное украшение или часы специально для вас
          </p>
        </div>
        
        <Card className="card-luxury bg-white text-black border-0 p-8 md:p-12">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="font-montserrat font-medium">
                  Имя *
                </Label>
                <Input 
                  id="name"
                  placeholder="Ваше имя"
                  className="border-light-gray focus:border-gold focus:ring-gold"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="font-montserrat font-medium">
                  Телефон *
                </Label>
                <Input 
                  id="phone"
                  placeholder="+7 (999) 123-45-67"
                  className="border-light-gray focus:border-gold focus:ring-gold"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="interest" className="font-montserrat font-medium">
                Интересующий товар
              </Label>
              <Input 
                id="interest"
                placeholder="Например: обручальные кольца, Rolex Submariner"
                className="border-light-gray focus:border-gold focus:ring-gold"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="message" className="font-montserrat font-medium">
                Дополнительные пожелания
              </Label>
              <Textarea 
                id="message"
                placeholder="Расскажите о ваших предпочтениях..."
                rows={4}
                className="border-light-gray focus:border-gold focus:ring-gold resize-none"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="catalog"
                className="border-gold data-[state=checked]:bg-gold data-[state=checked]:border-gold"
              />
              <Label htmlFor="catalog" className="font-montserrat text-sm">
                Хочу получить каталог новинок
              </Label>
            </div>
            
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="privacy"
                className="border-gold data-[state=checked]:bg-gold data-[state=checked]:border-gold"
              />
              <Label htmlFor="privacy" className="font-montserrat text-sm">
                Согласен с политикой конфиденциальности *
              </Label>
            </div>
            
            <Button className="btn-luxury w-full md:w-auto px-12">
              Заказать консультацию
            </Button>
          </form>
        </Card>
      </div>
    </section>
  );
};

export default ContactForm;