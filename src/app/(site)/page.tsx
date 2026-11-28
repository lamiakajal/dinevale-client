import { CategoryGrid } from "@/components/home/category-grid";
import { FeaturedItems } from "@/components/home/featured-items";
import { HeroCarousel } from "@/components/home/hero-carousel";
import { categories, featuredItems, heroSlides } from "@/lib/mock/home";

export default function HomePage() {
  return (
    <>
      <HeroCarousel slides={heroSlides} />
      <CategoryGrid categories={categories} />
      <FeaturedItems items={featuredItems} />
    </>
  );
}
