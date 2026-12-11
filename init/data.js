const VALID_CATEGORIES = [
  "Trending",
  "Rooms",
  "Iconic Cities",
  "Mountains",
  "Castles",
  "Amazing Pools",
  "Camping",
  "Farms",
  "Arctic",
  "Domes",
  "Boats",
];

function inferCategory(item, index) {
  const text = `${item.title || ""} ${item.description || ""} ${item.location || ""}`.toLowerCase();

  if (
    text.includes("mountain") ||
    text.includes("alpine") ||
    text.includes("ski") ||
    text.includes("banff") ||
    text.includes("manali") ||
    text.includes("shimla") ||
    text.includes("lake tahoe")
  ) {
    return "Mountains";
  }
  if (text.includes("pool") || text.includes("lagoon") || text.includes("spa")) {
    return "Amazing Pools";
  }
  if (text.includes("castle") || text.includes("palace") || text.includes("heritage")) {
    return "Castles";
  }
  if (
    text.includes("camp") ||
    text.includes("safari") ||
    text.includes("desert") ||
    text.includes("treehouse")
  ) {
    return "Camping";
  }
  if (
    text.includes("farm") ||
    text.includes("olive") ||
    text.includes("botanical") ||
    text.includes("cotswolds") ||
    text.includes("villa")
  ) {
    return "Farms";
  }
  if (
    text.includes("arctic") ||
    text.includes("snow") ||
    text.includes("ice") ||
    text.includes("zurich") ||
    text.includes("new hampshire")
  ) {
    return "Arctic";
  }
  if (
    text.includes("dome") ||
    text.includes("glasshouse") ||
    text.includes("igloo") ||
    text.includes("pavilion")
  ) {
    return "Domes";
  }
  if (
    text.includes("boat") ||
    text.includes("island") ||
    text.includes("canal") ||
    text.includes("waterfront") ||
    text.includes("oceanfront") ||
    text.includes("beach") ||
    text.includes("maldives")
  ) {
    return "Boats";
  }
  if (
    text.includes("new york") ||
    text.includes("tokyo") ||
    text.includes("paris") ||
    text.includes("amsterdam") ||
    text.includes("singapore") ||
    text.includes("mumbai") ||
    text.includes("jaipur") ||
    text.includes("bhubaneswar") ||
    text.includes("kyoto") ||
    text.includes("barcelona") ||
    text.includes("dubai") ||
    text.includes("miami") ||
    text.includes("boston") ||
    text.includes("los angeles") ||
    text.includes("downtown") ||
    text.includes("skyline")
  ) {
    return "Iconic Cities";
  }
  if (
    text.includes("room") ||
    text.includes("suite") ||
    text.includes("loft") ||
    text.includes("apartment") ||
    text.includes("hotel") ||
    text.includes("cottage") ||
    text.includes("bistro")
  ) {
    return "Rooms";
  }

  return VALID_CATEGORIES[index % VALID_CATEGORIES.length];
}

const baseListings = [
  {
    title: "Cozy Beachfront Cottage",
    description:
      "Escape to this charming beachfront cottage for a relaxing getaway. Enjoy stunning ocean views and easy access to the beach.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60",
    },
    price: 1500,
    location: "Malibu",
    country: "United States",
  },
  {
    title: "Modern Loft in Downtown",
    description:
      "Stay in the heart of the city in this stylish loft apartment. Perfect for urban explorers!",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1200,
    location: "New York City",
    country: "United States",
  },
  {
    title: "Mountain Retreat",
    description:
      "Unplug and unwind in this peaceful mountain cabin. Surrounded by nature, it's a perfect place to recharge.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1000,
    location: "Aspen",
    country: "United States",
  },
  {
    title: "Historic Villa in Tuscany",
    description:
      "Experience the charm of Tuscany in this beautifully restored villa. Explore the rolling hills and vineyards.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 2500,
    location: "Florence",
    country: "Italy",
  },
  {
    title: "Secluded Treehouse Getaway",
    description:
      "Live among the treetops in this unique treehouse retreat. A true nature lover's paradise.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 800,
    location: "Portland",
    country: "United States",
  },
  {
    title: "Beachfront Paradise",
    description:
      "Step out of your door onto the sandy beach. This beachfront condo offers the ultimate relaxation.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 2000,
    location: "Cancun",
    country: "Mexico",
  },
  {
    title: "Rustic Cabin by the Lake",
    description:
      "Spend your days fishing and kayaking on the serene lake. This cozy cabin is perfect for outdoor enthusiasts.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 900,
    location: "Lake Tahoe",
    country: "United States",
  },
  {
    title: "Luxury Penthouse with City Views",
    description:
      "Indulge in luxury living with panoramic city views from this stunning penthouse apartment.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2t5JTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 3500,
    location: "Los Angeles",
    country: "United States",
  },
  {
    title: "Ski-In/Ski-Out Chalet",
    description:
      "Hit the slopes right from your doorstep in this ski-in/ski-out chalet in the Swiss Alps.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHNreSUyMHZhY2F0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 3000,
    location: "Verbier",
    country: "Switzerland",
  },
  {
    title: "Safari Lodge in the Serengeti",
    description:
      "Experience the thrill of the wild in a comfortable safari lodge. Witness the Great Migration up close.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 4000,
    location: "Serengeti National Park",
    country: "Tanzania",
  },
  {
    title: "Historic Canal House",
    description:
      "Stay in a piece of history in this beautifully preserved canal house in Amsterdam's iconic district.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FtcGluZ3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Amsterdam",
    country: "Netherlands",
  },
  {
    title: "Private Island Retreat",
    description:
      "Have an entire island to yourself for a truly exclusive and unforgettable vacation experience.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1618140052121-39fc6db33972?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bG9kZ2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 10000,
    location: "Fiji",
    country: "Fiji",
  },
  {
    title: "Charming Cottage in the Cotswolds",
    description:
      "Escape to the picturesque Cotswolds in this quaint and charming cottage with a thatched roof.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602088113235-229c19758e9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YmVhY2glMjB2YWNhdGlvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1200,
    location: "Cotswolds",
    country: "United Kingdom",
  },
  {
    title: "Historic Brownstone in Boston",
    description:
      "Step back in time in this elegant historic brownstone located in the heart of Boston.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1533619239233-6280475a633a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNreSUyMHZhY2F0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 2200,
    location: "Boston",
    country: "United States",
  },
  {
    title: "Beachfront Bungalow in Bali",
    description:
      "Relax on the sandy shores of Bali in this beautiful beachfront bungalow with a private pool.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602391833977-358a52198938?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fGNhbXBpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Bali",
    country: "Indonesia",
  },
  {
    title: "Mountain View Cabin in Banff",
    description:
      "Enjoy breathtaking mountain views from this cozy cabin in the Canadian Rockies.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1500,
    location: "Banff",
    country: "Canada",
  },
  {
    title: "Art Deco Apartment in Miami",
    description:
      "Step into the glamour of the 1920s in this stylish Art Deco apartment in South Beach.",
    image: {
      filename: "listingimage",
      url: "https://plus.unsplash.com/premium_photo-1670963964797-942df1804579?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1600,
    location: "Miami",
    country: "United States",
  },
  {
    title: "Tropical Villa in Phuket",
    description:
      "Escape to a tropical paradise in this luxurious villa with a private infinity pool in Phuket.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 3000,
    location: "Phuket",
    country: "Thailand",
  },
  {
    title: "Historic Castle in Scotland",
    description:
      "Live like royalty in this historic castle in the Scottish Highlands. Explore the rugged beauty of the area.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1585543805890-6051f7829f98?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGJlYWNoJTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 4000,
    location: "Scottish Highlands",
    country: "United Kingdom",
  },
  {
    title: "Desert Oasis in Dubai",
    description:
      "Experience luxury in the middle of the desert in this opulent oasis in Dubai with a private pool.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1518684079-3c830dcef090?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHViYWl8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 5000,
    location: "Dubai",
    country: "United Arab Emirates",
  },
  {
    title: "Rustic Log Cabin in Montana",
    description:
      "Unplug and unwind in this cozy log cabin surrounded by the natural beauty of Montana.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1100,
    location: "Montana",
    country: "United States",
  },
  {
    title: "Beachfront Villa in Greece",
    description:
      "Enjoy the crystal-clear waters of the Mediterranean in this beautiful beachfront villa on a Greek island.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dmlsbGF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 2500,
    location: "Mykonos",
    country: "Greece",
  },
  {
    title: "Eco-Friendly Treehouse Retreat",
    description:
      "Stay in an eco-friendly treehouse nestled in the forest. It's the perfect escape for nature lovers.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1488462237308-ecaa28b729d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c2t5JTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 750,
    location: "Costa Rica",
    country: "Costa Rica",
  },
  {
    title: "Historic Cottage in Charleston",
    description:
      "Experience the charm of historic Charleston in this beautifully restored cottage with a private garden.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1600,
    location: "Charleston",
    country: "United States",
  },
  {
    title: "Modern Apartment in Tokyo",
    description:
      "Explore the vibrant city of Tokyo from this modern and centrally located apartment.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1480796927426-f609979314bd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHRva3lvfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 2000,
    location: "Tokyo",
    country: "Japan",
  },
  {
    title: "Lakefront Cabin in New Hampshire",
    description:
      "Spend your days by the lake in this cozy cabin in the scenic White Mountains of New Hampshire.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDF8fGNhbXBpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1200,
    location: "New Hampshire",
    country: "United States",
  },
  {
    title: "Luxury Villa in the Maldives",
    description:
      "Indulge in luxury in this overwater villa in the Maldives with stunning views of the Indian Ocean.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bGFrZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 6000,
    location: "Maldives",
    country: "Maldives",
  },
  {
    title: "Ski Chalet in Aspen",
    description:
      "Hit the slopes in style with this luxurious ski chalet in the world-famous Aspen ski resort.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGxha2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 4000,
    location: "Aspen",
    country: "United States",
  },
  {
    title: "Secluded Beach House in Costa Rica",
    description:
      "Escape to a secluded beach house on the Pacific coast of Costa Rica. Surf, relax, and unwind.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhY2glMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Costa Rica",
    country: "Costa Rica",
  },
  {
    title: "Infinity Pool Sanctuary Resort",
    description:
      "Unwind beside a temperature-controlled infinity pool overlooking lush hills with poolside cabanas and sunset lounge service.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&w=800&q=60",
    },
    price: 3400,
    location: "Ubud",
    country: "Indonesia",
  },
  {
    title: "Grand Courtyard Boutique Hotel",
    description:
      "Elegant city hotel featuring a tranquil central pool deck, warm designer suites, and attentive concierge hospitality.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=60",
    },
    price: 2600,
    location: "Jaipur",
    country: "India",
  },
  {
    title: "Candlelit Terrace Coastal Restaurant",
    description:
      "Dine under starlit skies at a scenic waterfront restaurant serving wood-fired plates, fresh catch, and craft mocktails.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=60",
    },
    price: 1400,
    location: "Lisbon",
    country: "Portugal",
  },
  {
    title: "Lagoon Palm Beach Resort",
    description:
      "Sprawling tropical resort surrounded by palm gardens, turquoise pools, private loungers, and coastal dining spots.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=60",
    },
    price: 3800,
    location: "Phuket",
    country: "Thailand",
  },
  {
    title: "Rooftop Pool & Sky Hotel",
    description:
      "Modern high-rise hotel with a panoramic rooftop lap pool, sleek minimalist rooms, and sweeping evening city views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=60",
    },
    price: 2900,
    location: "Singapore",
    country: "Singapore",
  },
  {
    title: "Olive Grove Bistro & Kitchen",
    description:
      "Warm rustic restaurant set amidst olive trees, offering seasonal tasting menus, artisan breads, and open-air seating.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=60",
    },
    price: 1250,
    location: "Kyoto",
    country: "Japan",
  },
  {
    title: "Azure Lagoon Spa Resort",
    description:
      "Peaceful wellness resort built around a calm emerald swimming pool with hydrotherapy decks and private garden villas.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=60",
    },
    price: 4200,
    location: "Santorini",
    country: "Greece",
  },
  {
    title: "Velvet Lounge & Grill House",
    description:
      "Stylish evening dining room with ambient lighting, curated plates, and a relaxed cocktail bar for food lovers.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=60",
    },
    price: 1650,
    location: "Mumbai",
    country: "India",
  },
];

const extraImageUrls = [
  "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1561501900-3701fa6a0864?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=800&q=60",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=60",
];

const adjectives = [
  "Royal",
  "Sunset",
  "Emerald",
  "Azure",
  "Golden",
  "Serene",
  "Velvet",
  "Grand",
  "Pearl",
  "Mistwood",
  "Coral",
  "Starlight",
  "Sapphire",
  "Tranquil",
  "Breezy",
  "Ivory",
  "Horizon",
  "Palm",
  "Crystal",
  "Amber",
  "Celestial",
  "Silver",
];

const stayStyles = [
  {
    name: "Infinity Pool Villa",
    desc: "Relax beside a private temperature-controlled pool with panoramic views, plush sun loungers, and peaceful evening ambiance.",
  },
  {
    name: "Boutique Courtyard Hotel",
    desc: "Stay in a refined boutique suite featuring courtyard gardens, warm hospitality, and curated local dining experiences.",
  },
  {
    name: "Rooftop Cafe & Bistro",
    desc: "Enjoy artisan coffee, wood-fired delicacies, and golden-hour views from an airy open-air terrace lounge.",
  },
  {
    name: "Lagoon Spa Resort",
    desc: "Rejuvenate at a tranquil resort surrounded by tropical palms, calm pools, wellness decks, and coastal breezes.",
  },
  {
    name: "Glasshouse Horizon Retreat",
    desc: "Wake up to floor-to-ceiling scenic views in a modern architectural stay designed for comfort and serenity.",
  },
  {
    name: "Waterfront Grill & Lounge",
    desc: "Dine and unwind right by the water with fresh coastal cuisine, ambient lantern lighting, and breezy decks.",
  },
  {
    name: "Timber & Pool Mountain Lodge",
    desc: "Cozy luxury lodge combining warm wooden interiors, heated outdoor pools, and crisp mountain air.",
  },
  {
    name: "Heritage Palace Suite",
    desc: "Experience timeless elegance with carved stone arches, serene water fountains, and spacious luxury suites.",
  },
  {
    name: "Oceanfront Cabana Stay",
    desc: "Step onto soft sands right from your private deck with uninterrupted sea views and swaying palms.",
  },
  {
    name: "Botanical Garden Kitchen & Stay",
    desc: "Surrounded by lush greenery, offering farm-to-table dining, sunny patios, and peaceful rooms.",
  },
  {
    name: "Skyline Lap Pool Hotel",
    desc: "Contemporary city escape boasting an elevated rooftop swimming pool, sleek interiors, and vibrant night views.",
  },
  {
    name: "Cliffside Terrace Sanctuary",
    desc: "Perched high above scenic waters with private plunge pools, sunset decks, and quiet luxury.",
  },
  {
    name: "Artisan Bakery & Loft",
    desc: "Warm sunlit loft above a charming European-style cafe serving fresh pastries and specialty brews.",
  },
  {
    name: "Desert Oasis Pool Camp",
    desc: "Luxury tented retreat with a serene oasis pool, lantern-lit dining, and clear stargazing skies.",
  },
  {
    name: "Lakeside Pavilion Resort",
    desc: "Peaceful waterfront pavilions with private jetties, infinity pools, and tranquil morning mist.",
  },
  {
    name: "Starlit Garden Dining House",
    desc: "Intimate open-air restaurant surrounded by fairy-lit trees, seasonal menus, and warm hospitality.",
  },
];

const destinations = [
  { location: "Bhubaneswar", country: "India" },
  { location: "Goa", country: "India" },
  { location: "Udaipur", country: "India" },
  { location: "Manali", country: "India" },
  { location: "Jaipur", country: "India" },
  { location: "Rishikesh", country: "India" },
  { location: "Munnar", country: "India" },
  { location: "Alibaug", country: "India" },
  { location: "Coorg", country: "India" },
  { location: "Shimla", country: "India" },
  { location: "Ubud", country: "Indonesia" },
  { location: "Santorini", country: "Greece" },
  { location: "Amalfi", country: "Italy" },
  { location: "Kyoto", country: "Japan" },
  { location: "Zurich", country: "Switzerland" },
  { location: "Barcelona", country: "Spain" },
  { location: "Dubai", country: "United Arab Emirates" },
  { location: "Phuket", country: "Thailand" },
  { location: "Queenstown", country: "New Zealand" },
  { location: "Cape Town", country: "South Africa" },
];

const rawListings = [...baseListings];
const usedTitles = new Set(baseListings.map((item) => item.title));

let i = 0;
while (rawListings.length < 300) {
  const adj = adjectives[i % adjectives.length];
  const style = stayStyles[Math.floor(i / adjectives.length) % stayStyles.length];
  const dest = destinations[(i * 7 + Math.floor(i / 15)) % destinations.length];
  const title = `${adj} ${style.name}`;

  if (!usedTitles.has(title)) {
    usedTitles.add(title);
    const imgUrl = extraImageUrls[(i * 11) % extraImageUrls.length];
    const price = 1150 + ((i * 450) % 7850);

    rawListings.push({
      title,
      description: `${style.desc} Situated in ${dest.location}, ${dest.country}, designed for a memorable stay.`,
      image: {
        filename: "listingimage",
        url: imgUrl,
      },
      price,
      location: dest.location,
      country: dest.country,
    });
  }

  i++;
}

const sampleListings = rawListings.map((item, idx) => ({
  ...item,
  category: item.category || inferCategory(item, idx),
}));

module.exports = { data: sampleListings };