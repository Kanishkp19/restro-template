// data/restaurantData.js — All content for Ember & Salt

export const restaurant = {
  name: "Ember & Salt",
  tagline: "Where fire meets flavor.",
  cuisine: "Modern European",
  city: "Jaipur",
  yearEstablished: 2019,
  phone: "+91 98765 43210",
  email: "hello@emberandsalt.com",
  address: "12 MG Road, C-Scheme, Jaipur, Rajasthan 302001",
  googleMapsUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.5!2d75.7873!3d26.9124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDU0JzQ0LjYiTiA3NcKwNDcnMTQuMyJF!5e0!3m2!1sen!2sin!4v1234567890",
  instagram: "https://instagram.com/emberandsalt",
  facebook: "https://facebook.com/emberandsalt",
  metaDescription: "Ember & Salt is a modern European restaurant in Jaipur serving seasonal dishes crafted from local ingredients. Reserve your table today.",
};

export const hours = [
  { day: "Monday",    hours: "12:00 PM – 10:00 PM", closed: false },
  { day: "Tuesday",   hours: "12:00 PM – 10:00 PM", closed: false },
  { day: "Wednesday", hours: "12:00 PM – 10:00 PM", closed: false },
  { day: "Thursday",  hours: "12:00 PM – 10:00 PM", closed: false },
  { day: "Friday",    hours: "12:00 PM – 11:30 PM", closed: false },
  { day: "Saturday",  hours: "12:00 PM – 11:30 PM", closed: false },
  { day: "Sunday",    hours: "11:00 AM – 9:00 PM",  closed: false },
];

export const about = {
  label: "Our Story",
  headline: "Crafted with\nIntention.",
  body: "We believe great food is an act of love. Every dish is crafted from seasonal ingredients sourced within 100km of our kitchen in the heart of Jaipur. Come hungry, leave with a story.",
  image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80",
  stats: [
    { value: 2019, label: "Established", prefix: "Est. ", suffix: "" },
    { value: 48,   label: "Dishes on Menu", prefix: "", suffix: "+" },
    { value: 4.9,  label: "Guest Rating", prefix: "", suffix: "★" },
  ],
};

export const heroText = {
  line1: "Where Fire",
  line2: "Meets Flavor.",
  subline: "Est. 2019 · Jaipur, India",
  cta: "Reserve a Table",
};

export const navLinks = [
  { label: "Menu",     href: "#menu" },
  { label: "About",    href: "#about" },
  { label: "Gallery",  href: "#gallery" },
  { label: "Contact",  href: "#contact" },
];

export const menuData = {
  starters: [
    {
      name: "Smoked Burrata",
      desc: "Cold-smoked buffalo burrata, heritage tomato, basil oil, toasted pine nuts",
      price: "₹580",
      img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80",
    },
    {
      name: "Saffron Bisque",
      desc: "Rajasthani lobster bisque, saffron foam, micro herbs, sourdough crisp",
      price: "₹620",
      img: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=80",
    },
    {
      name: "Coal-Roasted Beets",
      desc: "Slow-roasted beetroot, whipped goat curd, walnuts, pomegranate molasses",
      price: "₹420",
      img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80",
    },
    {
      name: "Lamb Rillettes",
      desc: "Slow-braised lamb rillettes, caperberry vinaigrette, house-pickled vegetables",
      price: "₹680",
      img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80",
    },
  ],
  mains: [
    {
      name: "Ember-Roasted Duck",
      desc: "48-hour confit duck leg, charred plum jus, potato gratin, seasonal greens",
      price: "₹1,480",
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80",
    },
    {
      name: "Dry-Aged Striploin",
      desc: "21-day dry-aged Rajasthan beef, bordelaise, bone marrow butter, truffle fries",
      price: "₹2,200",
      img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&q=80",
    },
    {
      name: "Wild Mushroom Risotto",
      desc: "Arborio risotto, foraged mushrooms, aged parmesan, white truffle oil",
      price: "₹980",
      img: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80",
    },
    {
      name: "Sea Bass en Papillote",
      desc: "Himalayan river bass, fennel, capers, cherry tomatoes, saffron butter",
      price: "₹1,380",
      img: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400&q=80",
    },
  ],
  desserts: [
    {
      name: "Dark Chocolate Marquise",
      desc: "70% Coorg dark chocolate, cardamom crème anglaise, candied cocoa nibs",
      price: "₹480",
      img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&q=80",
    },
    {
      name: "Saffron Panna Cotta",
      desc: "Silken panna cotta, Kashmiri saffron, rose compote, pistachio tuile",
      price: "₹440",
      img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80",
    },
    {
      name: "Tarte Tatin",
      desc: "Caramelised apple tart, fleur de sel caramel, crème fraîche, vanilla ice cream",
      price: "₹520",
      img: "https://images.unsplash.com/photo-1562440499-64c9a111f713?w=400&q=80",
    },
  ],
  drinks: [
    {
      name: "Ember Old Fashioned",
      desc: "Single malt whisky, smoked sugar, Angostura bitters, burnt orange peel",
      price: "₹680",
      img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&q=80",
    },
    {
      name: "Rose & Salt Martini",
      desc: "Bombay Sapphire, rose water, dry vermouth, Himalayan pink salt rim",
      price: "₹620",
      img: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&q=80",
    },
    {
      name: "Zero-Proof Garden",
      desc: "Cold-pressed cucumber, mint, ginger beer, lime, activated charcoal",
      price: "₹380",
      img: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80",
    },
  ],
};

export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    alt: "Restaurant interior — candlelit dining room",
    caption: "The Main Room",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    alt: "Signature duck main course",
    caption: "Ember-Roasted Duck",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=800&q=80",
    alt: "Artfully plated dessert",
    caption: "Dessert Craft",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80",
    alt: "Fresh seasonal ingredients",
    caption: "Local Ingredients",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80",
    alt: "Wild mushroom risotto",
    caption: "Wild Mushroom Risotto",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
    alt: "Chef's table experience",
    caption: "Chef's Table",
    tall: false,
  },
];

export const reviews = [
  {
    quote: "An absolute revelation. The ember-roasted duck is possibly the finest thing I have eaten in Rajasthan — the depth of flavor is extraordinary.",
    name: "Priya Sharma",
    source: "Google Reviews",
    rating: 5,
  },
  {
    quote: "The atmosphere alone is worth the visit. Dim lighting, perfect service, and a menu that reads like poetry. We will be back every month.",
    name: "Arjun Mehta",
    source: "TripAdvisor",
    rating: 5,
  },
  {
    quote: "Jaipur needed a restaurant like this. Every dish shows restraint, intention, and mastery. The saffron panna cotta is worth the drive from Delhi.",
    name: "Kavita Rao",
    source: "Zomato",
    rating: 5,
  },
];

export const reservationTimes = [
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
  "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
  "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
  "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM",
  "10:00 PM",
];
