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
    // Official embed URL with correct Place ID
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3937.0!2d76.33594!3d9.47949!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0883f0f04157f7%3A0x1517b1343be752df!2sGovillage%20Alleppey%20Shikara%20Boat!5e0!3m2!1sen!2sin!4v1704067200000!5m2!1sen!2sin",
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
