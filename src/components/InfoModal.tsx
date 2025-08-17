import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: "privacy" | "terms";
}

const InfoModal = ({ isOpen, onClose, title, content }: InfoModalProps) => {
  const privacyContent = (
    <div className="space-y-6 text-sm leading-relaxed">
      <div>
        <h3 className="font-bold text-base mb-3">1. Общие положения</h3>
        <p className="text-muted-foreground">
          Настоящая Политика регулирует обработку персональных данных
          пользователей сайта "LuxGold", продающего эксклюзивные украшения и
          швейцарские часы. Использование сайта означает согласие с настоящей
          Политикой.
        </p>
      </div>

      <div>
        <h3 className="font-bold text-base mb-3">
          2. Сбор персональных данных
        </h3>
        <p className="text-muted-foreground mb-2">
          Мы можем собирать следующую информацию:
        </p>
        <ul className="list-disc list-inside text-muted-foreground space-y-1">
          <li>Имя и фамилия</li>
          <li>Контактный номер телефона</li>
          <li>Информация о заказах и предпочтениях</li>
        </ul>
      </div>

      <div>
        <h3 className="font-bold text-base mb-3">3. Использование данных</h3>
        <p className="text-muted-foreground mb-2">
          Собранная информация используется для:
        </p>
        <ul className="list-disc list-inside text-muted-foreground space-y-1">
          <li>Обработки заказов и предоставления услуг</li>
          <li>
            Связи с клиентами по вопросам заказов и гарантийного обслуживания
          </li>
          <li>Улучшения сервиса и ассортимента</li>
          <li>Информирования о новых услугах (при согласии)</li>
        </ul>
      </div>

      <div>
        <h3 className="font-bold text-base mb-3">4. Защита данных</h3>
        <p className="text-muted-foreground">
          Принимаем технические и организационные меры для защиты ваших данных
          от несанкционированного доступа, утраты или разглашения.
        </p>
      </div>

      <div>
        <h3 className="font-bold text-base mb-3">5. Контакты</h3>
        <p className="text-muted-foreground">
          По вопросам обработки персональных данных обращайтесь по адресу:
          example22@mail.ru
        </p>
      </div>
    </div>
  );

  const termsContent = (
    <div className="space-y-6 text-sm leading-relaxed">
      <div>
        <h3 className="font-bold text-base mb-3">1. Предмет договора</h3>
        <p className="text-muted-foreground">
          Сайт "LuxGold" предоставляет возможность ознакомления с ассортиментом
          эксклюзивных украшений и швейцарских часов с пожизненной гарантией и
          бронирования заинтересовавших вас украшений.
        </p>
      </div>

      <div>
        <h3 className="font-bold text-base mb-3">
          2. Порядок оформления заказа
        </h3>
        <ul className="list-disc list-inside text-muted-foreground space-y-1">
          <li>Заказ оформляется через сайт или по телефону</li>
          <li>Подтверждение заказа происходит по телефону</li>
          <li>Оплата: банковским переводом или наличными при получении</li>
        </ul>
      </div>

      <div>
        <h3 className="font-bold text-base mb-3">3. Стоимость и получение</h3>
        <ul className="list-disc list-inside text-muted-foreground space-y-1">
          <li>Цены указаны на сайте и могут изменяться</li>
          <li>Возможна оплата наличными</li>
          <li>
            При получении проверяйте комплектность и отсутствие повреждений
          </li>
        </ul>
      </div>

      <div>
        <h3 className="font-bold text-base mb-3">4. Возврат и обмен</h3>
        <p className="text-muted-foreground">
          Возврат/обмен товара надлежащего качества возможен в течение 14 дней с
          момента получения при сохранении товарного вида, упаковки и
          документов. Гарантийные случаи регулируются отдельно.
        </p>
      </div>
      <div>
        <h3 className="font-bold text-base mb-3">5. Пожизненная гарантия</h3>
        <p className="text-muted-foreground">
          На все часы и украшения предоставляется пожизненная гарантия от
          производственных дефектов. Не распространяется на повреждения от
          неправильного использования, износа, несанкционированного ремонта или
          стихийных бедствий. Подробности - в гарантийном талоне.
        </p>
      </div>
      <div>
        <h3 className="font-bold text-base mb-3">6. Ответственность</h3>
        <p className="text-muted-foreground">
          Администрация сайта не несет ответственности за:
          <br />
          5.1. Задержки/сбои, вызванные действиями платежных систем, банков,
          форс-мажором или техническими проблемами вне нашего контроля.
          <br />
          5.2. Изображения товаров на сайте могут отличаться от реальных.
          <br />
          5.3. Сайт не отвечает за неполадки из-за отсутствия у пользователя
          необходимых технических средств.
        </p>
      </div>
    </div>
  );

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="sm:max-w-2xl max-h-80vh rounded-lg overflow-hidden">
        <DialogHeader>
          <DialogTitle className="text-xl font-heading font-bold">
            {title}
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="h-[60vh] pr-4">
          <ScrollAreaPrimitive.Viewport className="h-full w-full rounded-[inherit]">
            {content === "privacy" ? privacyContent : termsContent}
          </ScrollAreaPrimitive.Viewport>
          <ScrollBar />
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default InfoModal;
