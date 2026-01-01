// Centralized business information - Single Source of Truth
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
    shortUrl: "https://maps.app.goo.gl/s4rotyE9XP5ZgaWZ8",
    // CID-based embed URL - most stable for exact place targeting
    embedUrl: "https://www.google.com/maps?cid=1517469139093992159&output=embed",
  },
  
  // Precise coordinates from Place ID
  coordinates: {
    latitude: 9.4815,
    longitude: 76.3371,
  },
  
  // Social links
  social: {
    instagram: "https://www.instagram.com/govillage_alleppey?igsh=eGx1M296b3ExZm4x",
    whatsapp: "https://wa.me/919995519860",
  },
  
  // Operating hours
  hours: {
    daily: "6:00 AM - 6:00 PM",
    booking: "24/7 Available",
  },
} as const;

// Helper function to get full address string
export const getFullAddress = () => {
  const { street, city, state, pincode } = BUSINESS_INFO.address;
  return `${street}, ${city}, ${state} ${pincode}`;
};
