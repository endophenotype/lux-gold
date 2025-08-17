import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, Ruler, Phone } from "lucide-react";
import { useScrollToElement } from "@/hooks/useScrollToElement";

const SizeGuide = () => {
  const scrollToContact = useScrollToElement("contact");
  return (
    <section className="py-20 px-6 bg-light-gray">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-cormorant font-bold mb-6 text-black">
          Как выбрать размер
        </h2>
        <p className="text-lg font-montserrat text-muted-foreground mb-12 max-w-2xl mx-auto">
          Точный размер — залог комфорта. Воспользуйтесь нашими инструментами
          для правильного выбора
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="card-luxury border-0 p-8 text-center group flex flex-col">
            <div className="flex-grow flex flex-col items-center">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Download className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-cormorant font-semibold mb-3 text-black">
                PDF-инструкция
              </h3>
              <p className="font-montserrat text-muted-foreground mb-6 text-sm">
                Подробная инструкция по измерению размера пальца
              </p>
            </div>
            <div className="mt-auto">
              <Button
                className="btn-luxury text-xs ml-2"
                onClick={() => {
                  const link = document.createElement("a");
                  link.href = "/ring_sizer.pdf";
                  link.download = "ring_sizer.pdf";
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
              >
                Скачать PDF
              </Button>
            </div>
          </Card>

          <Card className="card-luxury border-0 p-8 text-center group flex flex-col">
            <div className="flex-grow flex flex-col items-center">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Ruler className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-cormorant font-semibold mb-3 text-black">
                Виртуальная линейка
              </h3>
              <p className="font-montserrat text-muted-foreground mb-6 text-sm">
                Интерактивный инструмент для измерения на экране
              </p>
            </div>
            <div className="mt-auto">
              <Button
                className="btn-luxury text-xs"
                onClick={() => window.open("/ring_sizer.pdf", "_blank")}
              >
                Открыть линейку
              </Button>
            </div>
          </Card>

          <Card className="card-luxury border-0 p-8 text-center group flex flex-col">
            <div className="flex-grow flex flex-col items-center">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Phone className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-cormorant font-semibold mb-3 text-black">
                Бесплатный замер в салоне
              </h3>
              <p className="font-montserrat text-muted-foreground mb-6 text-sm">
                Произведем бесплатный замер в удобное для вас время
              </p>
            </div>
            <div className="mt-auto">
              <Button className="btn-luxury text-xs" onClick={scrollToContact}>
                Записаться на замер
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SizeGuide;
