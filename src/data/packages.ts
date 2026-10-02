// Use direct paths from public folder (WebP format for faster loading)
const tourShikara = "/images/tour-shikara.webp";
const tourBackwaters = "/images/tour-backwaters.webp";
const tourSunset = "/images/tour-sunset.webp";
const tourEaglePoint = "/images/tour-eagle-point.webp";
const tourHappyGroup = "/images/tour-happy-group.webp";

export interface Package {
  id: number;
  slug: string;
  name: string;
  duration: string;
  price: string;
  priceNote: string;
  description: string;
  longDescription: string;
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
    price: "₹2,000",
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
    price: "₹2,500",
    priceNote: "₹1,000 per hour (up to 7 guests)",
    description: "Explore unseen Kuttanadu villages on our 2.5-hour narrow canal boat tour. Our foldable roof Shikara accesses hidden waterways for a true Kerala backwater experience.",
    longDescription: "Dive deep into the heart of Kuttanadu with our popular 2.5-hour village backwater tour. This immersive experience takes you far beyond the usual tourist routes into authentic Kerala village life. Watch local artisans demonstrate traditional coir-making, observe daily life along the waterways, and discover why Kuttanadu is called the 'Rice Bowl of Kerala'. Our foldable roof Shikara navigates through the narrowest canals where palm fronds brush the water's edge, giving you access to sights most visitors never see. Refreshments are included to keep you energized throughout this unforgettable journey.",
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
    id: 4,
    slug: "sunrise-photography-tour",
    name: "Sunset Boat Ride Alleppey",
    duration: "1.5 Hours",
    price: "₹1,500",
    priceNote: "₹1,000 per hour (up to 7 guests)",
    description: "Experience magical golden hour on Alleppey backwaters. Watch stunning sunset views over palm-fringed Kuttanadu waterways - perfect for sunset photography.",
    longDescription: "There's nothing quite like watching the sun set over the tranquil backwaters of Alleppey. Our sunset boat ride offers a magical 1.5-hour cruise during the golden hour, when the sky transforms into a canvas of orange, pink, and purple hues reflected perfectly on the calm waters. This is the most romantic and photogenic time to be on the backwaters. As the evening light filters through the coconut palms, you'll enjoy light snacks while drifting through peaceful waterways. Perfect for couples, photographers, and anyone who wants to end their day with an unforgettable experience.",
    highlights: [
      "Golden hour photography spots",
      "Peaceful evening backwater cruise",
      "Stunning Alleppey sunset views",
      "Light snacks included",
      "Safety equipment & lifejackets",
    ],
    image: tourSunset,
    popular: false,
    minGuests: 2,
    maxGuests: 7,
    metaTitle: "Sunset Boat Ride in Alleppey Backwaters | GoVillage Alleppey",
    metaDescription: "Experience a magical sunset boat ride on Alleppey backwaters. Golden hour photography, light snacks included. ₹1,500 (₹1,000 per hour), minimum 2 guests.",
  },
  {
    id: 4,
    slug: "full-day-backwater-cruise",
    name: "Full Day Alleppey Backwater Cruise",
    duration: "8 Hours",
    price: "₹8,000",
    priceNote: "₹1,000 per hour (up to 7 guests)",
    description: "Ultimate Alleppey backwater experience - full day exploration with traditional Kerala lunch. Our foldable roof Shikara covers sunrise to sunset boat ride through Kuttanadu.",
    longDescription: "This is the ultimate Alleppey backwater experience — a full 8-hour journey that takes you from the morning mist to the golden sunset. You'll explore the complete network of Kuttanadu's hidden canals, visit multiple villages, and enjoy a traditional Kerala lunch featuring the famous Karimeen (Pearl Spot) fish, served on a banana leaf right on the boat. Our foldable roof Shikara gives you unmatched access to narrow waterways, bird-watching hideouts, and untouched corners of the backwaters. This comprehensive tour covers everything — from the peaceful morning waters to the spectacular sunset views — making it the best value for those who want the complete Kerala backwater experience.",
    highlights: [
      "Comprehensive Kuttanadu backwater exploration",
      "Traditional Kerala lunch with Karimeen",
      "Multiple unseen village visits",
      "Bird watching at hidden spots",
      "Sunrise sunset boat ride option",
      "Foldable roof for narrow canal access",
      "Safety equipment & lifejackets",
    ],
    image: tourEaglePoint,
    popular: true,
    minGuests: 1,
    maxGuests: 7,
    metaTitle: "Full Day Alleppey Backwater Cruise | 8 Hours | GoVillage Alleppey",
    metaDescription: "Book a full-day 8-hour backwater cruise in Alleppey with Kerala lunch. Explore Kuttanadu villages, bird watching, sunset views. ₹8,000 (₹1,000 per hour) for up to 7 guests.",
  },
  {
    id: 5,
    slug: "sunrise-photography-tour",
    name: "Sunrise Photography Tour Alleppey",
    duration: "3 Hours",
    price: "₹3,000",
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
    price: "₹2,000",
    description: "Best Shikara ride in Alleppey - explore Kuttanadu's narrow canals with our foldable roof boat",
  },
  {
    name: "Kuttanadu Village Backwater Tour",
    duration: "4 Hours",
    price: "₹4,000",
    description: "Explore unseen Kuttanadu villages and hidden narrow waterways that large boats cannot reach",
  },
  {
    name: "Sunset Boat Ride Alleppey",
    duration: "1.5 Hours",
    price: "₹1,500",
    description: "Stunning sunset cruise on Alleppey backwaters - best time for backwater photography",
  },
];