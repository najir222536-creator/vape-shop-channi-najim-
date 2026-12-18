import { JsonLd } from "@/components/seo/JsonLd";
import { Header } from "@/components/sections/Header";
import { HeroBannerSlot } from "@/components/sections/HeroBannerSlot";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProductCatalog } from "@/components/sections/ProductCatalog";
import { AboutSection } from "@/components/sections/AboutSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { WhyChooseAndFaq } from "@/components/sections/WhyChooseAndFaq";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <Header />
      <main id="main-content" className="flex-1 bg-zinc-950">
        <HeroBannerSlot />
        <HeroSection />
        <ProductCatalog />
        <AboutSection />
        <ReviewsSection />
        <WhyChooseAndFaq />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
