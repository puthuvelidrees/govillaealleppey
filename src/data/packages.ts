// Import actual tour images
import tourShikara from "@/assets/tour-shikara.jpg";
import tourBackwaters from "@/assets/tour-backwaters.jpg";
import tourSunset from "@/assets/tour-sunset.jpg";
import tourEaglePoint from "@/assets/tour-eagle-point.jpg";
import tourHappyGroup from "@/assets/tour-happy-group.jpg";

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
    name: "2-Hour Shikara Experience",
    duration: "2 Hours",
    price: "₹1,500",
    priceNote: "per boat (up to 7 guests)",
    description: "A perfect introduction to the serene backwaters of Alleppey. Glide through narrow canals and witness local village life.",
    highlights: [
      "Traditional Shikara boat ride",
      "Scenic canal views",
      "Photo opportunities",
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
    name: "Half Day Village Tour",
    duration: "4 Hours",
    price: "₹2,500",
    priceNote: "per boat (up to 7 guests)",
    description: "Explore the authentic rural life of Kerala. Visit local villages, see coir-making, and interact with friendly villagers.",
    highlights: [
      "Extended backwater cruise",
      "Village visits & cultural immersion",
      "Coir-making demonstration",
      "Refreshments included",
      "Experienced local guide",
      "Safety equipment & lifejackets",
    ],
    image: tourBackwaters,
    popular: true,
    minGuests: 1,
    maxGuests: 7,
  },
  {
    id: 3,
    name: "Sunset Cruise",
    duration: "1.5 Hours",
    price: "₹600",
    priceNote: "per person (minimum 2 guests)",
    description: "Experience the magical golden hour on the backwaters. Watch the sky transform as the sun sets over the palm-fringed waterways.",
    highlights: [
      "Golden hour photography",
      "Peaceful evening cruise",
      "Stunning sunset views",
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
    name: "Full Day Backwater Adventure",
    duration: "8 Hours",
    price: "₹4,500",
    priceNote: "per boat (up to 7 guests)",
    description: "The ultimate backwater experience. A full day of exploration including lunch at a local restaurant with authentic Kerala cuisine.",
    highlights: [
      "Comprehensive backwater exploration",
      "Traditional Kerala lunch",
      "Multiple village visits",
      "Bird watching opportunities",
      "Flexible itinerary",
      "Karimeen (Pearl Spot) fish lunch option",
      "Safety equipment & lifejackets",
    ],
    image: tourEaglePoint,
    popular: true,
    minGuests: 1,
    maxGuests: 7,
  },
  {
    id: 5,
    name: "Sunrise Photography Tour",
    duration: "3 Hours",
    price: "₹2,200",
    priceNote: "per boat (up to 7 guests)",
    description: "For early birds and photography enthusiasts. Capture the misty mornings and serene waters as the sun rises over Alleppey.",
    highlights: [
      "Early morning departure",
      "Best light for photography",
      "Peaceful morning ambiance",
      "Tea/coffee included",
      "Photography tips from guide",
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
    name: "2-Hour Shikara Experience",
    duration: "2 Hours",
    price: "₹1,500",
    description: "Explore Kuttanadu's canals with our foldable roof shikara",
  },
  {
    name: "Half Day Village Tour",
    duration: "4 Hours",
    price: "₹2,500",
    description: "Access hidden villages and narrow waterways of Kuttanadu",
  },
  {
    name: "Sunset Cruise",
    duration: "1.5 Hours",
    price: "₹600/person",
    description: "Watch golden sunsets over Kuttanadu's untouched backwaters",
  },
];
