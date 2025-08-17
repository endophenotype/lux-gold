import { Button } from "@/components/ui/button";
import { MapPin, Phone, Clock } from "lucide-react";
import { useScrollToElement } from "@/hooks/useScrollToElement";
interface FooterProps {
  onPrivacyClick: () => void;
  onTermsClick: () => void;
}
const Footer = ({ onPrivacyClick, onTermsClick }: FooterProps) => {
  const scrollToContact = useScrollToElement("contact");
  return (
    <footer className="bg-charcoal text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-cormorant font-semibold mb-6">
              Контакты
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold mt-1" />
                <div>
                  <p className="font-montserrat text-sm">
                    Москва, ул. Тверская, 15
                    <br />
                    ТЦ "Премиум", 3 этаж
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gold" />
                <p className="font-montserrat text-sm">+7 (495) 123-45-67</p>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-gold" />
                <p className="font-montserrat text-sm">
                  Ежедневно, 10:00-20:00
                </p>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-cormorant font-semibold mb-6">
              Услуги
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="gold-underline font-montserrat text-sm">
                  Изготовление под заказ
                </a>
              </li>
              <li>
                <a href="#" className="gold-underline font-montserrat text-sm">
                  Реставрация украшений
                </a>
              </li>
              <li>
                <a href="#" className="gold-underline font-montserrat text-sm">
                  Оценка изделий
                </a>
              </li>
              <li>
                <a href="#" className="gold-underline font-montserrat text-sm">
                  Гравировка
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-xl font-cormorant font-semibold mb-6">
              Каталог
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="gold-underline font-montserrat text-sm">
                  Обручальные кольца
                </a>
              </li>
              <li>
                <a href="#" className="gold-underline font-montserrat text-sm">
                  Швейцарские часы
                </a>
              </li>
              <li>
                <a href="#" className="gold-underline font-montserrat text-sm">
                  Эксклюзивные изделия
                </a>
              </li>
              <li>
                <a href="#" className="gold-underline font-montserrat text-sm">
                  Винтажные часы
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-cormorant font-semibold mb-6">
              Новости
            </h3>
            <p className="font-montserrat text-sm mb-4 opacity-80">
              Подпишитесь на рассылку и получайте информацию о новых
              поступлениях
            </p>
            <Button className="btn-secondary w-full text-xs mb-4">
              Подписаться
            </Button>
          </div>
        </div>

        {/* CTA Section */}
        <div className="border-t border-gold border-opacity-30 pt-12 mb-8">
          <div className="text-center">
            <h3 className="text-2xl md:text-3xl font-cormorant font-semibold mb-4">
              Готовы найти свое идеальное украшение?
            </h3>
            <p className="font-montserrat opacity-80 mb-6">
              Наши эксперты ждут вашего звонка
            </p>
            <Button className="btn-primary" onClick={scrollToContact}>
              Записаться на консультацию
            </Button>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white border-opacity-20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6">
              <p className="font-montserrat text-sm opacity-60">
                © 2024 Элитные Украшения. Все права защищены.
              </p>
            </div>
            <div className="flex items-center space-x-6">
              <a
                onClick={onPrivacyClick}
                className="gold-underline font-montserrat text-sm opacity-60"
              >
                Политика конфиденциальности
              </a>
              <a
                onClick={onTermsClick}
                className="gold-underline font-montserrat text-sm opacity-60"
              >
                Условия использования
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
