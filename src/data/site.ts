import {
  Compass,
  House,
  Images,
  Map,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";

export type NavSection = "home" | "trips" | "plan" | "gallery" | "connect";

export type NavItem = {
  id: NavSection;
  label: string;
  longLabel: string;
  icon: LucideIcon;
};

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", longLabel: "Home", icon: House },
  { id: "trips", label: "Trips", longLabel: "Trips & Guides", icon: Compass },
  { id: "plan", label: "Plan", longLabel: "Plan", icon: Map },
  { id: "gallery", label: "Gallery", longLabel: "Gallery", icon: Images },
  { id: "connect", label: "Connect", longLabel: "Connect", icon: MessageCircle },
];

export const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export const CONTACT = {
  email: "hello@packsyourbags.com",
  phoneDisplay: "+91 98765 43210",
  phoneE164: "+919372195581",
  whatsappNumber: "919372195581",
  instagramUrl: "https://www.instagram.com/packsyourbags03",
  instagramHandle: "@packsyourbags",
};

export const TRIP_CATEGORIES = [
  "All",
  "Mountains",
  "Beaches",
  "Adventure",
  "Culture",
] as const;

export type TripCategory = Exclude<(typeof TRIP_CATEGORIES)[number], "All">;
export type TripFilterCategory = (typeof TRIP_CATEGORIES)[number];

export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export type Trip = {
  id: string;
  title: string;
  location: string;
  category: TripCategory;
  image: string;
  imageAlt: string;
  days: number;
  nights: number;
  price: number;
  rating: number;
  reviews: number;
  bestTime: string;
  months: string[];
  nextDeparture: string;
  seatsLeft: number;
  totalSeats: number;
  badge: string;
  badgeTone: "mango" | "coral" | "sage";
  summary: string;
  highlights: string[];
  includes: string[];
};

export const TRIPS: Trip[] = [
  {
    id: "spiti",
    title: "Spiti Valley Road Trip",
    location: "Himachal Pradesh, India",
    category: "Mountains",
    image: "/images/trip-spiti.webp",
    imageAlt: "A whitewashed Himalayan monastery below snow-dusted peaks in Spiti",
    days: 6,
    nights: 5,
    price: 24999,
    rating: 4.9,
    reviews: 38,
    bestTime: "Jun – Sep",
    months: ["June", "July", "August", "September"],
    nextDeparture: "12 June 2027",
    seatsLeft: 4,
    totalSeats: 12,
    badge: "Filling fast",
    badgeTone: "coral",
    summary:
      "Six days of moonland mountains, tiny monasteries and chai stops with the best view in the room.",
    highlights: [
      "Sunrise at Key Monastery with the valley still asleep",
      "Chandratal under a sky thick with stars",
      "Village homestay dinner and a local story or three",
      "Slow drive through the Atal Tunnel and into the quiet",
    ],
    includes: [
      "5 nights in handpicked stays",
      "All road transfers from Chandigarh",
      "Daily breakfast and dinner",
      "A local trip host who knows every bend",
    ],
  },
  {
    id: "meghalaya",
    title: "Meghalaya Cloud Trail",
    location: "Shillong · Dawki · Cherrapunji",
    category: "Adventure",
    image: "/images/trip-meghalaya.webp",
    imageAlt: "A tall waterfall dropping into a lush green gorge in Meghalaya",
    days: 5,
    nights: 4,
    price: 21500,
    rating: 4.8,
    reviews: 26,
    bestTime: "Jun – Oct",
    months: ["June", "July", "August", "September", "October"],
    nextDeparture: "3 July 2027",
    seatsLeft: 6,
    totalSeats: 10,
    badge: "Monsoon favourite",
    badgeTone: "sage",
    summary:
      "Living root bridges, waterfalls that roar for days and the softest green you have ever seen.",
    highlights: [
      "Walk the living root bridges with a Khasi guide",
      "Boat ride on the glass-clear Umngot river",
      "Cave walk at Mawsmai and a picnic by a waterfall",
      "Market morning in Shillong with the group",
    ],
    includes: [
      "4 nights in boutique stays and homestays",
      "Private transfers across Meghalaya",
      "Daily breakfast and three dinners",
      "Local guide for every excursion",
    ],
  },
  {
    id: "bali",
    title: "Bali, Barefoot & Slow",
    location: "Ubud · Uluwatu · Nusa Penida",
    category: "Beaches",
    image: "/images/trip-bali.webp",
    imageAlt: "A Balinese sea temple silhouetted against a fiery sunset",
    days: 5,
    nights: 4,
    price: 42000,
    rating: 4.9,
    reviews: 31,
    bestTime: "Apr – Nov",
    months: ["April", "May", "June", "September", "October", "November"],
    nextDeparture: "22 May 2027",
    seatsLeft: 5,
    totalSeats: 10,
    badge: "Small-group pick",
    badgeTone: "mango",
    summary:
      "Rice fields at dawn, a temple at sunset and enough unscheduled time to actually unwind.",
    highlights: [
      "Sunrise walk through Ubud's rice terraces",
      "Nusa Penida island day with a local skipper",
      "Balinese cooking class and market tour",
      "Cliffside sunset at Uluwatu",
    ],
    includes: [
      "4 nights in a boutique villa",
      "Airport transfers and island day trip",
      "Daily breakfast and two group dinners",
      "A resident host on WhatsApp throughout",
    ],
  },
  {
    id: "ladakh",
    title: "Ladakh, Full Throttle",
    location: "Leh · Nubra · Pangong",
    category: "Adventure",
    image: "/images/trip-ladakh.webp",
    imageAlt: "A snow-covered mountain valley in Ladakh with two tiny hikers",
    days: 7,
    nights: 6,
    price: 33500,
    rating: 4.9,
    reviews: 44,
    bestTime: "Jun – Sep",
    months: ["June", "July", "August", "September"],
    nextDeparture: "3 July 2027",
    seatsLeft: 3,
    totalSeats: 10,
    badge: "Biker's pick",
    badgeTone: "mango",
    summary:
      "High passes, outrageous blues and long rides that empty your head in the best way.",
    highlights: [
      "Ride over Khardung La into the Nubra Valley",
      "Camel ride on the Hunder dunes",
      "Sunrise over Pangong Tso",
      "Riverside camp night with a bonfire",
    ],
    includes: [
      "6 nights across hotels and camps",
      "Royal Enfield with fuel and backup vehicle",
      "Daily breakfast and dinner",
      "Experienced road captain and mechanic",
    ],
  },
  {
    id: "kerala",
    title: "Kerala Houseboat Diaries",
    location: "Kochi · Alleppey · Marari",
    category: "Beaches",
    image: "/images/trip-kerala.webp",
    imageAlt: "A traditional houseboat gliding through palm-lined Kerala backwaters",
    days: 4,
    nights: 3,
    price: 18999,
    rating: 4.8,
    reviews: 22,
    bestTime: "Sep – Mar",
    months: [
      "September",
      "October",
      "November",
      "December",
      "January",
      "February",
      "March",
    ],
    nextDeparture: "18 September 2027",
    seatsLeft: 7,
    totalSeats: 12,
    badge: "Easy escape",
    badgeTone: "mango",
    summary:
      "A private houseboat, toddy-shop lunches and beach afternoons with nothing on the agenda.",
    highlights: [
      "Overnight houseboat through the Alleppey backwaters",
      "Fort Kochi art walk and sunset at the Chinese fishing nets",
      "Home-cooked Sadya lunch with a local family",
      "Slow beach morning at Marari",
    ],
    includes: [
      "3 nights across a houseboat, homestay and beach stay",
      "All transfers within Kerala",
      "Daily breakfast and three meals",
      "Local host for the full trip",
    ],
  },
  {
    id: "vietnam",
    title: "Vietnam, North to Bay",
    location: "Hanoi · Ninh Binh · Ha Long Bay",
    category: "Culture",
    image: "/images/trip-vietnam.webp",
    imageAlt: "Limestone islands rising from turquoise water in Ha Long Bay",
    days: 6,
    nights: 5,
    price: 39999,
    rating: 4.8,
    reviews: 19,
    bestTime: "Oct – Mar",
    months: [
      "October",
      "November",
      "December",
      "January",
      "February",
      "March",
    ],
    nextDeparture: "14 November 2027",
    seatsLeft: 6,
    totalSeats: 12,
    badge: "New route",
    badgeTone: "sage",
    summary:
      "Old-quarter lanes, karst mountains and a night on the bay that feels like a secret.",
    highlights: [
      "Street-food crawl through Hanoi's Old Quarter",
      "Cycle day between the karst peaks of Ninh Binh",
      "Overnight cruise among the islands of Ha Long Bay",
      "Cooking class with a Hanoi home cook",
    ],
    includes: [
      "5 nights in boutique hotels and a bay cruise",
      "All transfers and listed entrance fees",
      "Daily breakfast and four group meals",
      "English-speaking local guide",
    ],
  },
  {
    id: "rajasthan",
    title: "Rajasthan, Palace to Pushkar",
    location: "Jaipur · Jodhpur · Pushkar",
    category: "Culture",
    image: "/images/trip-rajasthan.webp",
    imageAlt: "The pink facade of Hawa Mahal in Jaipur with a horse and rickshaw passing below",
    days: 5,
    nights: 4,
    price: 22500,
    rating: 4.7,
    reviews: 17,
    bestTime: "Oct – Feb",
    months: ["October", "November", "December", "January", "February"],
    nextDeparture: "6 November 2027",
    seatsLeft: 8,
    totalSeats: 12,
    badge: "Festival season",
    badgeTone: "mango",
    summary:
      "Blue lanes, pink facades, a desert sunset and one very good plate of dal baati.",
    highlights: [
      "Guided morning walk through Jaipur's old city",
      "Sunset over Mehrangarh Fort in Jodhpur",
      "Desert camp evening with folk music and dinner",
      "Pushkar lake walk and lazy café afternoon",
    ],
    includes: [
      "4 nights in heritage havelis",
      "Air-conditioned tempo traveller throughout",
      "Daily breakfast and two dinners",
      "Local historian for city walks",
    ],
  },
];

export type Guide = {
  id: string;
  title: string;
  category: string;
  readTime: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export const GUIDES: Guide[] = [
  {
    id: "packing",
    title: "The 7kg carry-on, sorted",
    category: "Packing",
    readTime: "4 min read",
    image: "/images/guide-packing.webp",
    imageAlt: "A flat lay of a backpack, camera, notebook and passport on a world map",
    excerpt:
      "The packing list that finally stopped me overpacking — and the tiny rule that makes it stick.",
    intro:
      "I used to pack for the person I might become on holiday. Now I pack for the person who actually shows up: a little lazy, very curious and always cold on the night bus.",
    sections: [
      {
        heading: "Start with the bag, not the list",
        paragraphs: [
          "Pick a cabin-size bag you can carry up three flights of stairs without questioning your choices. If it needs wheels and a prayer, it is too big for a trip built around trains, boats and last-minute plan changes.",
          "Lay everything you think you need on the bed. Then remove a third of it. You will not miss the third pair of trousers, and your shoulders will write you a thank-you note.",
        ],
      },
      {
        heading: "The 3-2-1 rule",
        paragraphs: [
          "Three tops, two bottoms, one warm layer. Choose one colour family so everything pairs without thinking at 6am. Merino or quick-dry fabrics are worth it if you can swing it.",
          "Socks and underwear for four days, sink-washed once. Roll clothes instead of folding, use packing cubes to separate clean from questionable, and keep one tote at the top for the day's essentials.",
        ],
      },
      {
        heading: "Leave one corner empty",
        paragraphs: [
          "The best souvenir is usually something you did not plan for: a hand-printed scarf, a bag of local coffee, a book from a tiny shop. An empty corner also means you never have to sit on your bag to close it.",
          "My non-negotiables in that corner: a reusable bottle, a universal adapter, a tiny first-aid pouch and a notebook that does not need charging.",
        ],
      },
    ],
  },
  {
    id: "first-group-trip",
    title: "Your first group trip, minus the awkwardness",
    category: "Group travel",
    readTime: "5 min read",
    image: "/images/guide-first-trip.webp",
    imageAlt: "A group of friends sitting arm in arm watching hot-air balloons at sunset",
    excerpt:
      "You don't need to be an extrovert to love travelling with strangers. You just need a few good opening moves.",
    intro:
      "The fear is always the same: what if nobody talks to me? Here is the secret — half the group is quietly wondering the same thing. The other half is just better at hiding it.",
    sections: [
      {
        heading: "Nobody clicks on day one (and that's fine)",
        paragraphs: [
          "Real friendships on a trip rarely start with a montage. They start with shared small things: a delayed taxi, a confusing menu, a terrible group selfie. Give it 48 hours before you decide how you feel about everyone.",
          "You do not have to be the loudest person in the van. Being curious is enough. Ask where someone is from, what they do when they are not travelling, and what made them pick this trip.",
        ],
      },
      {
        heading: "The 20-minute rule",
        paragraphs: [
          "When you arrive somewhere new, spend the first 20 minutes doing something useful with someone else: finding the best tea stall, figuring out the shower, walking to the viewpoint. Shared tasks are the fastest icebreaker there is.",
          "Say yes to the first three invitations, even the small ones. Chai run? Yes. Early-morning walk? Yes. Card game in the lobby? Absolutely yes.",
        ],
      },
      {
        heading: "Ask the second question",
        paragraphs: [
          "When someone answers a question, ask one follow-up. It sounds too simple to work, but it turns small talk into an actual conversation. People remember how a chat felt, not the clever thing you said.",
          "And when you need quiet time, take it without guilt. A group trip works best when everyone gets a little space to be a person instead of a passenger.",
        ],
      },
    ],
  },
  {
    id: "choosing-a-trip",
    title: "How we choose a trip worth your leave days",
    category: "Planning",
    readTime: "6 min read",
    image: "/images/guide-choose.webp",
    imageAlt: "A hiker with a yellow backpack looking across a green mountain valley",
    excerpt:
      "A leave-day audit, a weather reality check and the one afternoon we always leave blank.",
    intro:
      "A trip does not have to be long to feel big. It has to be honest about how you actually want to spend your time off — not how you think you should.",
    sections: [
      {
        heading: "Follow the season, not the feed",
        paragraphs: [
          "A place can look magical in a photograph and be miserable in the wrong month. Before falling for a destination, check the weather, local holidays and what the landscape actually does when you are there.",
          "Monsoon Meghalaya is dramatic and alive; Spiti is best when the passes open; Kerala is gentler from September to March. Picking the right window does more for your trip than any five-star upgrade.",
        ],
      },
      {
        heading: "Count door-to-door days",
        paragraphs: [
          "A five-day trip with two travel days is really a three-day trip. That can still be lovely, but plan for it honestly. We count every train, flight and long drive before deciding how many nights a place deserves.",
          "As a rule, stay at least two nights wherever you are going to unpack your bag. One-night stopovers are tiring and blur together; two nights give you a full day and a slow morning.",
        ],
      },
      {
        heading: "Leave one afternoon gloriously blank",
        paragraphs: [
          "The best travel stories often happen in a gap: a market you stumble into, a café where you lose track of time, a local who tells you about a beach the guidebooks missed.",
          "We build one unplanned afternoon into every itinerary. No tickets, no bookings, no alarm. You will thank us later — usually while eating something you cannot pronounce.",
        ],
      },
    ],
  },
  {
    id: "spiti-valley-june",
    title: "Spiti Valley in June: what the photos don't tell you",
    category: "Destination",
    readTime: "6 min read",
    image: "/images/trip-spiti.webp",
    imageAlt: "A whitewashed Himalayan monastery below snow-dusted peaks in Spiti",
    excerpt:
      "Moonland roads, cold mornings and the one village you should not rush through.",
    intro:
      "Spiti does not ease you in. The road climbs, the phone signal disappears and suddenly the only thing on your to-do list is finding a chai stall with a view.",
    sections: [
      {
        heading: "Give yourself a slow first day",
        paragraphs: [
          "The drive from Chandigarh is long and beautiful, but your body needs a soft landing. Keep the first afternoon light: a short walk, an early dinner and a proper night's sleep before the high passes begin.",
          "Pack a warm layer even in June. Mornings at Key and Chandratal can feel like early spring, while the afternoon sun makes you forget you ever owned a jacket.",
        ],
      },
      {
        heading: "The villages are the point",
        paragraphs: [
          "Do not treat Spiti as a checklist of viewpoints. A morning in a tiny village, watching the day start around the monastery, will stay with you longer than any summit photo.",
          "Eat where the family eats, buy the local apricots and leave a little room in your bag for something handmade. The best souvenirs here are not souvenirs at all — they are stories.",
        ],
      },
      {
        heading: "Leave room for the road",
        paragraphs: [
          "Road timings in the mountains are suggestions, not promises. A landslide or a herd of sheep can add an hour, and some of the best stops are not on any schedule.",
          "Keep one afternoon unplanned and let your trip host point you toward the quiet viewpoint, the tiny café or the lake that is not on the internet yet.",
        ],
      },
    ],
  },
  {
    id: "meghalaya-monsoon",
    title: "Meghalaya in monsoon: rain, waterfalls and a plan that bends",
    category: "Destination",
    readTime: "5 min read",
    image: "/images/trip-meghalaya.webp",
    imageAlt: "A tall waterfall dropping into a lush green gorge in Meghalaya",
    excerpt:
      "The clouds are part of the scenery. Here is how to enjoy the wettest, greenest version of Meghalaya.",
    intro:
      "In Meghalaya, the forecast says rain and the locals say 'of course'. Once you stop fighting it, the monsoon turns out to be the best time to see the state at full volume.",
    sections: [
      {
        heading: "Dress for the weather, not the photo",
        paragraphs: [
          "A light rain shell, quick-dry trousers and sandals with grip will do more for your mood than any umbrella. Keep your phone and camera in a dry bag and accept that your shoes will be wet by lunch.",
          "Pack one warm layer for Shillong evenings and a spare pair of socks for the drive home. Small comforts matter when the clouds are sitting on the road.",
        ],
      },
      {
        heading: "Chase the water, not the schedule",
        paragraphs: [
          "Waterfalls in the monsoon are loud, full and completely different from their winter selves. Some viewpoints close after heavy rain, so let your local guide make the call each morning.",
          "The living root bridges are at their most magical when the forest is dripping. Go early, take your time on the steps and stop for tea at the village on the other side.",
        ],
      },
      {
        heading: "Build in a dry-day backup",
        paragraphs: [
          "A museum, a market morning or a long lunch are not wasted time — they are your backup plan when the sky truly opens. Shillong's cafés and Khasi kitchens are worth a slow afternoon anyway.",
          "The best monsoon days are the ones with no fixed plan: a short walk, a steaming bowl of something local and a view that changes every ten minutes.",
        ],
      },
    ],
  },
  {
    id: "bali-without-checklist",
    title: "Bali without the checklist: slow mornings and good warungs",
    category: "Destination",
    readTime: "5 min read",
    image: "/images/trip-bali.webp",
    imageAlt: "A Balinese sea temple silhouetted against a fiery sunset",
    excerpt:
      "A four-day rhythm of rice fields, warung lunches and cliffside sunsets — with space to do nothing.",
    intro:
      "Bali is easy to over-plan. The trick is to pick a few anchors and leave the rest of the day open for whatever the island puts in front of you.",
    sections: [
      {
        heading: "Forests in the morning, sea in the evening",
        paragraphs: [
          "Start in Ubud while the rice fields are still empty and the air is cool. By mid-morning the tour buses arrive, so that is your cue for a long breakfast and a wander through the back lanes.",
          "Save the south for sunset. Uluwatu's cliffside temple is busy, but the walk down the path and the first wash of orange light make it worth it.",
        ],
      },
      {
        heading: "Eat where the scooters are parked",
        paragraphs: [
          "The best meals are rarely in places with a host standing outside. Look for a busy warung with a short menu, order what the table next to you is having and ask for the sambal on the side.",
          "Try one local dish every day and one thing you cannot pronounce. Balinese cooking is gentle, bright and built for sharing.",
        ],
      },
      {
        heading: "Take the island day, skip the rush",
        paragraphs: [
          "Nusa Penida is stunning, but it is also a long day with an early start. Choose one island and one viewpoint rather than racing around the coast, and let the boat ride be part of the adventure.",
          "If you only have four days, build in one afternoon with nothing scheduled: a pool, a book and the sound of the sea.",
        ],
      },
    ],
  },
];

export const GALLERY_CATEGORIES = [
  "All",
  "Mountains",
  "Waters",
  "Culture",
  "Wild",
] as const;

export type GalleryCategory = Exclude<(typeof GALLERY_CATEGORIES)[number], "All">;
export type GalleryFilterCategory = (typeof GALLERY_CATEGORIES)[number];

export type GalleryItem = {
  id: string;
  title: string;
  location: string;
  caption: string;
  category: GalleryCategory;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
};

export const GALLERY: GalleryItem[] = [
  {
    id: "cinque-terre",
    title: "Cinque Terre, Italy",
    location: "Liguria, Italy",
    caption: "Pastel houses, salt air and a train that hugs the cliffs.",
    category: "Culture",
    image: "/images/gallery-cinque-terre.webp",
    imageAlt: "Colourful cliffside houses overlooking the sea in Cinque Terre, Italy",
    width: 900,
    height: 1355,
  },
  {
    id: "beach",
    title: "Turquoise coast",
    location: "Somewhere warm",
    caption: "Aerial views and the unreasonable colour of shallow water.",
    category: "Waters",
    image: "/images/gallery-beach.webp",
    imageAlt: "Aerial view of a white sandbar meeting bright turquoise water",
    width: 900,
    height: 506,
  },
  {
    id: "santorini",
    title: "Oia, Santorini",
    location: "Cyclades, Greece",
    caption: "White walls, blue domes and nowhere else to be.",
    category: "Waters",
    image: "/images/gallery-santorini.webp",
    imageAlt: "Whitewashed alley in Santorini framing a deep blue Aegean view",
    width: 900,
    height: 1350,
  },
  {
    id: "stars",
    title: "Somewhere above Spiti",
    location: "Himachal Pradesh, India",
    caption: "The kind of night that makes your phone feel useless.",
    category: "Mountains",
    image: "/images/gallery-stars.webp",
    imageAlt: "The Milky Way arching over dark snow-dusted Himalayan peaks",
    width: 1200,
    height: 801,
  },
  {
    id: "palms",
    title: "Slow afternoon",
    location: "Somewhere with palm trees",
    caption: "One palm, two loungers and zero notifications.",
    category: "Waters",
    image: "/images/gallery-palms.webp",
    imageAlt: "A leaning palm tree and beach loungers on white sand beside calm blue sea",
    width: 900,
    height: 600,
  },
  {
    id: "temple",
    title: "A riot of colour",
    location: "Tamil Nadu, India",
    caption: "Gods, gopurams and a sky that turns to sherbet at dusk.",
    category: "Culture",
    image: "/images/gallery-temple.webp",
    imageAlt: "An ornate, brightly painted South Indian temple tower glowing at sunset",
    width: 900,
    height: 600,
  },
  {
    id: "camp",
    title: "Wild camping",
    location: "Uttarakhand, India",
    caption: "Home for the night: a tent, a view and the good kind of quiet.",
    category: "Wild",
    image: "/images/gallery-camp.webp",
    imageAlt: "The view of pine forest and mountains from inside a warm orange tent",
    width: 900,
    height: 600,
  },
  {
    id: "balloons",
    title: "Cappadocia, Türkiye",
    location: "Göreme, Türkiye",
    caption: "A hundred balloons at sunrise, and not one of them on time.",
    category: "Wild",
    image: "/images/gallery-balloons.webp",
    imageAlt: "A photographer watching hot-air balloons drift over rocky valleys at sunrise",
    width: 1000,
    height: 667,
  },
  {
    id: "sunbeam",
    title: "Golden hour",
    location: "Western Ghats, India",
    caption: "The five minutes when everything looks like a painting.",
    category: "Mountains",
    image: "/images/gallery-sunbeam.webp",
    imageAlt: "Sunbeams breaking through clouds over forested mountain peaks",
    width: 1200,
    height: 797,
  },
  {
    id: "desert",
    title: "Monument Valley",
    location: "Utah, USA",
    caption: "Red dust, giant shadows and a road that keeps its promises.",
    category: "Wild",
    image: "/images/gallery-desert.webp",
    imageAlt: "Red sandstone buttes rising above a dusty desert plain",
    width: 1000,
    height: 662,
  },
  {
    id: "diver",
    title: "Under the surface",
    location: "Somewhere in the blue",
    caption: "A whole other world, two metres below the noise.",
    category: "Waters",
    image: "/images/gallery-diver.webp",
    imageAlt: "A scuba diver exploring a huge school of yellow fish under deep blue water",
    width: 900,
    height: 600,
  },
  {
    id: "bali-temple",
    title: "Pura Ulun Danu",
    location: "Bali, Indonesia",
    caption: "Still water, incense in the air and mountains behind the mist.",
    category: "Culture",
    image: "/images/gallery-bali-temple.webp",
    imageAlt: "A multi-tiered Balinese water temple on a lake surrounded by mountains",
    width: 900,
    height: 600,
  },
];

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  city: string;
  trip: string;
  avatar: string;
  rating: number;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "ananya",
    quote:
      "I booked Spiti because I needed to switch off. I came back with eleven new group chats and a camera roll full of people I now call friends. The pace was gentle, the views were ridiculous, and nobody made me feel like the odd one out for travelling solo.",
    name: "Ananya Sharma",
    city: "Pune",
    trip: "Spiti Valley Road Trip",
    avatar: "/images/avatar-ananya.webp",
    rating: 5,
  },
  {
    id: "rohan",
    quote:
      "Every day had one thing I didn't expect — a living root bridge, a waterfall we could walk behind, a lunch that turned into a three-hour conversation. It never felt like a checklist.",
    name: "Rohan Mehta",
    city: "Mumbai",
    trip: "Meghalaya Cloud Trail",
    avatar: "/images/avatar-rohan.webp",
    rating: 5,
  },
  {
    id: "meera",
    quote:
      "I'm a planner by profession, so handing the details to someone else was hard. But the brief was spot on: slow mornings, great food, zero wasted transfers. I actually relaxed.",
    name: "Meera Nair",
    city: "Bengaluru",
    trip: "Kerala Houseboat Diaries",
    avatar: "/images/avatar-meera.webp",
    rating: 5,
  },
  {
    id: "arjun",
    quote:
      "The rides were epic, sure. What stayed with me was the group. Ten strangers became a WhatsApp family before we'd even crossed the first pass. Already eyeing the next one.",
    name: "Arjun Deshpande",
    city: "Hyderabad",
    trip: "Ladakh, Full Throttle",
    avatar: "/images/avatar-arjun.webp",
    rating: 5,
  },
];

export const TRUST_STATS = [
  { value: "1,200+", label: "travellers packed & off" },
  { value: "4.9/5", label: "average trip rating" },
  { value: "18", label: "destinations and counting" },
];

export type Faq = {
  question: string;
  answer: string;
};

export const FAQS: Faq[] = [
  {
    question: "Do I need to know anyone to join a group trip?",
    answer:
      "Not at all. Most people arrive solo or in pairs, and our groups are capped at 10–12 travellers. Your trip host breaks the ice in the first hour, and by dinner on day one you'll have someone to save you a seat.",
  },
  {
    question: "How does one-to-one planning work?",
    answer:
      "You share a short brief about your dates, pace and budget. We set up a relaxed call or chat, then put together a day-by-day plan with stays, transfers and backups. You can tweak it until it feels like yours before anything is booked.",
  },
  {
    question: "Can you plan something private for just our people?",
    answer:
      "Yes. Birthdays, honeymoons, reunions, offsites or just a group of friends who want the trip to feel like theirs. Tell us the headcount and the occasion, and we'll shape a private escape around it.",
  },
  {
    question: "What does the trip price usually include?",
    answer:
      "Every trip brief lists exactly what is in and what is not. Typically included are stays, listed transfers, experiences and a trip host; flights, personal expenses and anything not mentioned stay outside the price. No mystery fees.",
  },
  {
    question: "I'm not sure where I want to go. Is that okay?",
    answer:
      "Absolutely. Pick “Not sure yet” in the trip brief and tell us what kind of holiday you're craving — mountains, sea, culture, or simply “less screen time”. We'll come back with a shortlist that fits your budget and dates.",
  },
  {
    question: "How do I reserve a seat?",
    answer:
      "Start with a trip brief or message us about the departure you like. We'll confirm availability, share the detailed inclusions and terms, and send a secure payment link once you're happy. Your seat is held only after that confirmation.",
  },
];
