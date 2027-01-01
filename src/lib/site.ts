export const siteConfig = {
  name: "DineVale",
  description: "Order delivery or pickup, or book a table, from local restaurants.",
  // the live address, set NEXT_PUBLIC_SITE_URL when the site is deployed
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "lamiakajal@gmail.com",
  author: { name: "Lamia Kajal", url: "https://lamiakajal.com" },
  social: {
    x: "https://x.com/lamiakajal",
    facebook: "https://www.facebook.com/lamiakajalofficial",
    github: "https://github.com/lamiakajal/dinevale-client",
  },
  navLinks: [
    { label: "Food Delivery", href: "/restaurants?mode=delivery" },
    { label: "Pickup", href: "/restaurants?mode=pickup" },
    { label: "Table Booking", href: "/book-a-table" },
  ],
  footerGroups: [
    {
      title: "Explore",
      links: [
        { label: "Browse menu", href: "/menu" },
        { label: "Restaurants", href: "/restaurants" },
        { label: "Book a table", href: "/book-a-table" },
      ],
    },
    {
      title: "Account",
      links: [
        { label: "Sign in", href: "/sign-in" },
        { label: "Sign up", href: "/sign-up" },
        { label: "Dashboard", href: "/dashboard" },
      ],
    },
  ],
};
