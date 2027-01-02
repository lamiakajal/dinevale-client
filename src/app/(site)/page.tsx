import { Suspense } from "react";
import { BookTableSection } from "@/components/home/book-table-section";
import { CategoriesSection } from "@/components/home/categories-section";
import { ConciergeBanner } from "@/components/home/concierge-banner";
import { EditorialHero } from "@/components/home/editorial-hero";
import { FeaturedSection } from "@/components/home/featured-section";
import { HowItWorks } from "@/components/home/how-it-works";
import { KitchensGallery } from "@/components/home/kitchens-gallery";
import { MarqueeRibbons } from "@/components/home/marquee-ribbons";
import { PartnerCta } from "@/components/home/partner-cta";
import { PromoBanners } from "@/components/home/promo-banners";
import { TopRestaurantsSection } from "@/components/home/top-restaurants-section";
import { TrustStrip } from "@/components/home/trust-strip";
import { WhyDineVale } from "@/components/home/why-dinevale";
import { SectionSkeleton } from "@/components/shared/section-skeleton";
import { howItWorks, kitchenGallery, promoBanners, whyFeatures } from "@/lib/mock/home-sections";

export default function HomePage() {
  return (
    <>
      <EditorialHero />
      <MarqueeRibbons />
      <TrustStrip />
      <Suspense fallback={<SectionSkeleton />}>
        <CategoriesSection />
      </Suspense>
      <Suspense fallback={<SectionSkeleton height="h-96" />}>
        <FeaturedSection />
      </Suspense>
      <PromoBanners banners={promoBanners} />
      <ConciergeBanner />
      <Suspense fallback={<SectionSkeleton height="h-96" />}>
        <TopRestaurantsSection />
      </Suspense>
      <HowItWorks steps={howItWorks} />
      <BookTableSection />
      <WhyDineVale features={whyFeatures} />
      <KitchensGallery images={kitchenGallery} />
      <PartnerCta />
    </>
  );
}
