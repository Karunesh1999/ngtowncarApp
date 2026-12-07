import type { LucideIcon } from "lucide-react";
import { Baby, Bus, Car, CarFront, PartyPopper, Plane } from "lucide-react";

/* -------- Company info (from ngtowncar.com) -------- */
export const COMPANY = {
  name: "NG Town Car",
  fullName: "Seattle Town Car Service",
  tagline: "On Time, Every Time. We Guarantee It.",
  phone: "(206) 719-0015",
  phoneHref: "tel:+12067190015",
  email: "ghazal@ngtowncar.com",
  address: "Lynnwood, WA 98036",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=2317+191st+Pl+SW+Lynnwood+WA+98036",
  bookingSite: "https://book.mylimobiz.com/v4/ngtowncar",
  website: "https://ngtowncar.com",
  social: [
    { label: "Facebook", href: "https://www.facebook.com/ngtowncarservice/" },
    { label: "Yelp", href: "https://www.yelp.com/biz/ng-towncar-lynnwood-2" },
    { label: "Twitter", href: "https://twitter.com/NgTowncar" },
  ],
};

/* -------- Fleet (illustrative vehicle classes; prices follow the site's rate rules) -------- */
export type BodyType = "sedan" | "suv" | "van";
export type Vehicle = {
  id: string;
  name: string;
  category: "Sedan" | "SUV" | "Van";
  body: BodyType;
  color: string;
  colorName: string;
  passengers: number;
  luggage: number;
  blurb: string;
  features: string[];
  tags: string[];
  rating: number;
  rides: number;
  image?: string;
};

export const SEATAC_BASE = 45;

export const VEHICLES: Vehicle[] = [
  {
    id: "executive-sedan",
    name: "Executive Sedan",
    category: "Sedan",
    body: "sedan",
    color: "#1c1c21",
    colorName: "Black",
    passengers: 3,
    luggage: 3,
    blurb: "Our classic black town car for airport runs and business travel. Quiet, polished, always on time.",
    features: ["Professional chauffeur", "Flight tracking", "Complimentary water", "Child seat on request"],
    tags: ["Airport", "Business"],
    rating: 4.9,
    rides: 1840,
    image: "/images/vehicles/executive-sedan.jpg",
  },
  {
    id: "business-sedan",
    name: "Business Sedan",
    category: "Sedan",
    body: "sedan",
    color: "#b8bec7",
    colorName: "Silver",
    passengers: 3,
    luggage: 3,
    blurb: "A comfortable private sedan for solo travelers and couples heading to or from the airport.",
    features: ["Professional chauffeur", "Flight tracking", "Complimentary water", "Phone chargers"],
    tags: ["Airport", "Family"],
    rating: 4.8,
    rides: 1215,
    image: "/images/vehicles/business-sedan.jpg",
  },
  {
    id: "luxury-suv",
    name: "Luxury SUV",
    category: "SUV",
    body: "suv",
    color: "#222228",
    colorName: "Black",
    passengers: 7,
    luggage: 6,
    blurb: "Space for the whole family and their luggage. Seats up to 5 or up to 7 passengers.",
    features: ["Seats up to 7", "Extra luggage space", "Flight tracking", "Child seat on request"],
    tags: ["Airport", "Family"],
    rating: 4.9,
    rides: 1530,
    image: "/images/vehicles/luxury-suv.jpg",
  },
  {
    id: "premium-suv",
    name: "Premium SUV",
    category: "SUV",
    body: "suv",
    color: "#e9eaee",
    colorName: "Pearl White",
    passengers: 7,
    luggage: 6,
    blurb: "A pearl-white SUV for executives, clients and anyone who wants to arrive in style.",
    features: ["Seats up to 7", "Leather interior", "Complimentary water", "Phone chargers"],
    tags: ["Airport", "Business"],
    image: "/images/vehicles/premium-suv.jpg",
    rating: 4.8,
    rides: 960,
  },
  {
    id: "prom-suv",
    name: "Prom & Event SUV",
    category: "SUV",
    body: "suv",
    color: "#FED95B",
    colorName: "Gold",
    passengers: 7,
    luggage: 4,
    blurb: "Make the night memorable. Safe, on-time rides for proms, weddings, parties and nights out.",
    features: ["Seats up to 7", "Hourly bookings", "Parent-friendly updates", "Chauffeur in uniform"],
    tags: ["Events"],
    image: "/images/vehicles/prom-suv.jpg",
    rating: 4.9,
    rides: 540,
  },
  {
    id: "executive-van",
    name: "Group Van",
    category: "Van",
    body: "van",
    color: "#f1f1f4",
    colorName: "White",
    passengers: 11,
    luggage: 11,
    blurb: "One ride for the whole group. Seats up to 11 passengers across the Seattle area.",
    features: ["Seats up to 11", "Large luggage area", "Corporate groups", "Tours & events"],
    tags: ["Airport", "Events", "Family"],
    image: "/images/vehicles/group-van.jpg",
    rating: 4.8,
    rides: 720,
  },
];

export const CATEGORIES = ["All", "Sedan", "SUV", "Van", "Events"] as const;

export const vehicleById = (id?: string | null) => VEHICLES.find((v) => v.id === id);

/* -------- Services -------- */
export type Service = {
  id: string;
  title: string;
  short: string;
  description: string;
  icon: LucideIcon;
  vehicleIds: string[];
  points: string[];
  image?: string;
};

export const SERVICES: Service[] = [
  {
    id: "airport",
    title: "Seattle Airport Car Service",
    short: "Timely SeaTac pickups and drop-offs",
    description:
      "Stress-free transfers to and from Seattle-Tacoma International. Your chauffeur tracks your flight and is ready when you land.",
    icon: Plane,
    vehicleIds: ["executive-sedan", "business-sedan", "luxury-suv"],
    image: "/images/services/airport.jpg",
    points: ["Flat zip-code based rates", "Flight tracking", "Early morning and late night rides", "Professional, licensed chauffeurs"],
  },
  {
    id: "suv-service",
    title: "Airport SUV Car Service",
    short: "Room for family, friends and luggage",
    description: "Travel with more space. Our SUVs seat up to 5 or up to 7 passengers with plenty of room for bags.",
    icon: CarFront,
    vehicleIds: ["luxury-suv", "premium-suv"],
    image: "/images/services/suv-service.jpg",
    points: ["Up to 5 passengers (+$20)", "Up to 7 passengers (+$35)", "Extra luggage capacity", "Child seats on request"],
  },
  {
    id: "suv-rental",
    title: "SUV Car Rental",
    short: "A chauffeured SUV for the day",
    description: "Book an SUV with a driver for city tours, business days or multi-stop trips around the Seattle area.",
    icon: Car,
    vehicleIds: ["luxury-suv", "premium-suv"],
    image: "/images/services/suv-rental.jpg",
    points: ["Chauffeur included", "Multi-stop itineraries", "Hourly or full-day", "Comfort for up to 7"],
  },
  {
    id: "events",
    title: "Prom & Event Transportation",
    short: "Proms, weddings and nights out",
    description: "Arrive safely and in style. We handle the driving so everyone can enjoy the celebration.",
    icon: PartyPopper,
    vehicleIds: ["prom-suv", "executive-van"],
    image: "/images/services/events.jpg",
    points: ["Safe, on-time pickups", "Group-friendly vehicles", "Wedding and party shuttles", "Courteous uniformed chauffeurs"],
  },
  {
    id: "van",
    title: "Group Van Transportation",
    short: "Up to 11 passengers in one vehicle",
    description: "The easy way to move a team, a tour group or a big family together across the Seattle area.",
    icon: Bus,
    vehicleIds: ["executive-van"],
    image: "/images/services/van.jpg",
    points: ["Up to 11 passengers (+$90)", "Corporate and tour groups", "Large luggage space", "One driver, one itinerary"],
  },
  {
    id: "family",
    title: "Family Transportation",
    short: "Relaxed rides for every age",
    description: "Traveling with kids or grandparents? Our drivers are patient, careful and happy to help with bags.",
    icon: Baby,
    vehicleIds: ["business-sedan", "luxury-suv", "executive-van"],
    image: "/images/services/family.jpg",
    points: ["Child seats on request", "Help with luggage", "Patient, experienced drivers", "Door-to-door service"],
  },
];

export const WHY_US = [
  { title: "Comfort and simplicity", text: "Skip the rush hour stress and enjoy a calm, comfortable ride." },
  { title: "Expert chauffeurs", text: "Experienced drivers who know the best routes around Seattle." },
  { title: "Dependable airport transfers", text: "Timely, hassle-free pickups whether you arrive or depart." },
  { title: "Local knowledge", text: "Traffic patterns, shortcuts and great restaurant tips." },
];

export const TESTIMONIALS = [
  {
    name: "Eric",
    text: "Thank you for the professional service provided to our family. The drivers were great and the cars were awesome!",
    rating: 5,
  },
  {
    name: "Billal A.",
    text: "They're always detailed and ready to go. I've met all the drivers and every one of them is great and highly professional.",
    rating: 5,
  },
  {
    name: "Moss M.",
    text: "Excellent drivers and first-class service. No problem changing pickup times. One of the best limousine companies I've used.",
    rating: 5,
  },
];

export const FAQ = [
  {
    q: "What are the benefits of using a Seattle Town Car Service?",
    a: "Luxury, reliability and professionalism. Enjoy stress-free airport transfers, corporate travel and special event transportation with punctual chauffeurs and comfortable vehicles.",
  },
  {
    q: "How do I book a ride for an airport transfer?",
    a: "Reserve in the app or call us at " + COMPANY.phone + " to schedule a pickup or drop-off at SeaTac.",
  },
  {
    q: "Are your chauffeurs professionally trained?",
    a: "Yes. Our chauffeurs are experienced, licensed and dedicated to a safe, courteous and comfortable ride.",
  },
];

/* -------- Rates: from & to SeaTac (selection of cities from ngtowncar.com/rates) -------- */
export type Area = { city: string; price: number; special?: { suv: number; van: number } };
export const RATE_RULES = [
  "Rates shown are for up to 3 passengers in a sedan",
  "SUV up to 5 passengers: +$20",
  "SUV up to 7 passengers: +$35",
  "Van up to 11 passengers: +$90",
  "Late-night pickups 11pm to 5am: +$20",
  "20% gratuity is not included",
  "No meet and greet included",
];

const raw: [string, number][] = [
  ["SeaTac", 45], ["Seattle - Downtown", 60], ["Seattle - Queen Anne", 75], ["Seattle - Capitol Hill", 70],
  ["Seattle - University District", 85], ["Seattle - Ballard", 80], ["Seattle - Northgate", 90], ["Seattle - West Seattle", 65],
  ["Renton", 60], ["Kent", 60], ["Auburn", 60], ["Federal Way", 65], ["Bellevue", 70], ["Mercer Island", 70],
  ["Medina", 75], ["Pacific", 75], ["Maple Valley", 80], ["Shoreline", 80], ["Black Diamond", 85], ["Sumner", 85],
  ["Tacoma", 90], ["Kirkland", 95], ["Issaquah", 95], ["Kenmore", 95], ["Sammamish", 95], ["Edmonds", 100],
  ["Lynnwood", 100], ["Mountlake Terrace", 100], ["Redmond", 100], ["Puyallup", 100], ["Lakewood", 100],
  ["Bothell", 110], ["Woodinville", 110], ["Enumclaw", 115], ["Snoqualmie", 115], ["Mill Creek", 115],
  ["Carnation", 120], ["Bonney Lake", 120], ["Duvall", 125], ["Everett", 125], ["Mukilteo", 125], ["North Bend", 130],
  ["Gig Harbor", 130], ["Monroe", 150], ["Snohomish", 150], ["Port Orchard", 160], ["Lake Stevens", 165],
  ["Marysville", 170], ["Olympia", 175], ["Lacey", 170], ["Bremerton", 190], ["Arlington", 190],
  ["Snoqualmie Pass", 190], ["Silverdale", 230], ["Poulsbo", 230], ["Bainbridge Island", 240], ["Mount Vernon", 270],
  ["Bellingham", 330], ["Port Townsend", 330], ["Cle Elum", 340], ["Port Angeles", 415], ["Leavenworth", 480],
  ["Yakima", 500], ["Wenatchee", 530], ["Vancouver, WA", 550], ["Spokane", 750],
];

export const AREAS: Area[] = [
  { city: "Vancouver, BC", price: 550, special: { suv: 660, van: 950 } },
  ...raw.map(([city, price]) => ({ city, price })),
];

/* -------- Notifications & seed trips -------- */
export const NOTIFICATIONS = [
  { id: "n1", icon: "ride", title: "Your chauffeur is assigned", text: "Details arrive 1 hour before pickup.", time: "2h ago" },
  { id: "n2", icon: "tag", title: "Winter airport special", text: "Book a round trip and ask dispatch about discounts.", time: "Yesterday" },
  { id: "n3", icon: "star", title: "How was your last ride?", text: "Rate your Seattle trip and help us improve.", time: "3 days ago" },
  { id: "n4", icon: "info", title: "Holiday travel tip", text: "Book early for late-night pickups between 11pm and 5am.", time: "1 week ago" },
] as const;

