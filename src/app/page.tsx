import { PromoBar } from "@/components/layout/PromoBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/feature/HeroSection";
import { ServiceStrip } from "@/components/feature/ServiceStrip";
import { FeaturedDestinations } from "@/components/feature/FeaturedDestinations";
import { PromotionsSection } from "@/components/feature/PromotionsSection";
import { FlightsHotelsSection } from "@/components/feature/FlightsHotelsSection";
import { ReviewsSection } from "@/components/feature/ReviewsSection";
import { NewsletterSection } from "@/components/feature/NewsletterSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PromoBar />
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ServiceStrip />
        <FeaturedDestinations />
        <PromotionsSection />
        <FlightsHotelsSection />
        <ReviewsSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}
