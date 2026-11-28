import { BookTableSection } from "@/components/home/book-table-section";
import { CategoryGrid } from "@/components/home/category-grid";
import { FeaturedItems } from "@/components/home/featured-items";
import { HeroCarousel } from "@/components/home/hero-carousel";
import { HowItWorks } from "@/components/home/how-it-works";
import { KitchensGallery } from "@/components/home/kitchens-gallery";
import { PromoBanners } from "@/components/home/promo-banners";
import { TopRestaurants } from "@/components/home/top-restaurants";
import { TrustStrip } from "@/components/home/trust-strip";
import { WhyDineVale } from "@/components/home/why-dinevale";
import { categories, featuredItems, heroSlides } from "@/lib/mock/home";
import { howItWorks, kitchenGallery, promoBanners, topRestaurants, whyFeatures } from "@/lib/mock/home-sections";

export default function HomePage() {
  return (
    <>
      <HeroCarousel slides={heroSlides} />
      <TrustStrip />
      <CategoryGrid categories={categories} />
      <FeaturedItems items={featuredItems} />
      <PromoBanners banners={promoBanners} />
      <TopRestaurants restaurants={topRestaurants} />
      <HowItWorks steps={howItWorks} />
      <BookTableSection />
      <WhyDineVale features={whyFeatures} />
      <KitchensGallery images={kitchenGallery} />
    </>
  );
}
