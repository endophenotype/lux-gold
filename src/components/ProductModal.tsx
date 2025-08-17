import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useScrollToElement } from "@/hooks/useScrollToElement";

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  badge: string;
  category: string;
  details: string;
}

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProductModal = ({ product, isOpen, onClose }: ProductModalProps) => {
  const scrollToContact = useScrollToElement("contact");
  if (!product) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Image Section */}
          <div className="relative">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-64 lg:h-full object-cover"
            />
            <div className="absolute top-4 left-4">
              <Badge className="bg-gold text-black">{product.badge}</Badge>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-8">
            <DialogHeader className="mb-6">
              <div className="flex items-start justify-between">
                <div>
                  <DialogTitle className="text-3xl font-cormorant font-bold text-black mb-2">
                    {product.name}
                  </DialogTitle>
                  <p className="text-muted-foreground font-montserrat">
                    {product.category}
                  </p>
                </div>
              </div>
            </DialogHeader>

            <div className="space-y-6">
              <div className="text-2xl font-cormorant font-semibold text-gold">
                {product.price}
              </div>

              <div>
                <h4 className="font-montserrat font-semibold text-black mb-2">
                  Описание
                </h4>
                <p className="text-muted-foreground font-montserrat leading-relaxed">
                  {product.details}
                </p>
              </div>

              <div>
                <h4 className="font-montserrat font-semibold text-black mb-3">
                  Характеристики
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="font-montserrat text-muted-foreground">
                      Категория
                    </span>
                    <span className="font-montserrat text-black">
                      {product.category}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="font-montserrat text-muted-foreground">
                      Артикул
                    </span>
                    <span className="font-montserrat text-black">
                      #{product.id.toString().padStart(6, "0")}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="font-montserrat text-muted-foreground">
                      Наличие
                    </span>
                    <span className="font-montserrat text-green-600">
                      В наличии
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-4">
                <Button
                  className="btn-luxury w-full"
                  onClick={() => {
                    scrollToContact();
                    onClose();
                  }}
                >
                  Заказать консультацию
                </Button>
              </div>

              <div className="text-sm text-muted-foreground font-montserrat">
                <p>💎 Бесплатная консультация ювелира</p>
                <p>🚚 Доставка по всему миру</p>
                <p>✨ Сертификат подлинности</p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProductModal;
