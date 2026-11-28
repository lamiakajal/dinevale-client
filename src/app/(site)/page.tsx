import { HeroCarousel } from "@/components/home/hero-carousel";
import { heroSlides } from "@/lib/mock/home";

export default function HomePage() {
  return <HeroCarousel slides={heroSlides} />;
}
