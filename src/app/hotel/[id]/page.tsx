import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PromoBar } from "@/components/layout/PromoBar";
import {
  HotelGallery,
  HotelHeader,
  TabsNavigation,
  OverviewSection,
  HighlightsSection,
  AmenitiesSection,
  RoomDetailsSection,
  RoomSelectionSection,
  ReviewsSection,
  PoliciesSection,
  RatingCard,
  MapCard,
  NearbyPlaces,
} from "@/components/hotel";
import { getHotelBySlug, DATE_AVAILABILITY } from "@/data/mock/hotelDetail";
import { AdsSidebar } from "@/components/search/AdsSidebar";

interface HotelDetailPageProps {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    checkin?: string;
    checkout?: string;
    guests?: string;
    rooms?: string;
  }>;
}

export async function generateMetadata({ params }: HotelDetailPageProps) {
  const { id } = await params;
  const hotel = getHotelBySlug(id);

  if (!hotel) {
    return {
      title: "Hotel Not Found | Madinah Spaces",
    };
  }

  return {
    title: `${hotel.name} | Madinah Spaces`,
    description: hotel.description.slice(0, 160),
  };
}

export default async function HotelDetailPage({
  params,
  searchParams,
}: HotelDetailPageProps) {
  const { id } = await params;
  const search = await searchParams;

  const hotel = getHotelBySlug(id);

  if (!hotel) {
    notFound();
  }

  const checkin = search.checkin || "2026-01-29";
  const checkout = search.checkout || "2026-01-30";
  const guests = Number(search.guests) || 2;
  const rooms = Number(search.rooms) || 1;

  return (
    <div className="min-h-screen bg-gray-50">
      <PromoBar />
      <Header />

      {/* Gallery */}
      <HotelGallery images={hotel.images} hotelName={hotel.name} />

      {/* Tabs Navigation */}
      <TabsNavigation />

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* Hotel Header */}
        <HotelHeader
          name={hotel.name}
          rating={hotel.rating}
          ratingLabel={hotel.ratingLabel}
          reviewCount={hotel.reviewCount}
          price={hotel.price}
          originalPrice={hotel.originalPrice}
          starRating={hotel.starRating}
        />

        {/* Two Column Layout */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
          {/* Main Content */}
          <main className="space-y-8">
            <OverviewSection
              description={hotel.description}
              rating={hotel.rating}
              ratingLabel={hotel.ratingLabel}
              reviewCount={hotel.reviewCount}
              ratingCategories={hotel.ratingCategories}
            />

            <HighlightsSection highlights={hotel.highlights} />

            <AmenitiesSection amenities={hotel.amenities} />

            <RoomDetailsSection
              checkin={checkin}
              checkout={checkout}
              guests={guests}
              rooms={rooms}
              dateAvailability={DATE_AVAILABILITY}
            />

            <RoomSelectionSection rooms={hotel.rooms} />

            <ReviewsSection
              rating={hotel.rating}
              ratingLabel={hotel.ratingLabel}
              reviewCount={hotel.reviewCount}
              ratingCategories={hotel.ratingCategories}
              reviews={hotel.reviews}
            />

            <PoliciesSection policies={hotel.policies} />
          </main>

          {/* Sidebar */}
          <aside className="space-y-4">
            <div className="sticky top-[140px] space-y-4">
              <RatingCard
                rating={hotel.rating}
                ratingLabel={hotel.ratingLabel}
                reviewCount={hotel.reviewCount}
                ratingCategories={hotel.ratingCategories}
              />

              <MapCard
                address={hotel.address}
                coordinates={hotel.coordinates}
              />

              <NearbyPlaces places={hotel.nearbyPlaces} />

              {/* Ads */}
              <div className="hidden xl:block">
                <AdsSidebar />
              </div>
            </div>
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
}
