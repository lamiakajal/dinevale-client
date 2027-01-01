import { Suspense } from "react";
import { BookTableSection } from "@/components/home/book-table-section";
import { CategoriesSection } from "@/components/home/categories-section";
import { ConciergeBanner } from "@/components/home/concierge-banner";
import { EditorialHero } from "@/components/home/editorial-hero";
import { FeaturedSection } from "@/components/home/featured-section";
import { HowItWorks } from "@/components/home/how-it-works";
import { KitchensGallery } from "@/components/home/kitchens-gallery";
import { PartnerCta } from "@/components/home/partner-cta";
import { TopRestaurantsSection } from "@/components/home/top-restaurants-section";
import { SectionSkeleton } from "@/components/shared/section-skeleton";
import { howItWorks, kitchenGallery } from "@/lib/mock/home-sections";

export default function HomePage() {
  return (
    <>
      <EditorialHero />
      <Suspense fallback={<SectionSkeleton />}>
        <CategoriesSection />
      </Suspense>
      <Suspense fallback={<SectionSkeleton height="h-96" />}>
        <FeaturedSection />
      </Suspense>
      <ConciergeBanner />
      <Suspense fallback={<SectionSkeleton height="h-96" />}>
        <TopRestaurantsSection />
      </Suspense>
      <HowItWorks steps={howItWorks} />
      <BookTableSection />
      <KitchensGallery images={kitchenGallery} />
      <PartnerCta />
    </>
  );
}
