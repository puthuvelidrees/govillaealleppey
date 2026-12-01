import { PRICE_LADDER, MAX_PASSENGERS, formatINR, priceForHours } from "./packages";

// A comparison example, not a rate charged by GoVillage.
export const perPersonComparisonTotal = (guests: number, perPersonPrice: number) => guests * perPersonPrice;
const privateRateTable = PRICE_LADDER.map((tier) =>
  `| ${tier.hours} ${tier.hours === 1 ? "hour" : "hours"} | ${formatINR(tier.amount)} | ${tier.hours === 2.5 ? "Kuttanadu village & hidden narrow canals" : tier.hours === 3 ? "Sunrise birdwatching or restaurant stop" : "Private canal cruise"} |`
).join("\n");

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  content: string[];
  image: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "alleppey-shikara-boat-price-guide-2026",
    slug: "alleppey-shikara-boat-price-guide-2026",
    title: "Alleppey Shikara Boat Rates & Cost Guide (2026): Per-Hour Prices, Routes & Tips",
    metaTitle: "Alleppey Shikara Boat Rates 2026 – Per-Hour Prices & Tips | GoVillage",
    metaDescription: "2026 Alleppey (Alappuzha) Shikara boat rates: 1.5-hr ₹1,500, 2-hr ₹2,000, 2.5-hr ₹2,500, 3-hr ₹3,000 per private boat. Per-boat vs per-person pricing, Pallathuruthy vs Punnamada & houseboat cost.",
    excerpt: "Exactly what a private Shikara (Shikkara) boat ride costs in Alleppey in 2026 — per-hour rates, why per-boat pricing saves money, where to board and how it compares to a houseboat.",
    content: [
      "Searching for 'Alleppey shikara boat rates' gives you dozens of confusing numbers — some per person, some per hour, some with hidden extras. This guide explains exactly what a private foldable-roof Shikara (Shikkara) ride costs with GoVillage in Alleppey (Alappuzha) in 2026, and how to get the best value.",
      `## 2026 Private Shikara Rates (Per Boat, Up to ${MAX_PASSENGERS} Guests)\n\n| Duration | Price per boat | Best for |\n|---|---|---|\n${privateRateTable}\n\nSunset is a 2-hour ride at ${priceForHours(2)} per boat: 4:00–6:00 PM or 4:30–6:30 PM. Food is paid separately at the restaurant if you choose a lunch stop.`,
      `## Why Per-Boat Pricing Beats Per-Person Pricing\n\nFor example, a family of 5 on a 2-hour ride quoted at ₹500 per person would pay ${formatINR(perPersonComparisonTotal(5, 500))} in total. This is an illustrative comparison, not another operator's verified quote. With GoVillage you pay ${priceForHours(2)} for the entire private boat — up to ${MAX_PASSENGERS} guests — and nobody else joins your trip.`,
      "## Pallathuruthy vs Punnamada: Where Should You Board?\n\nPunnamada Lake is the famous houseboat and boat-race area, but it is busy and wide-open. We board near Raja Tea Shop, Pallathuruthy, which sits right at the entrance to the quieter Kuttanadu (Kuttanad) waterways. Within minutes you are in the Kainakary village canals, passing under low bridges like Muttel Bridge and Manalodi Bridge, and heading towards Meenappally Kayal and Eagle Point on Vembanad Lake. Parking is easy too.",
      "## Shikara vs Houseboat: How the Cost Compares\n\nA private foldable-roof Shikara for 1.5–2.5 hours costs ₹1,500–₹2,500. A day-cruise or overnight houseboat in Alleppey usually starts from around ₹12,000 and goes much higher in peak season. Houseboats are great for an overnight stay, but they are too large for the narrow village canals. Our foldable roof lowers so the Shikara can duck under low bridges into places houseboats simply cannot reach.",
      "## Tips to Get the Best Value\n\n- Book the 2.5-hour Kuttanadu village tour for the best mix of narrow canals, village walk and Eagle Point\n- Go at sunrise (6 AM) or sunset (4:00–6:00 or 4:30–6:30 PM) for the best light and cooler weather\n- Fill the boat — up to 7 guests ride for the same price\n- Every ride includes a short 5–10 minute village walk\n- Book in advance in December–January and on weekends",
      "## How to Book\n\nChoose your duration and time slot, then confirm with a small advance of ₹500 per hour. Your booking is confirmed once we verify the payment. Have a question first? Message us on WhatsApp.",
    ],
    image: "/images/tour-shikara.webp",
    category: "Price Guide",
    author: "GoVillage Alleppey",
    date: "2026-11-17",
    readTime: "6 min read",
    tags: ["alleppey shikara boat rates", "alappuzha", "price guide", "shikara vs houseboat", "pallathuruthy"],
  },
  {
    id: "places-to-visit-in-alleppey",
    slug: "places-to-visit-in-alleppey-one-day-itinerary",
    title: "Top 10 Places to Visit in Alleppey (Alappuzha) & Ultimate 1-Day Backwater Itinerary",
    metaTitle: "Top 10 Places to Visit in Alleppey + 1-Day Itinerary (2026) | GoVillage",
    metaDescription: "Best places to visit in Alleppey (Alappuzha): Kuttanadu hidden canals, Eagle Point, Alappuzha Beach & lighthouse, Marari Beach, Pathiramanal, Ambalappuzha temple, Arthunkal Basilica + a perfect 1-day plan.",
    excerpt: "From hidden Kuttanadu village canals to beaches, temples and bird islands — the 10 best places to see in Alleppey and how to fit them into one perfect day.",
    content: [
      "Alleppey (Alappuzha) is famous for its backwaters, but there is far more to see in a single day. Here are the top 10 places to visit, followed by a practical one-day itinerary built around the best experience of all — a private Shikara ride through the hidden Kuttanadu (Kuttanad) canals.",
      "## 1. Kuttanadu Hidden Village Canals\n\nThe heart of Alleppey. Board our foldable-roof Shikara near Raja Tea Shop, Pallathuruthy and duck under low bridges into narrow canals lined with coconut palms, paddy fields and village homes that houseboats cannot enter.",
      "## 2. Eagle Point\n\nAt the edge of Vembanad Lake, Eagle Point is where Brahminy kites swoop down over the water. It is a highlight of our 2-hour and 2.5-hour routes.",
      "## 3. Kainakary Village\n\nA peaceful island village of canals and paddy fields, best explored slowly by Shikara with a short village walk.",
      "## 4. Vembanad Lake\n\nKerala's longest lake. Open-water views here are spectacular at sunrise and sunset.",
      "## 5. Alappuzha Beach & the 1862 Lighthouse\n\nThe town beach with its old pier and the historic lighthouse built in 1862 — climb it for views over the coast.",
      "## 6. Marari Beach\n\nAbout 30 minutes north, a calm, palm-fringed beach for a quieter afternoon.",
      "## 7. Pathiramanal Bird Island\n\nA small island in Vembanad Lake known for migratory birds, best in the cooler months.",
      "## 8. Ambalappuzha Sri Krishna Temple\n\nA famous temple south of Alappuzha, known for its sweet Palpayasam offering.",
      "## 9. St. Andrew's Basilica, Arthunkal\n\nA historic seaside church north of Alappuzha, popular with pilgrims and visitors.",
      "## 10. Champakulam & Nedumudi\n\nKuttanadu villages known for snake-boat traditions and old churches, a short drive from Pallathuruthy.",
      "## The Ultimate 1-Day Alleppey Itinerary\n\n- **6:00 AM** — Sunrise Shikara or start your day early with breakfast in town\n- **9:00 AM** — Ambalappuzha Sri Krishna Temple\n- **11:00 AM** — Alappuzha Beach & 1862 Lighthouse\n- **1:00 PM** — Kerala lunch with Karimeen (Pearl Spot) fry\n- **2:30 PM** — 2.5-hour Kuttanadu village & hidden canal Shikara tour from Pallathuruthy, including Eagle Point\n- **5:30 PM** — Sunset at Marari Beach or Arthunkal",
      "## Book Your 2.5-Hour Shikara Ride\n\nThe Kuttanadu village tour is ₹2,500 per private boat for up to 7 guests — the best value way to see the real backwaters. Pick your slot and confirm with a small advance.",
    ],
    image: "/images/tour-backwaters.webp",
    category: "Travel Guide",
    author: "GoVillage Alleppey",
    date: "2026-11-17",
    readTime: "8 min read",
    tags: ["places to visit in alleppey", "alappuzha", "itinerary", "kuttanadu", "eagle point"],
  },
  {
    id: "best-time-to-visit-alleppey",
    slug: "best-time-to-visit-alleppey-backwaters",
    title: "Best Time to Visit Alleppey Backwaters — Complete Guide 2026",
    metaTitle: "Best Time to Visit Alleppey Backwaters (2026) | GoVillage Alleppey",
    metaDescription: "Discover the best time to visit Alleppey backwaters for a perfect shikara boat ride. Month-wise guide covering weather, festivals, crowd levels & monsoon tips.",
    excerpt: "Planning an Alleppey backwaters trip? Learn which months offer the best weather, fewer crowds, and most stunning views for your shikara boat experience.",
    content: [
      "Alleppey, also known as Alappuzha, is one of Kerala's best-known backwater destinations. Whether you're planning a romantic shikara ride or a family boat tour through the narrow canals of Kuttanadu, timing your visit can make all the difference.",
      "## Best Months: October to March\n\nThe post-monsoon and winter months (October to March) are the ideal time to visit Alleppey. The weather is pleasant with temperatures ranging between 22°C and 32°C. The backwaters are at their most picturesque — lush green paddy fields, calm waters, and clear skies make for perfect boat rides.",
      "## Monsoon Season: June to September\n\nWhile heavy rainfall can limit outdoor activities, the monsoon transforms Alleppey into a breathtaking green paradise. If you don't mind occasional showers, this is when the canals are fullest and the vegetation is most vibrant. Our foldable roof shikara boats offer protection from rain while you enjoy the stunning monsoon scenery.",
      "## Summer: April to May\n\nSummers can be hot and humid with temperatures reaching 35°C. However, sunset cruises during this period are absolutely magical. The golden hour lasts longer, and the sky puts on spectacular shows over the backwaters. We recommend our evening shikara rides during these months.",
      "## Festival Season\n\nAugust brings the famous Nehru Trophy Boat Race, the biggest event in Alleppey. January and February see harvest festivals like Pongal. Onam (August-September) is when Kerala comes alive with traditional celebrations. Book early during these periods as demand is high.",
      "## Tips for Your Visit\n\n- Book your shikara ride early, especially during peak season (December-January)\n- Weekdays are less crowded than weekends\n- Carry sunscreen and a hat for daytime rides\n- Sunset cruises (4 PM - 6 PM) offer the best photography opportunities\n- Our narrow canal tours are available year-round, as the sheltered waterways are protected from wind and rain",
    ],
    image: "/images/tour-sunset.webp",
    category: "Travel Guide",
    author: "GoVillage Alleppey",
    date: "2026-02-10",
    readTime: "5 min read",
    tags: ["alleppey", "backwaters", "travel guide", "kerala", "best time"],
  },
  {
    id: "shikara-vs-houseboat",
    slug: "shikara-vs-houseboat-alleppey",
    title: "Shikara vs Houseboat in Alleppey — Which Should You Choose?",
    metaTitle: "Shikara vs Houseboat Alleppey — Comparison Guide | GoVillage",
    metaDescription: "Shikara or Houseboat in Alleppey? Compare cost, experience, route access & group size to pick the best backwater boat ride for your Kerala trip.",
    excerpt: "Confused between a shikara ride and a houseboat in Alleppey? We compare cost, experience, accessibility, and more to help you decide.",
    content: [
      "One of the most common questions we get from tourists planning an Alleppey trip is: 'Should I take a shikara ride or book a houseboat?' Both offer unique experiences, but they cater to very different needs. Here's our honest comparison.",
      "## What is a Shikara?\n\nA shikara is a small, traditional wooden boat — think of it as the 'gondola of Kerala.' Our GoVillage shikara boats come with a unique foldable roof that lets you enjoy open-air views or shade as needed. Shikaras can navigate narrow canals that houseboats simply cannot enter, giving you access to hidden villages and untouched waterways of Kuttanadu.",
      "## What is a Houseboat?\n\nA houseboat (kettuvallam) is a large, converted rice barge with bedrooms, a kitchen, and a living area. It's like a floating hotel that cruises through the main backwater channels. Houseboats are typically booked for overnight stays.",
      "## Cost Comparison\n\n- **Shikara Ride**: ₹1,000–₹3,000 per boat for 1–3 hours (up to 7 guests)\n- **Houseboat**: ₹6,000 - ₹25,000+ per night\n\nShikara rides offer excellent value, especially for short visits or budget-conscious travellers.",
      "## Experience Comparison\n\n| Feature | Shikara | Houseboat |\n|---|---|---|\n| Duration | 1–3 hours | Usually overnight; check operator |\n| Narrow canals | ✅ Yes | ❌ No — too large |\n| Village access | ✅ Up close | ❌ Main channels only |\n| Privacy | Private boat for your group | Check operator's package |\n| Food included | Sunrise tea/coffee; no Sunset snacks or tea; restaurant meals paid separately | Check operator's meal inclusions |\n| Best for | Day trips, sunset rides | Luxury overnight stays |",
      "## Our Recommendation\n\nIf you want to experience the real, untouched backwaters — narrow canals lined with coconut palms, local village life, birdwatching at Eagle Point, and stunning sunset views — a shikara ride is unbeatable. Our foldable roof shikaras give you the best of both worlds: open-air views when the weather is perfect, and covered comfort when you need it.\n\nFor a luxury overnight experience with meals and accommodation on water, a houseboat is the way to go. Many of our guests actually do both — a houseboat stay for the night and a shikara ride for the narrow canal exploration!",
      "## Why GoVillage Shikara is Different\n\n- Foldable roof shikara built to pass Alleppey's low village bridges\n- Access to hidden Kuttanadu narrow canals\n- Visit Eagle Point for birdwatching\n- Experience toddy tapping and village life up close\n- Small group sizes for a personal experience",
      "## Compare Current Private-Boat Rates\n\nFor the current duration-by-duration price ladder and booking options, visit our Shikara vs Houseboat Price Guide. This article focuses on choosing the type of backwater experience.",
    ],
    image: "/images/tour-shikara.webp",
    category: "Comparison",
    author: "GoVillage Alleppey",
    date: "2026-02-05",
    readTime: "6 min read",
    tags: ["shikara", "houseboat", "comparison", "alleppey", "kerala"],
  },
  {
    id: "kuttanadu-hidden-canals",
    slug: "kuttanadu-hidden-canals-guide",
    title: "Kuttanadu Hidden Canals — Kerala's Best Kept Secret",
    metaTitle: "Kuttanadu Hidden Canals Guide | Narrow Canal Tours Alleppey",
    metaDescription: "Explore Kuttanadu's hidden narrow canals by shikara boat. Discover why these secret waterways, inaccessible to houseboats, are Kerala's most authentic backwater experience.",
    excerpt: "Discover the hidden narrow canals of Kuttanadu that large houseboats can't enter. Accessible only by small shikara boats, these waterways offer a glimpse of authentic village life.",
    content: [
      "While millions of tourists visit Alleppey every year, very few get to experience the real magic of the backwaters — the hidden narrow canals of Kuttanadu. These are the secret waterways that large houseboats cannot enter, and they hold the most authentic, untouched beauty of Kerala.",
      "## What Makes Kuttanadu Special?\n\nKuttanadu is often called the 'Rice Bowl of Kerala' and is one of the few places in the world where farming is done below sea level. The region is crisscrossed with hundreds of narrow canals, many just wide enough for a single shikara boat. Along these canals, life moves at a pace unchanged for centuries.",
      "## What You'll See\n\n- **Paddy Fields Below Sea Level**: Watch farmers tend to rice paddies that sit 2-3 feet below the water level — a remarkable engineering feat\n- **Toddy Tapping**: See local toddy tappers climb coconut palms with incredible skill to collect palm sap\n- **Village Life**: Children playing by the water, women washing clothes at the canal steps, fishermen casting nets\n- **Eagle Point**: A birdwatcher's paradise where Brahminy kites and kingfishers soar overhead\n- **Coconut Palm Canopies**: Narrow stretches where coconut palms from both banks meet overhead, creating natural green tunnels",
      "## Why You Need a Shikara\n\nThese narrow canals are physically impossible for houseboats to navigate. Even many shikara operators stick to the wider, more commercial routes. At GoVillage, we specifically focus on these hidden waterways because we believe they represent the true soul of Alleppey's backwaters.",
      "## Our Foldable Roof Advantage\n\nAs you navigate through low-hanging branches and narrow palm canopies, our unique foldable roof shikara comes into its own. Fold it down to glide under low bridges and overhanging trees, then put it back up when you want shade or rain protection. No other boat in Alleppey offers this flexibility.",
      "## Best Time for Narrow Canal Tours\n\nNarrow canal tours are available year-round, but each season offers a different charm:\n- **Winter (Nov-Feb)**: Clear skies, comfortable temperatures, migratory birds at Eagle Point\n- **Monsoon (Jun-Sep)**: Lush greenery, dramatic skies, full water levels\n- **Summer (Mar-May)**: Golden sunset light, longer evenings, perfect for photography",
    ],
    image: "/images/tour-backwaters.webp",
    category: "Experience",
    author: "GoVillage Alleppey",
    date: "2026-01-28",
    readTime: "5 min read",
    tags: ["kuttanadu", "narrow canals", "hidden canals", "backwaters", "village tour"],
  },
  {
    id: "alleppey-sunset-cruise-guide",
    slug: "alleppey-sunset-cruise-guide",
    title: "Alleppey Sunset Cruise — Everything You Need to Know",
    metaTitle: "Alleppey Sunset Cruise Guide | Best Sunset Boat Ride | GoVillage",
    metaDescription: "Plan the perfect Alleppey sunset cruise. Timing, best spots, photography tips, and what to expect on a sunset shikara ride through Kerala's backwaters.",
    excerpt: "A sunset cruise on Alleppey's backwaters is a must-do Kerala experience. Here's everything you need to know to make yours unforgettable.",
    content: [
      "There are few experiences in India as magical as watching the sun set over the Alleppey backwaters from a traditional shikara boat. The sky turns into a canvas of orange, pink, and gold, reflected perfectly in the still waters below. Here's your complete guide to the perfect sunset cruise.",
      "## When to Go\n\nSunset timing varies through the year:\n- **Winter (Nov-Feb)**: Sunset around 6:00-6:15 PM — depart by 4:00 PM\n- **Summer (Mar-May)**: Sunset around 6:30-6:45 PM — depart by 4:30 PM\n- **Monsoon (Jun-Sep)**: Sunset around 6:30 PM — dramatic cloud formations make every sunset unique\n\nWe recommend starting your cruise at least 2 hours before sunset to enjoy the journey through the canals before the main event.",
      "## Best Sunset Spots\n\nOur boatmen know the best locations to position the shikara for optimal sunset views:\n- **Vembanad Lake Edge**: Wide open views of the horizon\n- **Punnamada Lake**: The iconic Alleppey sunset location\n- **Canal Junctions**: Where multiple waterways meet, creating beautiful reflections\n\nThe exact location depends on the day's conditions — our experienced guides always find the perfect spot.",
      "## Photography Tips\n\n- Bring your phone or camera fully charged — you'll take hundreds of photos\n- The 30 minutes before sunset (golden hour) gives the best light\n- Shoot towards the sun for silhouette effects with palm trees\n- Capture reflections in the water for stunning mirror-image shots\n- Don't forget to put the camera down and just enjoy the moment!",
      "## What's Included in Our Sunset Cruise\n\n- 2-hour guided shikara ride (4:00–6:00 PM or 4:30–6:30 PM) through backwater canals\n- Visit to Eagle Point for birdwatching before sunset\n- Foldable roof for flexible shade/open-air viewing\n- Life jackets and safety equipment\n- Experienced boatman and local guide",
      "## Booking Tips\n\n- Sunset departures are 4:00 PM and 4:30 PM (2 hours each), returning by 6:00 PM or 6:30 PM\n- The private boat costs ₹2,000 for 1–7 guests; solo guests pay the same per-boat price\n- No snacks or tea are included in the Sunset ride\n- Peak season (Dec-Jan) requires earlier booking\n- Ask us about your date and any special requests before booking; the tour does not extend beyond the approved 2-hour Sunset slot",
    ],
    image: "/images/tour-sunset-2.webp",
    category: "Travel Guide",
    author: "GoVillage Alleppey",
    date: "2026-01-20",
    readTime: "4 min read",
    tags: ["sunset cruise", "alleppey", "backwaters", "photography", "boat ride"],
  },
  {
    id: "family-friendly-alleppey",
    slug: "family-friendly-alleppey-backwater-activities",
    title: "Family-Friendly Alleppey — Best Backwater Activities for Kids",
    metaTitle: "Family-Friendly Alleppey Activities for Kids | GoVillage Alleppey",
    metaDescription: "Top family-friendly backwater activities in Alleppey for children. Safe shikara rides, village tours, birdwatching & more — Kerala holiday with kids guide.",
    excerpt: "Travelling to Alleppey with kids? Here are the best family-friendly backwater activities that children absolutely love.",
    content: [
      "Alleppey isn't just for couples and solo travellers — it's actually one of the best family destinations in Kerala. The backwaters offer a unique, educational, and exciting experience that kids of all ages love. Here's why you should bring the whole family.",
      "## Why Kids Love Shikara Rides\n\nThere's something magical about being on a boat for children. The gentle rocking motion, spotting fish in the water, watching birds dive for prey, and waving to local children along the canals — every moment is an adventure. Our shikara boats are stable and safe, with lifejackets available in children's sizes.",
      "## Top Activities for Families\n\n### 🐦 Birdwatching at Eagle Point\nKids are fascinated by the Brahminy kites that soar overhead at Eagle Point. Our guides help children identify different bird species, turning the trip into a fun nature lesson.\n\n### 🌴 Toddy Tapping Demonstration\nWatching a toddy tapper climb a coconut palm is jaw-dropping for adults and kids alike. It's a skill passed down through generations, and children are amazed by the agility and bravery of the climbers.\n\n### 🎣 Traditional Fishing\nOn our village tours, children can see (and sometimes try) traditional Chinese fishing net operations. It's hands-on, educational, and incredibly fun.\n\n### 🍚 Village Life Experience\nVisiting a local village is like stepping back in time. Kids love seeing coir-making (coconut fibre rope), traditional cooking on wood fires, and playing with local children.",
      "## Safety on Our Boats\n\nYour children's safety is our top priority:\n- Life jackets in all sizes, including for toddlers\n- Stable, flat-bottomed shikara design\n- Experienced boatmen who are trained in child safety\n- Foldable roof for sun/rain protection\n- No alcohol permitted on any of our boats\n- First aid kit on every boat",
      "## Best Package for Families\n\nWe recommend our **Kuttanadu Village Tour** for families. It's a 2.5-hour tour with narrow canal exploration, village visits and Eagle Point birdwatching. Restaurant food is paid separately.\n\nFor families with younger children, our **1-Hour Shikara Ride** or **2-Hour Shikara Ride** is the perfect introduction — long enough to enjoy the experience but short enough to keep little ones happy.",
      "## Tips for Visiting with Kids\n\n- Carry water and light snacks (snacks are not included on the boat)\n- Apply sunscreen before the ride\n- Bring binoculars for birdwatching — kids love them\n- Morning rides (9-11 AM) are cooler and more comfortable for children\n- Our boats have cushioned seating, but bring a small pillow for toddlers",
    ],
    image: "/images/tour-family-boat.webp",
    category: "Family Travel",
    author: "GoVillage Alleppey",
    date: "2026-01-15",
    readTime: "6 min read",
    tags: ["family", "kids", "alleppey", "activities", "safe", "backwaters"],
  },
];
