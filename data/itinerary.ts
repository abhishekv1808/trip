// ──────────────────────────────────────────────────────────────
// Trip data — single source of truth for every section
// ──────────────────────────────────────────────────────────────

export interface Stop {
  id: string;
  name: string;
  mapsUrl: string;
  distanceFromPrev?: string;
  travelTime?: string;
  arrival?: string;
  timeToSpend?: string;
  jeepRequired?: boolean;
  description?: string;
  highlight?: boolean;
  icon?:
    | "waterfall"
    | "mountain"
    | "coffee"
    | "temple"
    | "viewpoint"
    | "lake"
    | "trek"
    | "bus"
    | "hotel"
    | "food"
    | "bike";
}

export interface Meal {
  label: string;
  time?: string;
  options?: string[];
}

export interface DayPlan {
  id: string;
  label: string;
  title: string;
  subtitle?: string;
  emoji: string;
  totalDistance?: string;
  meals?: Meal[];
  stops: Stop[];
}

export interface BudgetItem {
  item: string;
  costRange: string;
  icon?: string;
}

export interface ProTip {
  id: string;
  text: string;
  emoji?: string;
}

export interface PackingItem {
  id: string;
  item: string;
  category: string;
}

export interface EmergencyContact {
  id: string;
  label: string;
  number: string;
  icon: string;
}

// ── Trip metadata ────────────────────────────────────────────

export const tripMeta = {
  title: "Chikkamagaluru",
  subtitle: "A Western Ghats Adventure",
  route: "Bangalore → Chikkamagaluru",
  duration: "3 Days / 2 Nights",
  totalDistance: "~295 km riding",
  transport: "Sleeper Bus + Scooter",
  budgetRange: "₹11,000 – ₹18,000",
  people: "2 People",
  bestSeason: "Oct – Mar",
};

// ── Day plans ────────────────────────────────────────────────

export const days: DayPlan[] = [
  {
    id: "day-0",
    label: "Day 0",
    title: "Journey Begins",
    subtitle: "Bangalore → Chikkamagaluru",
    emoji: "🌙",
    stops: [
      {
        id: "d0-bus",
        name: "Board Sleeper Bus",
        mapsUrl: "https://maps.google.com/?q=Majestic+Bus+Station+Bangalore",
        arrival: "10:00 PM – 11:30 PM",
        description:
          "Board an overnight sleeper bus from Bangalore. Settle in for the ~6-hour overnight journey through the Deccan Plateau into the Western Ghats.",
        icon: "bus",
      },
      {
        id: "d0-arrive",
        name: "Arrive in Chikkamagaluru",
        mapsUrl: "https://maps.google.com/?q=Chikkamagaluru+Bus+Stand",
        arrival: "5:30 – 6:00 AM",
        description:
          "Reach Chikkamagaluru in the early morning mist. The air hits different — cool, coffee-scented, and green everywhere.",
        icon: "mountain",
      },
      {
        id: "d0-checkin",
        name: "Check-in & Rent Bike",
        mapsUrl: "https://maps.google.com/?q=Chikkamagaluru+Hotels",
        arrival: "6:00 – 7:00 AM",
        timeToSpend: "~1 hour",
        description:
          "Freshen up at the hotel, drop luggage, and rent a scooter or bike for the next 3 days of hill exploration.",
        icon: "bike",
      },
    ],
  },
  {
    id: "day-1",
    label: "Day 1",
    title: "Kemmanagundi Circuit",
    subtitle: "Adventure Day",
    emoji: "⛰️",
    totalDistance: "~140 km",
    meals: [
      {
        label: "Breakfast",
        time: "7:00 AM",
        options: ["Town Canteen", "Hotel Mayura Deluxe"],
      },
      {
        label: "Lunch",
        time: "12:30 – 1:30 PM",
        options: ["Near Kemmanagundi"],
      },
      {
        label: "Dinner",
        time: "7:30 PM",
        options: ["Back in town"],
      },
    ],
    stops: [
      {
        id: "d1-kallathigiri",
        name: "Kallathigiri Falls",
        mapsUrl: "https://maps.google.com/?q=Kallathigiri+Falls",
        distanceFromPrev: "48 km",
        travelTime: "1 hr 15 min",
        arrival: "8:15 AM",
        timeToSpend: "20–30 minutes",
        description:
          "Your first waterfall of the trip. A scenic cascade surrounded by dense forest. The morning light filters through the canopy, making it a perfect warm-up stop.",
        icon: "waterfall",
      },
      {
        id: "d1-kemmanagundi",
        name: "Kemmanagundi",
        mapsUrl: "https://maps.google.com/?q=Kemmanagundi",
        distanceFromPrev: "12 km",
        travelTime: "25 min",
        arrival: "9:00 AM",
        timeToSpend: "1 hour",
        description:
          "Explore the Rock Garden, Raj Bhavan Viewpoint, and the charming hill station area. Originally the summer retreat of the Mysore Maharajas.",
        icon: "mountain",
      },
      {
        id: "d1-zpoint",
        name: "Z Point Trek",
        mapsUrl: "https://maps.google.com/?q=Z+Point+Kemmanagundi",
        distanceFromPrev: "2 km",
        travelTime: "5 min",
        arrival: "10:00 AM",
        timeToSpend: "2–3 hours",
        highlight: true,
        description:
          "An easy-to-moderate trek through shola forests to a stunning sunset/sunrise viewpoint. The trail winds through thick greenery and opens up to panoramic views of the valley below.",
        icon: "trek",
      },
      {
        id: "d1-hebbe",
        name: "Hebbe Falls",
        mapsUrl: "https://maps.google.com/?q=Hebbe+Falls",
        distanceFromPrev: "~10 km to jeep point",
        travelTime: "30 min + jeep ride",
        arrival: "2:00 PM",
        timeToSpend: "2–3 hours",
        jeepRequired: true,
        highlight: true,
        description:
          "One of the most beautiful waterfalls in Karnataka, hidden deep in the coffee estates. The jeep ride through muddy trails is an adventure in itself. The falls drop in two stages — Dodda Hebbe and Chikka Hebbe.",
        icon: "waterfall",
      },
      {
        id: "d1-return",
        name: "Return to Chikkamagaluru",
        mapsUrl: "https://maps.google.com/?q=Chikkamagaluru",
        distanceFromPrev: "58 km",
        travelTime: "1 hr 45 min",
        arrival: "7:00 PM",
        description:
          "Ride back through the winding ghats as the sun sets. Dinner and rest — you'll need the energy for tomorrow's peak circuit.",
        icon: "hotel",
      },
    ],
  },
  {
    id: "day-2",
    label: "Day 2",
    title: "Mullayanagiri Circuit",
    subtitle: "Karnataka's Highest Peak",
    emoji: "🏔️",
    totalDistance: "~75 km",
    meals: [
      {
        label: "Breakfast",
        time: "7:00 AM",
        options: ["Town Canteen", "Hotel Mayura Deluxe"],
      },
      { label: "Lunch", time: "1:00 PM" },
    ],
    stops: [
      {
        id: "d2-mullayanagiri",
        name: "Mullayanagiri Peak",
        mapsUrl: "https://maps.google.com/?q=Mullayanagiri+Peak",
        distanceFromPrev: "18 km",
        travelTime: "40 min",
        arrival: "8:00 AM",
        timeToSpend: "1 hour",
        highlight: true,
        description:
          "Karnataka's highest peak at ~1,930 m. Climb the steps to the small Shiva temple at the summit for 360° views of rolling green hills disappearing into the clouds.",
        icon: "mountain",
      },
      {
        id: "d2-seethalayyanagiri",
        name: "Seethalayyanagiri Temple",
        mapsUrl: "https://maps.google.com/?q=Seethalayyanagiri+Temple",
        distanceFromPrev: "5 km",
        travelTime: "15 min",
        arrival: "9:15 AM",
        timeToSpend: "20 minutes",
        description:
          "A serene hilltop temple with panoramic views. Less crowded than Mullayanagiri and equally beautiful.",
        icon: "temple",
      },
      {
        id: "d2-honnammana",
        name: "Honnammana Halla Falls",
        mapsUrl: "https://maps.google.com/?q=Honnammana+Halla+Falls",
        distanceFromPrev: "4 km",
        travelTime: "10 min",
        arrival: "10:00 AM",
        timeToSpend: "20 minutes",
        description:
          "A charming seasonal waterfall named after a local legend. The surrounding rocks create natural pools perfect for a quick dip.",
        icon: "waterfall",
      },
      {
        id: "d2-jhari",
        name: "Jhari Falls (Buttermilk Falls)",
        mapsUrl: "https://maps.google.com/?q=Jhari+Falls",
        distanceFromPrev: "5 km",
        travelTime: "15 min",
        arrival: "10:30 AM",
        timeToSpend: "1.5–2 hours",
        jeepRequired: true,
        description:
          "Also called Buttermilk Falls for its frothy, milky-white cascade. Requires a jeep ride through coffee plantations — the bouncy ride is half the fun.",
        icon: "waterfall",
      },
      {
        id: "d2-bababudangiri",
        name: "Baba Budangiri / Datta Peeta",
        mapsUrl: "https://maps.google.com/?q=Baba+Budangiri",
        distanceFromPrev: "12 km",
        travelTime: "25 min",
        arrival: "2:00 PM",
        timeToSpend: "45 minutes",
        highlight: true,
        description:
          "A sacred shrine revered by both Hindus and Muslims. Legend says Baba Budan brought the first coffee seeds to India from Yemen, planting them on these very hills.",
        icon: "temple",
      },
      {
        id: "d2-manikyadhara",
        name: "Manikyadhara Falls",
        mapsUrl: "https://maps.google.com/?q=Manikyadhara+Falls",
        distanceFromPrev: "1 km",
        travelTime: "5 min",
        arrival: "3:00 PM",
        timeToSpend: "30 minutes",
        description:
          "A sacred waterfall believed to have healing properties. The ice-cold water is a refreshing surprise at this altitude.",
        icon: "waterfall",
      },
      {
        id: "d2-attigundi",
        name: "Attigundi View Point",
        mapsUrl: "https://maps.google.com/?q=Attigundi+View+Point",
        distanceFromPrev: "3 km",
        travelTime: "10 min",
        timeToSpend: "20 minutes",
        description:
          "A lesser-known viewpoint with sweeping views of the Baba Budangiri range. Usually uncrowded — perfect for quiet contemplation.",
        icon: "viewpoint",
      },
      {
        id: "d2-galikere",
        name: "Galikere Lake",
        mapsUrl: "https://maps.google.com/?q=Galikere+Lake",
        distanceFromPrev: "4 km",
        travelTime: "10 min",
        arrival: "4:30 PM",
        timeToSpend: "30 minutes",
        description:
          "A peaceful lake surrounded by hills, originally built by the Hoysala rulers. The mirror-like water reflects the surrounding peaks beautifully.",
        icon: "lake",
      },
      {
        id: "d2-siricoffee",
        name: "Siri Coffee",
        mapsUrl: "https://maps.google.com/?q=Siri+Coffee+Chikmagalur",
        distanceFromPrev: "8 km",
        travelTime: "20 min",
        arrival: "5:15 PM",
        timeToSpend: "1–1.5 hours",
        highlight: true,
        description:
          "End the day at this beloved local café. Sip estate-fresh filter coffee, grab snacks, and watch the sunset paint the hills golden. The perfect way to close Day 2.",
        icon: "coffee",
      },
      {
        id: "d2-return",
        name: "Return to Town",
        mapsUrl: "https://maps.google.com/?q=Chikkamagaluru",
        distanceFromPrev: "15 km",
        travelTime: "30 min",
        arrival: "6:30 – 7:00 PM",
        description: "Head back to town for a well-deserved dinner and rest.",
        icon: "hotel",
      },
    ],
  },
  {
    id: "day-3",
    label: "Day 3",
    title: "Coffee, Lake & Heritage",
    subtitle: "Culture Day",
    emoji: "☕",
    totalDistance: "~80–90 km",
    meals: [
      {
        label: "Breakfast",
        time: "8:00 AM",
        options: ["Town Canteen"],
      },
      {
        label: "Lunch",
        time: "1:30 PM",
        options: ["Vishnu Delicacy (vegetarian)"],
      },
    ],
    stops: [
      {
        id: "d3-museum",
        name: "Coffee Museum",
        mapsUrl: "https://maps.google.com/?q=Coffee+Museum+Chikkamagaluru",
        distanceFromPrev: "6 km",
        travelTime: "15 min",
        arrival: "9:00 AM",
        timeToSpend: "1 hour",
        description:
          "Learn the story of Indian coffee — from Baba Budan's legendary 7 seeds smuggled from Yemen to Chikkamagaluru becoming the coffee capital of India. Interactive exhibits and tasting.",
        icon: "coffee",
      },
      {
        id: "d3-worldofcoffee",
        name: "World of Coffee",
        mapsUrl: "https://maps.google.com/?q=World+of+Coffee+Chikkamagaluru",
        distanceFromPrev: "2 km",
        travelTime: "5 min",
        arrival: "10:15 AM",
        timeToSpend: "1 hour",
        description:
          "Coffee tasting experience and shopping. Sample different roasts and blends, and pick up freshly roasted beans to take home.",
        icon: "coffee",
      },
      {
        id: "d3-estate",
        name: "Coffee Estate Visit",
        mapsUrl: "https://maps.google.com/?q=Coffee+Estate+Chikkamagaluru",
        distanceFromPrev: "~5 km",
        travelTime: "10 min",
        arrival: "11:30 AM",
        timeToSpend: "1.5–2 hours",
        highlight: true,
        description:
          "Walk through a working coffee plantation. See the plants up close, learn about growing and processing, and breathe in the intoxicating aroma of fresh coffee cherries.",
        icon: "coffee",
      },
      {
        id: "d3-hirekolale",
        name: "Hirekolale Lake",
        mapsUrl: "https://maps.google.com/?q=Hirekolale+Lake",
        distanceFromPrev: "10 km",
        travelTime: "20 min",
        arrival: "3:00 PM",
        timeToSpend: "1–1.5 hours",
        highlight: true,
        description:
          "A picturesque man-made lake with the Western Ghats as a backdrop. The golden-hour light here is magical — great for photos and a peaceful walk along the banks.",
        icon: "lake",
      },
      {
        id: "d3-belur",
        name: "Belur Chennakeshava Temple",
        mapsUrl: "https://maps.google.com/?q=Chennakeshava+Temple+Belur",
        distanceFromPrev: "~25 km",
        travelTime: "45 min",
        arrival: "5:00 PM",
        timeToSpend: "1–1.5 hours",
        highlight: true,
        description:
          "A masterpiece of Hoysala architecture, built over 103 years starting in 1117 AD. Every inch of the exterior is covered in intricate carvings — dancers, elephants, lions, and mythological scenes. UNESCO World Heritage site.",
        icon: "temple",
      },
      {
        id: "d3-returnfinal",
        name: "Return & Board Bus",
        mapsUrl: "https://maps.google.com/?q=Chikkamagaluru+Bus+Stand",
        distanceFromPrev: "~25 km",
        travelTime: "45 min",
        arrival: "7:30 PM",
        description:
          "Head back to town. Dinner, return the bike, collect luggage. Board the sleeper bus (9:00–11:00 PM) and arrive back in Bangalore the next morning.",
        icon: "bus",
      },
    ],
  },
];

// ── Budget ───────────────────────────────────────────────────

export const budgetItems: BudgetItem[] = [
  { item: "Sleeper Bus (round trip)", costRange: "₹2,500 – ₹4,000", icon: "🚌" },
  { item: "Bike Rental (3 days)", costRange: "₹1,500 – ₹2,500", icon: "🏍️" },
  { item: "Petrol", costRange: "₹600 – ₹800", icon: "⛽" },
  { item: "Hotel (2 nights)", costRange: "₹2,500 – ₹6,000", icon: "🏨" },
  { item: "Food", costRange: "₹2,000 – ₹3,500", icon: "🍽️" },
  { item: "Hebbe Jeep", costRange: "₹500 – ₹800", icon: "🚙" },
  { item: "Jhari Jeep", costRange: "₹400 – ₹600", icon: "🚙" },
];

export const budgetTotal = "₹11,000 – ₹18,000";

// ── Pro Tips ─────────────────────────────────────────────────

export const proTips: ProTip[] = [
  {
    id: "tip-1",
    text: "Start before 7 AM on Days 1 & 2 — the early light is magical and you beat the crowds",
    emoji: "🌅",
  },
  {
    id: "tip-2",
    text: "Carry cash for Hebbe and Jhari jeep rides — no UPI at the jeep points",
    emoji: "💵",
  },
  {
    id: "tip-3",
    text: "Download offline Google Maps for the Chikkamagaluru region — signal drops in the ghats",
    emoji: "📱",
  },
  {
    id: "tip-4",
    text: "Keep a raincoat handy even in non-monsoon months — hill weather is unpredictable",
    emoji: "🌧️",
  },
  {
    id: "tip-5",
    text: "Mullayanagiri may have vehicle restrictions and entry limits on weekends — reach early",
    emoji: "⚠️",
  },
];

// ── Packing Checklist ────────────────────────────────────────

export const packingItems: PackingItem[] = [
  // Essentials
  { id: "p-1", item: "ID proof (Aadhaar / Driving License)", category: "Essentials" },
  { id: "p-2", item: "Cash (₹5,000+ recommended)", category: "Essentials" },
  { id: "p-3", item: "Phone charger & power bank", category: "Essentials" },
  { id: "p-4", item: "Offline maps downloaded", category: "Essentials" },
  { id: "p-5", item: "Bus tickets (screenshot / printout)", category: "Essentials" },

  // Clothing
  { id: "p-6", item: "Warm jacket / hoodie", category: "Clothing" },
  { id: "p-7", item: "Raincoat / poncho", category: "Clothing" },
  { id: "p-8", item: "Comfortable trekking shoes", category: "Clothing" },
  { id: "p-9", item: "Extra pair of clothes", category: "Clothing" },
  { id: "p-10", item: "Cap / sunglasses", category: "Clothing" },

  // Gear
  { id: "p-11", item: "Small backpack / daypack", category: "Gear" },
  { id: "p-12", item: "Water bottle (1L+)", category: "Gear" },
  { id: "p-13", item: "Flashlight / phone torch", category: "Gear" },
  { id: "p-14", item: "Dry bags for electronics", category: "Gear" },

  // Health
  { id: "p-15", item: "Basic first-aid kit", category: "Health" },
  { id: "p-16", item: "Sunscreen SPF 50+", category: "Health" },
  { id: "p-17", item: "Motion sickness tablets", category: "Health" },
  { id: "p-18", item: "Mosquito repellent", category: "Health" },
  { id: "p-19", item: "Any personal medication", category: "Health" },
];

// ── Emergency / Important Contacts ──────────────────────────

export const emergencyContacts: EmergencyContact[] = [
  { id: "e-1", label: "Police (Chikkamagaluru)", number: "08262-230333", icon: "🚔" },
  { id: "e-2", label: "District Hospital", number: "08262-234634", icon: "🏥" },
  { id: "e-3", label: "Ambulance (National)", number: "108", icon: "🚑" },
  { id: "e-4", label: "Tourist Helpline", number: "1363", icon: "ℹ️" },
  { id: "e-5", label: "KSRTC Bus Enquiry", number: "08262-232346", icon: "🚌" },
];
