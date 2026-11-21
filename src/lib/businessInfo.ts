2; // Centralized business information - Single Source of Truth
// Update here to reflect changes across the entire site

export const BUSINESS_INFO = {
  name: "Govillage Alleppey Shikara Boat",
  phone: "+91 9995519860",
  phoneFormatted: "+91 999 551 9860",
  email: "info@govillagealleppey.com",

  // Address
  address: {
    street: "Near Raja Tea Shop, Pallathuruthy",
    city: "Alappuzha",
    state: "Kerala",
    pincode: "688009",
    country: "India",
  },

  // Google Maps - Place ID: ChIJd9FB8DqDCDsRH1LnOzSxFxU
  maps: {
    placeId: "ChIJd9FB8DqDCDsRH1LnOzSxFxU",
    shortUrl: "https://www.google.com/maps/dir/?api=1&destination=9.488477,76.3648519",
    // Marker-stable embed (no API key). Uses our exact coordinates.
    embedUrl: "https://maps.google.com/maps?q=loc:9.488477,76.3648519&z=17&output=embed",
  },

  // Precise coordinates from Place ID
  coordinates: {
    latitude: 9.488477,
    longitude: 76.3648519,
  },

  // Social links
  social: {
    instagram: "https://www.instagram.com/govillage_alleppey?igsh=eGx1M296b3ExZm4x",
    whatsapp: "https://wa.me/919995519860",
  },

  // Operating hours
  hours: {
    daily: "6:00 AM - 6:30 PM",
    booking: "24/7 Available",
  },

  // Statistics - Single source of truth for all counters
  stats: {
    happyGuests: 2876,
    yearsExperience: 7,
    googleRating: 5,
    googleReviewCount: 126,
    uniqueRoutes: 10,
  },
} as const;

// Helper function to get full address string
export const getFullAddress = () => {
  const { street, city, state, pincode } = BUSINESS_INFO.address;
  return `${street}, ${city}, ${state} ${pincode}`;
};
