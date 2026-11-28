import { CategoryGrid } from "@/components/home/category-grid";
import { FeaturedItems } from "@/components/home/featured-items";
import { HeroCarousel } from "@/components/home/hero-carousel";
import { PromoBanners } from "@/components/home/promo-banners";
import { TopRestaurants } from "@/components/home/top-restaurants";
import { TrustStrip } from "@/components/home/trust-strip";
import { categories, featuredItems, heroSlides } from "@/lib/mock/home";
import { promoBanners, topRestaurants } from "@/lib/mock/home-sections";

export default function HomePage() {
  return (
    <>
      <HeroCarousel slides={heroSlides} />
      <TrustStrip />
      <CategoryGrid categories={categories} />
      <FeaturedItems items={featuredItems} />
      <PromoBanners banners={promoBanners} />
      <TopRestaurants restaurants={topRestaurants} />
    </>
  );
}
