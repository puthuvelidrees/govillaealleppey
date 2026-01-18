// Use direct paths from public folder for faster loading (WebP format)
const tourShikara = "/images/tour-shikara.webp";
const tourBackwaters = "/images/tour-backwaters.webp";
const tourSunset = "/images/tour-sunset.webp";
const tourEaglePoint = "/images/tour-eagle-point.webp";
const tourHappyGroup = "/images/tour-happy-group.webp";

export interface Package {
  id: number;
  name: string;
  duration: string;
  price: string;
  priceNote: string;
  description: string;
  highlights: string[];
  image: string;
  popular: boolean;
  minGuests: number;
  maxGuests: number;
}

export const packages: Package[] = [
  {
    id: 1,
    name: "2-Hour Alleppey Shikara Ride",
    duration: "2 Hours",
    price: "₹1,500",
    priceNote: "per boat (up to 7 guests)",
    description: "Perfect introduction to Kuttanadu backwaters. Our foldable roof Shikara glides through narrow canals, accessing hidden waterways that large boats cannot reach.",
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
  },
  {
    id: 2,
    name: "Kuttanadu Village Backwater Tour",
    duration: "4 Hours",
    price: "₹2,500",
    priceNote: "per boat (up to 7 guests)",
    description: "Explore unseen Kuttanadu villages on our 4-hour narrow canal boat tour. Our foldable roof Shikara accesses hidden waterways for a true Kerala backwater experience.",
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
  },
  {
    id: 3,
    name: "Sunset Boat Ride Alleppey",
    duration: "1.5 Hours",
    price: "₹600",
    priceNote: "per person (minimum 2 guests)",
    description: "Experience magical golden hour on Alleppey backwaters. Watch stunning sunset views over palm-fringed Kuttanadu waterways - perfect for sunset photography.",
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
  },
  {
    id: 4,
    name: "Full Day Alleppey Backwater Cruise",
    duration: "8 Hours",
    price: "₹4,500",
    priceNote: "per boat (up to 7 guests)",
    description: "Ultimate Alleppey backwater experience - full day exploration with traditional Kerala lunch. Our foldable roof Shikara covers sunrise to sunset boat ride through Kuttanadu.",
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
  },
  {
    id: 5,
    name: "Sunrise Photography Tour Alleppey",
    duration: "3 Hours",
    price: "₹2,200",
    priceNote: "per boat (up to 7 guests)",
    description: "Best time for Alleppey backwater photography. Capture misty mornings on serene Kuttanadu waters as the sun rises - perfect for photography enthusiasts.",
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
  },
];

// Simple packages for HomePage display
export const homePackages = [
  {
    name: "2-Hour Alleppey Shikara Ride",
    duration: "2 Hours",
    price: "₹1,500",
    description: "Best Shikara ride in Alleppey - explore Kuttanadu's narrow canals with our foldable roof boat",
  },
  {
    name: "Kuttanadu Village Backwater Tour",
    duration: "4 Hours",
    price: "₹2,500",
    description: "Explore unseen Kuttanadu villages and hidden narrow waterways that large boats cannot reach",
  },
  {
    name: "Sunset Boat Ride Alleppey",
    duration: "1.5 Hours",
    price: "₹600/person",
    description: "Stunning sunset cruise on Alleppey backwaters - best time for backwater photography",
  },
];
