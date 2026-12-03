import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Tina's Treats",
  tagline: "Cookies, biscotti and banana bread in Toronto, plus seasonal cookie menus and custom orders.",
  category: "Cookies and baked treats",
  schemaType: "Bakery",
  area: "Toronto, ON",
  siteUrl: "https://tinas-treats-ca.vercel.app",

  theme: {
    preset: "bakery-pastel",
    colors: { accent: "#da5e85" },
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Cookies in Toronto",
    headline: "Cookies, biscotti and banana bread",
    subhead: "Tina's Treats is a Toronto bakery making cookies, biscotti and banana bread, including seasonal menus and custom cookie orders with packaging and stickers. The Christmas cookie menu is available for pickup or delivery through December 24. Order by Instagram message or email tinastreatsto@gmail.com.",
    primaryCta: { label: "Order by Instagram DM", href: "https://ig.me/m/tinastreatsto" },
    images: [
      { src: "/images/post-10.jpg", alt: "Brown butter chocolate chip cookies from Tina's Treats", width: 1080, height: 1351 },
      { src: "/images/post-1.jpg", alt: "A gift box of individually packaged cookies from Tina's Treats", width: 480, height: 853 },
      { src: "/images/post-12.jpg", alt: "White chocolate pistachio cookies from Tina's Treats", width: 480, height: 853 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Cookies, biscotti and banana bread",
    "Seasonal cookie menus and custom orders",
    "Christmas menu through December 24",
    "Order by Instagram message or email",
  ],

  about: {
    title: "Welcome to Tina's Treats",
    body: [
      "Tina's Treats bakes cookies, biscotti and banana bread in Toronto and the GTA. Favourites include brown butter chocolate chip, lemon poppyseed, white chocolate pistachio and s'mores cookies, with custom orders packed individually and finished with stickers.",
      "A Christmas cookie menu is available for pickup or delivery through December 24, and custom cookie orders are available through December. Send an Instagram message or email tinastreatsto@gmail.com to order.",
    ],
    image: { src: "/images/post-10.jpg", alt: "Brown butter chocolate chip cookies from Tina's Treats", width: 1080, height: 1351 },
  },

  menu: {
    label: "Menu",
    title: "Cookies and treats",
    variant: "list",
    showPrices: false,
    priceNote: "Message or email for current pricing, pickup and delivery. Prices were not listed on recent posts.",
    groups: [
      {
        title: "Cookies and treats",
        items: [
          { name: "Brown butter chocolate chip cookies", description: "A regular favourite, also available individually packaged with stickers." },
          { name: "Lemon poppyseed cookies", description: "Lemon cookie dough with poppyseeds and white chocolate chips." },
          { name: "White chocolate pistachio cookies", description: "Stuffed with pistachio cream, drizzled and topped with pistachios." },
          { name: "S'mores cookies", description: "A popular flavour from pop-ups." },
          { name: "Biscotti" },
          { name: "Banana bread" },
        ],
      },
      {
        title: "Christmas cookie menu",
        items: [
          { name: "Red velvet", description: "On the Christmas cookie menu, available for pickup or delivery through December 24." },
          { name: "Biscoff Christmas Crack" },
          { name: "Christmas M&M" },
          { name: "Nutella pistachio" },
          { name: "Cosmic candy cane" },
          { name: "Toblerone" },
        ],
      },
      {
        title: "Custom orders",
        items: [
          { name: "Custom cookie orders", description: "Available through December for events and gifts, including custom packaging and stickers." },
        ],
      },
    ],
    footnote: "Order by Instagram message or email tinastreatsto@gmail.com.",
  },

  gallery: {
    title: "Recent treats",
    items: [
      { src: "/images/post-10.jpg", width: 1080, height: 1351, alt: "Brown butter chocolate chip cookies from Tina's Treats", caption: "Brown butter chocolate chip cookies", href: "https://www.instagram.com/p/DcRTzRCmxHB/" },
      { src: "/images/post-1.jpg", width: 480, height: 853, alt: "A gift box of individually packaged cookies from Tina's Treats", caption: "A custom cookie gift box", href: "https://www.instagram.com/reel/DgdTEdhPU50/" },
      { src: "/images/post-12.jpg", width: 480, height: 853, alt: "White chocolate pistachio cookies from Tina's Treats", caption: "White chocolate pistachio cookies", href: "https://www.instagram.com/reel/DcJ9WIxoHyA/" },
      { src: "/images/post-6.jpg", width: 480, height: 853, alt: "S'mores cookies from Tina's Treats", caption: "S'mores cookies", href: "https://www.instagram.com/reel/DdjkKTtxR75/" },
      { src: "/images/post-4.jpg", width: 1350, height: 1688, alt: "Pumpkin cream cheese treats from Tina's Treats", caption: "A seasonal pumpkin treat", href: "https://www.instagram.com/p/DeE4vByx4W7/" },
      { src: "/images/post-9.jpg", width: 480, height: 853, alt: "A close up of a chocolate chip cookie from Tina's Treats", caption: "A chocolate chip cookie", href: "https://www.instagram.com/reel/DcY5tDZxlHX/" },
      { src: "/images/post-11.jpg", width: 480, height: 853, alt: "Lemon poppyseed cookies from Tina's Treats", caption: "Lemon poppyseed cookies", href: "https://www.instagram.com/reel/DcPEYU4IoQo/" },
      { src: "/images/post-2.jpg", width: 1080, height: 1358, alt: "The Christmas cookie menu from Tina's Treats", caption: "The Christmas cookie menu", href: "https://www.instagram.com/p/DgaRDodB43Z/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "tinastreatsto",
    embeds: ["https://www.instagram.com/p/DcRTzRCmxHB/", "https://www.instagram.com/p/DgaRDodB43Z/", "https://www.instagram.com/p/DeE4vByx4W7/"],
  },

  order: {
    label: "How to order",
    title: "Order cookies",
    intro: "Send an Instagram message or email tinastreatsto@gmail.com. The Christmas cookie menu is available for pickup or delivery through December 24, and custom orders are available through December.",
    headerCtaLabel: "DM to order",
    dmMessage: "Hi Tina's Treats! I would like to place an order.\nPreferred pickup or delivery date:\nFlavours and quantity:\nCustom packaging notes:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/tinastreatsto" },
      { label: "Email Tina's Treats", href: "mailto:tinastreatsto@gmail.com" },
    ],
    note: "Toronto and the GTA. Christmas cookie menu: pickup or delivery through December 24.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "Send an Instagram message or email tinastreatsto@gmail.com." },
    { q: "What do you bake?", a: "Cookies, biscotti and banana bread, including seasonal menus and custom cookie orders." },
    { q: "Is there a Christmas menu?", a: "Yes. A Christmas cookie menu is available for pickup or delivery through December 24." },
    { q: "Where are you based?", a: "Toronto and the GTA." },
  ],

  contact: {
    title: "Contact",
    area: "Toronto, ON",
    email: "tinastreatsto@gmail.com",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/tinastreatsto/" },
    ],
  },

  seo: {
    title: "Tina's Treats | Cookies in Toronto",
    description: "Toronto cookies, biscotti and banana bread, plus a Christmas cookie menu through December 24 and custom orders. Order by Instagram message or email.",
    keywords: ["Tina's Treats", "Toronto cookies", "Christmas cookies Toronto", "custom cookies Toronto"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
