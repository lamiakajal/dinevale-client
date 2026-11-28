import type {
  Banner,
  Feature,
  GalleryImage,
  RestaurantSummary,
  Step,
  Testimonial,
} from "@/types/sections";

// placeholder data until the restaurant and review APIs are wired up

const allModes = ["Delivery", "Pickup", "Dine-in"];

export const topRestaurants: RestaurantSummary[] = [
  { slug: "grill-house", name: "Grill House", cuisine: "Burgers and fries", rating: 4.8, cover: "/images/restaurants/resto-grill-house-cover.jpg", modes: allModes },
  { slug: "cluck-corner", name: "Cluck Corner", cuisine: "Fried chicken", rating: 4.7, cover: "/images/restaurants/resto-cluck-corner-cover.jpg", modes: allModes },
  { slug: "slice-co", name: "Slice Co", cuisine: "Pizza and pasta", rating: 4.9, cover: "/images/restaurants/resto-slice-co-cover.jpg", modes: allModes },
  { slug: "taco-lane", name: "Taco Lane", cuisine: "Tacos and burritos", rating: 4.6, cover: "/images/restaurants/resto-taco-lane-cover.jpg", modes: allModes },
  { slug: "sunny-side", name: "Sunny Side", cuisine: "Breakfast and brunch", rating: 4.8, cover: "/images/restaurants/resto-sunny-side-cover.jpg", modes: allModes },
  { slug: "sweet-tooth", name: "Sweet Tooth", cuisine: "Desserts and shakes", rating: 4.7, cover: "/images/restaurants/resto-sweet-tooth-cover.jpg", modes: allModes },
];

export const promoBanners: Banner[] = [
  {
    title: "Combo it better",
    text: "Burger, fries and a drink, together at a better price.",
    cta: { label: "Explore combos", href: "/menu" },
    image: "/images/menu/item-classic-cheeseburger.jpg",
    alt: "A cheeseburger on a plate",
  },
  {
    title: "Dinner, your way",
    text: "Reserve a table and pre-order so your food is ready when you arrive.",
    cta: { label: "Book a table", href: "/book-a-table" },
    image: "/images/restaurants/resto-slice-co-interior.jpg",
    alt: "A pizzeria dining room with a wood-fired oven",
  },
];

export const howItWorks: Step[] = [
  { title: "Find your food", text: "Search the menu or pick a category, then filter by price and location." },
  { title: "Choose how", text: "Delivery, pickup or a table: pick what suits the evening." },
  { title: "Order or book", text: "Send your order, or choose a date, time and party size." },
  { title: "Enjoy", text: "Track your order live, or walk in to a table that is waiting." },
];

export const whyFeatures: Feature[] = [
  { icon: "store", title: "Local restaurants", text: "Order from places in your area and support the kitchens you love." },
  { icon: "modes", title: "Three ways to enjoy", text: "Delivery, pickup or dine-in from the same restaurant page." },
  { icon: "reviewed", title: "Reviewed menus", text: "Every item is checked by our team before it goes live." },
  { icon: "tracking", title: "Live order tracking", text: "Follow your order from accepted to delivered." },
  { icon: "reviews", title: "Real reviews", text: "Only guests with a delivered order can leave a review." },
  { icon: "prices", title: "Clear prices", text: "See every price up front, with no surprises later." },
];

export const kitchenGallery: GalleryImage[] = [
  { src: "/images/restaurants/resto-slice-co-interior.jpg", alt: "A chef shaping dough beside a wood-fired oven", caption: "Fired in stone ovens" },
  { src: "/images/restaurants/resto-grill-house-interior.jpg", alt: "An industrial style burger restaurant with an open grill", caption: "Grilled to order" },
  { src: "/images/restaurants/resto-cluck-corner-interior.jpg", alt: "A cheerful fried chicken diner with red booths", caption: "Made for sharing" },
  { src: "/images/restaurants/resto-sweet-tooth-interior.jpg", alt: "A retro dessert parlor with a marble counter", caption: "Something sweet" },
];

// sample reviews, replaced by real reviews once ordering is live
export const testimonials: Testimonial[] = [
  { quote: "Ordered in the afternoon and dinner arrived hot. Booking a table was just as easy.", name: "Aisha R.", detail: "Delivery and dine-in" },
  { quote: "One place for takeaway and weekend reservations. I use it every week.", name: "Daniel M.", detail: "Pickup and dine-in" },
  { quote: "The pre-order saved us time at the restaurant, and the menu is easy to browse.", name: "Priya S.", detail: "Dine-in" },
];
