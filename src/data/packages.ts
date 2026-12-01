// Use direct paths from public folder (WebP format for faster loading)
const tourShikara = "/images/tour-shikara.webp";
const tourBackwaters = "/images/tour-backwaters.webp";
const tourSunset = "/images/sunset-canal-guests.webp";
const tourEaglePoint = "/images/tour-eagle-point.webp";
const tourHappyGroup = "/images/tour-happy-group.webp";

// Single source of truth for approved per-boat rates (owner-approved ladder, max 3 hours).
export const CURRENCY = "INR";
export const PRICE_BASIS = "per boat" as const;
export const MAX_PASSENGERS = 7;
export const PRICE_LADDER = [
  { hours: 1, label: "1 Hour", amount: 1000 },
  { hours: 1.5, label: "1.5 Hours", amount: 1500 },
  { hours: 2, label: "2 Hours", amount: 2000 },
  { hours: 2.5, label: "2.5 Hours", amount: 2500 },
  { hours: 3, label: "3 Hours", amount: 3000 },
] as const;
export const formatINR = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;
export const priceForHours = (hours: number) => {
  const tier = PRICE_LADDER.find((t) => t.hours === hours);
  if (!tier) throw new Error(`No approved price for ${hours} hours`);
  return formatINR(tier.amount);
};
export const ladderSummary = () =>
  PRICE_LADDER.map((t) => `${t.label.toLowerCase()} ${formatINR(t.amount)}`).join(", ");

export interface Package {
  id: number;
  slug: string;
  name: string;
  duration: string;
  price: string;
  priceNote: string;
  description: string;
  longDescription: string;
  valueOffer?: string;
  highlights: string[];
  image: string;
  popular: boolean;
  minGuests: number;
  maxGuests: number;
  metaTitle: string;
  metaDescription: string;
}

export const packages: Package[] = [
  {
    id: 1,
    slug: "2-hour-shikara-ride",
    name: "2-Hour Alleppey Shikara Ride",
    duration: "2 Hours",
    price: priceForHours(2),
    priceNote: "₹1,000 per hour (up to 7 guests)",
    description: "Perfect introduction to Kuttanadu backwaters. Our foldable roof Shikara glides through narrow canals, accessing hidden waterways that large boats cannot reach.",
    longDescription: "Begin your Alleppey backwater journey with our signature 2-hour Shikara ride. Our unique foldable roof Shikara boat is specially designed to navigate the narrow canals of Kuttanadu — hidden waterways that larger houseboats and motorboats simply cannot access. As you glide through these serene channels, your experienced local guide will share stories of village life, point out exotic bird species, and take you to the most photogenic spots along the route. This tour is perfect for first-time visitors who want a taste of authentic Kerala backwater life without committing to a full-day excursion.",
    highlights: [
      "Foldable roof Shikara for narrow canal access",
      "Scenic Kuttanadu canal views",
      "Photo opportunities at hidden spots",
      "Knowledgeable local guide",
      "Safety equipment & lifejackets",
    ],
    image: tourShikara,
    popular: false,
    minGuests: 1,
    maxGuests: 7,
    metaTitle: "2-Hour Shikara Ride in Alleppey | GoVillage Alleppey",
    metaDescription: "Book a 2-hour Shikara boat ride in Alleppey backwaters. Explore Kuttanadu narrow canals with our foldable roof Shikara. ₹2,000 (₹1,000 per hour) for up to 7 guests.",
  },
  {
    id: 2,
    slug: "kuttanadu-village-tour",
    name: "Kuttanadu Village Backwater Tour",
    duration: "2.5 Hours",
    price: priceForHours(2.5),
    priceNote: "₹1,000 per hour (up to 7 guests)",
    description: "Explore unseen Kuttanadu villages on our 2.5-hour narrow canal boat tour. Our foldable roof Shikara accesses hidden waterways for a true Kerala backwater experience.",
    longDescription: "Dive deep into the heart of Kuttanadu with our 2.5-hour village backwater tour. This immersive experience takes you far beyond the main waterways into authentic Kerala village life. Watch local artisans demonstrate traditional coir-making, observe daily life along the waterways, and discover why Kuttanadu is called the 'Rice Bowl of Kerala'. Our foldable roof Shikara navigates through the narrowest canals where palm fronds brush the water's edge, giving you access to sights the bigger boats can't reach. Refreshments are included to keep you energized throughout this unforgettable journey.",
    valueOffer: "Includes Low-Bridge Foldable Roof Pass + Eagle Point + Optional Karimeen Lunch Docking",
    highlights: [
      "Foldable roof Shikara for narrow canal access",
      "Traditional Kuttanadu village visits",
      "Coir-making demonstration",
      "Refreshments included",
      "Experienced local guide from Kuttanadu",
      "Safety equipment & lifejackets",
    ],
    image: tourBackwaters,
    popular: true,
    minGuests: 1,
    maxGuests: 7,
    metaTitle: "Kuttanadu Village Backwater Tour | 2.5 Hours | GoVillage Alleppey",
    metaDescription: "Explore hidden Kuttanadu villages on a 2.5-hour backwater tour in Alleppey. Visit narrow canals, see coir-making, and experience authentic Kerala life. ₹2,500 (₹1,000 per hour).",
  },
  {
    id: 3,
    slug: "sunset-boat-ride",
    name: "Sunset Boat Ride Alleppey",
    duration: "2 Hours",
    price: priceForHours(2),
    priceNote: "₹1,000 per hour (up to 7 guests)",
    description: "Experience magical golden hour on Alleppey backwaters. Watch stunning sunset views over palm-fringed Kuttanadu waterways - perfect for sunset photography.",
    longDescription: "There's nothing quite like watching the sun set over the tranquil backwaters of Alleppey. Our sunset boat ride offers a magical 2-hour cruise (4:00–6:00 PM or 4:30–6:30 PM) during the golden hour, when the sky transforms into a canvas of orange, pink, and purple hues reflected perfectly on the calm waters. This is the most romantic and photogenic time to be on the backwaters. As the evening light filters through the coconut palms, you'll drift through peaceful waterways. Perfect for couples, photographers, and anyone who wants to end their day with an unforgettable experience.",
    highlights: [
      "Golden hour photography spots",
      "Peaceful evening backwater cruise",
      "Stunning Alleppey sunset views",
      "Safety equipment & lifejackets",
    ],
    image: tourSunset,
    popular: false,
    minGuests: 1,
    maxGuests: 7,
    metaTitle: "Sunset Boat Ride in Alleppey Backwaters | GoVillage Alleppey",
    metaDescription: "Experience a magical sunset boat ride on Alleppey backwaters. Golden hour photography, 2-hour private cruise, 4:00–6:00 PM or 4:30–6:30 PM. ₹2,000 per boat, 1–7 guests.",
  },
  {
    id: 6,
    slug: "1-hour-shikara-ride",
    name: "1-Hour Alleppey Shikara Ride",
    duration: "1 Hour",
    price: priceForHours(1),
    priceNote: "₹1,000 per hour (up to 7 guests)",
    description: "Quick taste of the Alleppey backwaters — a relaxed 1-hour Shikara ride through Kuttanadu's narrow canals with our foldable roof boat.",
    longDescription: "Short on time but still want to experience the famous Alleppey backwaters? Our 1-hour Shikara ride is the perfect introduction. Glide through the narrow Kuttanadu canals in our unique foldable roof Shikara, a boat designed to reach hidden waterways that larger boats cannot access. Watch village life unfold along the banks — women weaving coir, children waving from the shoreline, kingfishers darting across the water. This compact ride is ideal for travellers fitting the backwaters into a busy itinerary, or for families with small children who prefer a shorter adventure. It's the easiest way to feel the magic of Kuttanadu in just sixty minutes.",
    highlights: [
      "Quick 1-hour backwater experience",
      "Foldable roof Shikara for narrow canal access",
      "Scenic Kuttanadu canal views",
      "Experienced local guide",
      "Safety equipment & lifejackets",
    ],
    image: tourEaglePoint,
    popular: false,
    minGuests: 1,
    maxGuests: 7,
    metaTitle: "1-Hour Shikara Ride in Alleppey | GoVillage Alleppey",
    metaDescription: "Book a short 1-hour Shikara boat ride in Alleppey. Quick Kuttanadu canal experience with our foldable roof Shikara. ₹1,000 for up to 7 guests.",
  },
  {
    id: 5,
    slug: "sunrise-photography-tour",
    name: "Sunrise Photography Tour Alleppey",
    duration: "3 Hours",
    price: priceForHours(3),
    priceNote: "₹1,000 per hour (up to 7 guests)",
    description: "Best time for Alleppey backwater photography. Capture misty mornings on serene Kuttanadu waters as the sun rises - perfect for photography enthusiasts.",
    longDescription: "For photography enthusiasts and early risers, our sunrise tour offers the most magical light conditions on the backwaters. Departing in the pre-dawn hours, you'll witness the Kuttanadu backwaters come alive as the first rays of sun pierce through the morning mist. The calm, mirror-like waters create perfect reflections of coconut palms and village scenes — every frame is a masterpiece. Your guide, familiar with the best vantage points, will take you to spots where the light, composition, and scenery combine perfectly. Tea and coffee are served to warm you up as you capture the beauty of Kerala's backwaters at their most serene.",
    highlights: [
      "Early morning Alleppey departure",
      "Best light for backwater photography",
      "Peaceful morning on narrow canals",
      "Tea/coffee included",
      "Photography tips from local guide",
      "Safety equipment & lifejackets",
    ],
    image: tourHappyGroup,
    popular: false,
    minGuests: 1,
    maxGuests: 7,
    metaTitle: "Sunrise Photography Tour Alleppey | 3 Hours | GoVillage Alleppey",
    metaDescription: "Capture stunning sunrise photos on Alleppey backwaters. 3-hour early morning photography tour through Kuttanadu canals. ₹3,000 (₹1,000 per hour) for up to 7 guests.",
  },
];

// Simple packages for HomePage display
export const homePackages = [
  {
    name: "2-Hour Alleppey Shikara Ride",
    duration: "2 Hours",
    price: priceForHours(2),
    maxGuests: 7,
    description: "Best Shikara ride in Alleppey - explore Kuttanadu's narrow canals with our foldable roof boat",
  },
  {
    name: "Kuttanadu Village Backwater Tour",
    duration: "2.5 Hours",
    price: priceForHours(2.5),
    maxGuests: 7,
    description: "Explore unseen Kuttanadu villages and hidden narrow waterways that large boats cannot reach",
    valueOffer: "Includes Low-Bridge Foldable Roof Pass + Eagle Point + Optional Karimeen Lunch Docking",
  },
  {
    name: "Sunset Boat Ride Alleppey",
    duration: "2 Hours",
    price: priceForHours(2),
    maxGuests: 7,
    description: "Stunning sunset cruise on Alleppey backwaters - best time for backwater photography",
  },
];