import { useState } from "react";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import BestSellers from "@/components/BestSellers";
import About from "@/components/About";
import Advantages from "@/components/Advantages";
import SizeGuide from "@/components/SizeGuide";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import InfoModal from "@/components/InfoModal";
const Index = () => {
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [infoModalContent, setInfoModalContent] = useState<"privacy" | "terms">(
    "privacy"
  );
  const handlePrivacyClick = () => {
    setInfoModalContent("privacy");
    setIsInfoModalOpen(true);
  };
  const handleTermsClick = () => {
    setInfoModalContent("terms");
    setIsInfoModalOpen(true);
  };
  return (
    <div className="min-h-screen">
      <Hero />
      <Categories />
      <BestSellers />
      <About />
      <Advantages />
      <SizeGuide />
      <ContactForm />
      <Footer
        onPrivacyClick={handlePrivacyClick}
        onTermsClick={handleTermsClick}
      />
      <InfoModal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
        title={
          infoModalContent === "privacy"
            ? "Политика конфиденциальности"
            : "Условия использования"
        }
        content={infoModalContent}
      />
    </div>
  );
};

export default Index;
