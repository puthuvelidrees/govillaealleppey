export const recommendationPackages = [
  {
    slug: "1-hour-shikara-ride",
    name: "1-Hour Alleppey Shikara Ride",
    duration: "1 Hour",
    durationMinutes: 60,
    price: "₹1,000",
    minGuests: 1,
    maxGuests: 7,
    highlights: ["Short backwater visit", "Narrow Kuttanadu canals", "Local guide", "Safety equipment"],
  },
  {
    slug: "sunset-boat-ride",
    name: "Sunset Boat Ride Alleppey",
    duration: "2 Hours",
    durationMinutes: 120,
    price: "₹2,000",
    minGuests: 1,
    maxGuests: 7,
    highlights: ["Golden-hour views", "Sunset photography", "Evening canals", "4:00–6:00 PM or 4:30–6:30 PM"],
  },
  {
    slug: "2-hour-shikara-ride",
    name: "2-Hour Alleppey Shikara Ride",
    duration: "2 Hours",
    durationMinutes: 120,
    price: "₹2,000",
    minGuests: 1,
    maxGuests: 7,
    highlights: ["Foldable-roof Shikara", "Narrow canals", "Scenic views", "Photo stops", "Local guide"],
  },
  {
    slug: "kuttanadu-village-tour",
    name: "Kuttanadu Village Backwater Tour",
    duration: "2.5 Hours",
    durationMinutes: 150,
    price: "₹2,500",
    minGuests: 1,
    maxGuests: 7,
    highlights: ["Village life", "Coir-making demonstration", "Narrow canals", "Refreshments", "Local guide"],
  },
  {
    slug: "sunrise-photography-tour",
    name: "Sunrise Photography Tour Alleppey",
    duration: "3 Hours",
    durationMinutes: 180,
    price: "₹3,000",
    minGuests: 1,
    maxGuests: 7,
    highlights: ["Early-morning departure", "Backwater photography", "Quiet canals", "Tea and coffee", "Local guide"],
  },
] as const;

export const recommendationInterests = [
  "village-life",
  "photography",
  "sunset",
  "quiet-canals",
  "short-ride",
] as const;

export type RecommendationInterest = (typeof recommendationInterests)[number];

export function getPackagesForGuestCount(guestCount: number) {
  return recommendationPackages.filter((pkg) => pkg.minGuests <= guestCount && pkg.maxGuests >= guestCount);
}