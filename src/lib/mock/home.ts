import type { Category, HeroSlide, MenuItemSummary } from "@/types/home";

// placeholder data until the menu API is wired up

export const heroSlides: HeroSlide[] = [
  {
    eyebrow: "DELIVERY",
    title: "Hot, fresh food at your door",
    text: "Burgers, pizza, fried chicken and more from restaurants near you, in one cart.",
    primary: { label: "Order online", href: "/menu" },
    secondary: { label: "Browse restaurants", href: "/restaurants" },
    image: "/images/hero/hero-01.jpg",
    alt: "A double cheeseburger on a wooden table",
  },
  {
    eyebrow: "DINE-IN",
    title: "Book a table at your favorite spot",
    text: "Pick a date, a time and your party size, and pre-order your food if you like.",
    primary: { label: "Book a table", href: "/book-a-table" },
    secondary: { label: "See restaurants", href: "/restaurants" },
    image: "/images/hero/hero-02.jpg",
    alt: "A rustic pizzeria dining room with a wood-fired oven",
  },
  {
    eyebrow: "PIZZA",
    title: "Wood-fired, stretched and served hot",
    text: "Order a pie for delivery or pickup from the best local pizzerias.",
    primary: { label: "Order pizza", href: "/menu?category=pizza" },
    secondary: { label: "Browse menu", href: "/menu" },
    image: "/images/hero/hero-03.jpg",
    alt: "A pepperoni pizza on a wooden board",
  },
  {
    eyebrow: "FRIED CHICKEN",
    title: "Crispy, golden and made to share",
    text: "Buckets, wings and tenders from the neighborhood favorites.",
    primary: { label: "Order now", href: "/menu?category=fried-chicken" },
    secondary: { label: "Browse menu", href: "/menu" },
    image: "/images/hero/hero-04.jpg",
    alt: "A bucket of crispy fried chicken",
  },
  {
    eyebrow: "DESSERTS",
    title: "Save room for something sweet",
    text: "Brownies, cheesecake and shakes, delivered or enjoyed at the restaurant.",
    primary: { label: "Order dessert", href: "/menu?category=desserts" },
    secondary: { label: "See restaurants", href: "/restaurants" },
    image: "/images/hero/hero-05.jpg",
    alt: "A warm brownie with vanilla ice cream",
  },
];

export const categories: Category[] = [
  { slug: "burgers", name: "Burgers", image: "/images/categories/cat-burgers.jpg" },
  { slug: "pizza", name: "Pizza", image: "/images/categories/cat-pizza.jpg" },
  { slug: "fried-chicken", name: "Fried chicken", image: "/images/categories/cat-fried-chicken.jpg" },
  { slug: "wings", name: "Wings and tenders", image: "/images/categories/cat-wings.jpg" },
  { slug: "sides", name: "Fries and sides", image: "/images/categories/cat-sides.jpg" },
  { slug: "sandwiches", name: "Hot dogs and sandwiches", image: "/images/categories/cat-sandwiches.jpg" },
  { slug: "tacos", name: "Tacos and burritos", image: "/images/categories/cat-tacos.jpg" },
  { slug: "pasta", name: "Pasta and mac and cheese", image: "/images/categories/cat-pasta.jpg" },
  { slug: "salads", name: "Salads and bowls", image: "/images/categories/cat-salads.jpg" },
  { slug: "breakfast", name: "Breakfast", image: "/images/categories/cat-breakfast.jpg" },
  { slug: "desserts", name: "Desserts and shakes", image: "/images/categories/cat-desserts.jpg" },
  { slug: "drinks", name: "Drinks", image: "/images/categories/cat-drinks.jpg" },
];

export const featuredItems: MenuItemSummary[] = [
  { id: "classic-cheeseburger", name: "Classic Cheeseburger", category: "Burgers", restaurant: "Grill House", price: 9.5, rating: 4.8, image: "/images/menu/item-classic-cheeseburger.jpg", badge: "Popular" },
  { id: "pepperoni-pizza", name: "Pepperoni Pizza", category: "Pizza", restaurant: "Slice Co", price: 12, rating: 4.9, image: "/images/menu/item-pepperoni-pizza.jpg" },
  { id: "crispy-chicken-bucket", name: "Crispy Chicken Bucket", category: "Fried chicken", restaurant: "Cluck Corner", price: 14, rating: 4.7, image: "/images/menu/item-crispy-chicken-bucket.jpg", badge: "Popular" },
  { id: "buffalo-wings", name: "Buffalo Wings", category: "Wings", restaurant: "Cluck Corner", price: 10.5, rating: 4.7, image: "/images/menu/item-buffalo-wings.jpg" },
  { id: "loaded-cheese-fries", name: "Loaded Cheese Fries", category: "Sides", restaurant: "Grill House", price: 6.5, rating: 4.6, image: "/images/menu/item-loaded-cheese-fries.jpg" },
  { id: "beef-tacos", name: "Beef Tacos", category: "Tacos", restaurant: "Taco Lane", price: 8.75, rating: 4.6, image: "/images/menu/item-beef-tacos.jpg" },
  { id: "new-york-cheesecake-slice", name: "New York Cheesecake", category: "Desserts", restaurant: "Sweet Tooth", price: 7.25, rating: 4.8, image: "/images/menu/item-new-york-cheesecake-slice.jpg", badge: "New" },
  { id: "oreo-style-cookie-milkshake", name: "Cookie Milkshake", category: "Desserts", restaurant: "Sweet Tooth", price: 6.25, rating: 4.7, image: "/images/menu/item-oreo-style-cookie-milkshake.jpg" },
];
