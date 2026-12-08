import { VehicleCategory, ServiceItem, RateEntry, Testimonial, FAQItem } from '../types';

export const COMPANY_INFO = {
  name: 'NG Town Car',
  tagline: 'Seattle Luxury Chauffeur & Private Transportation',
  experience: 'Over 20 Years of Excellence',
  phone: '(206) 719-0015',
  phoneHref: 'tel:+12067190015',
  email: 'ghazal@ngtowncar.com',
  emailHref: 'mailto:ghazal@ngtowncar.com',
  location: 'Lynnwood, WA 98036',
  serviceArea: 'Greater Seattle, Sea-Tac Airport, Bellevue, Everett, Tacoma & Vancouver BC',
  websiteUrl: 'https://ngtowncar.com/',
  bookingHandoffUrl: 'https://ngtowncar.com/',
  logo: '/images/logo.png',
};

export const RIDE_CATEGORIES = [
  'Airport Arrival',
  'Airport Departure',
  'Hourly Booking',
  'Point-to-Point',
  'Event Transportation',
] as const;

export const SUGGESTED_LOCATIONS = [
  { label: 'Seattle-Tacoma International Airport (SEA)', type: 'Airport' },
  { label: 'Downtown Seattle, WA', type: 'City' },
  { label: 'Bellevue, WA', type: 'City' },
  { label: 'Lynnwood, WA 98036', type: 'City' },
  { label: 'Redmond, WA', type: 'City' },
  { label: 'Everett, WA', type: 'City' },
  { label: 'Tacoma, WA', type: 'City' },
  { label: 'Pier 66 / Pier 91 Cruise Terminal, Seattle', type: 'Terminal' },
  { label: 'Vancouver, BC, Canada', type: 'Cross-Border' },
];

export const VEHICLES: VehicleCategory[] = [
  {
    id: 'executive-town-car',
    name: 'Executive / Town Car',
    category: 'Sedan',
    image: '/images/vehicles/executive-sedan.jpg',
    passengers: 'Up to 3 Passengers',
    luggage: 'Up to 3 Standard Bags',
    description:
      'Classic black executive sedan offering quiet, refined door-to-door comfort for airport transfers and corporate travel.',
    fareNote: 'Standard published SeaTac rates apply (up to 3 passengers)',
    amenities: ['Leather Interior', 'Climate Control', 'Bottled Water', 'Flight Tracking'],
  },
  {
    id: 'business-sedan',
    name: 'Business Class Sedan',
    category: 'Sedan',
    image: '/images/vehicles/business-sedan.jpg',
    passengers: 'Up to 3 Passengers',
    luggage: 'Up to 3 Standard Bags',
    description:
      'Sleek late-model black sedan ideal for solo executives, couples, and punctual city-to-airport commutes.',
    fareNote: 'Standard published SeaTac rates apply (up to 3 passengers)',
    amenities: ['Executive Seating', 'Phone Chargers', 'Quiet Cabin', 'Professional Chauffeur'],
  },
  {
    id: 'luxury-suv',
    name: 'Luxury SUV',
    category: 'SUV',
    image: '/images/vehicles/luxury-suv.jpg',
    passengers: 'Up to 6 Passengers',
    luggage: 'Up to 6 Standard Bags',
    description:
      'Spacious full-size luxury SUV designed for families, executives, and travelers with extra luggage.',
    fareNote: 'Additional SUV surcharge applies based on passenger count',
    amenities: ['Spacious 3-Row Cabin', 'Extra Cargo Room', 'Privacy Glass', 'All-Weather AWD'],
  },
  {
    id: 'premium-suv',
    name: 'Premium Event SUV',
    category: 'SUV',
    image: '/images/vehicles/premium-suv.jpg',
    passengers: 'Up to 6 Passengers',
    luggage: 'Up to 6 Standard Bags',
    description:
      'Elevated luxury SUV tailored for VIP arrivals, weddings, proms, and special occasions.',
    fareNote: 'Request quote or confirm via official booking',
    amenities: ['VIP Presentation', 'Leather Seating', 'Climate Zones', 'Chauffeur Attire'],
  },
  {
    id: 'group-van',
    name: 'Group Passenger Van',
    category: 'Van',
    image: '/images/vehicles/group-van.jpg',
    passengers: 'Up to 14 Passengers',
    luggage: 'Ample Group Luggage Space',
    description:
      'Comfortable high-roof passenger van for corporate teams, family reunions, and airport group transfers.',
    fareNote: 'Van surcharge applies — confirm final rate on booking',
    amenities: ['High-Roof Entry', 'Dedicated Luggage Area', 'Group Seating', 'AC & Heating'],
  },
  {
    id: 'minibus-charter',
    name: 'Minibus & Charter Bus',
    category: 'Group',
    image: '/images/services/van.jpg',
    passengers: 'Large Groups (Custom Capacity)',
    luggage: 'Dedicated Under-Floor / Rear Storage',
    description:
      'Scalable group transportation for conferences, school trips, weddings, and multi-stop events.',
    fareNote: 'Custom quote required',
    amenities: ['Group Coordination', 'Experienced Commercial Driver', 'Flexible Routing'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'airport-car-service',
    slug: 'airport-car-service',
    title: 'Airport Car Service',
    shortTitle: 'Airport',
    image: '/images/services/airport.jpg',
    shortDescription:
      'Dependable Sea-Tac (SEA) airport pickups and drop-offs with flight monitoring and baggage assistance.',
    intro:
      'NG Town Car provides punctual, stress-free private airport transportation to and from Seattle-Tacoma International Airport (Sea-Tac) and regional airfields.',
    benefits: [
      'Real-time flight tracking for arrivals and delays',
      'Prompt curbside or meet-and-greet driver coordination',
      'Full baggage assistance from terminal to vehicle',
      '24/7 availability for early morning and late-night flights',
    ],
    vehicleInfo: 'Available in Executive Town Cars, Luxury SUVs, and Group Vans.',
    relatedSlugs: ['suv-car-service', 'van-transportation'],
    faqs: [
      {
        q: 'How does Sea-Tac airport pickup work?',
        a: 'Your chauffeur monitors your flight status and coordinates with you upon landing for a smooth curbside or terminal pickup.',
      },
      {
        q: 'Is there a late-night pickup fee?',
        a: 'Yes, pickups between 11:00 PM and 5:00 AM carry an additional $20 night surcharge.',
      },
    ],
  },
  {
    id: 'suv-car-service',
    slug: 'suv-car-service',
    title: 'SUV Car Service',
    shortTitle: 'SUV Service',
    image: '/images/services/suv-service.jpg',
    shortDescription:
      'Door-to-door luxury SUV chauffeur service with extra legroom, safety, and luggage capacity.',
    intro:
      'Travel in spacious comfort with our Luxury SUV Car Service, ideal for executives, families, and travelers who value extra room and all-weather reliability.',
    benefits: [
      'Spacious seating for up to 6 passengers',
      'Generous cargo space for ski gear, golf bags, or multiple suitcases',
      'Professional, uniformed chauffeurs with local route expertise',
      'Clean, well-maintained late-model black SUVs',
    ],
    vehicleInfo: 'Full-size Luxury SUVs with climate control and privacy glass.',
    relatedSlugs: ['suv-car-rental', 'airport-car-service'],
    faqs: [
      {
        q: 'Are SUV rates different from Town Car rates?',
        a: 'Yes, published base rates are for up to 3 passengers in a Town Car; additional SUV charges apply based on passenger capacity.',
      },
    ],
  },
  {
    id: 'suv-car-rental',
    slug: 'suv-car-rental',
    title: 'SUV Car Rental',
    shortTitle: 'SUV Rental',
    image: '/images/services/suv-rental.jpg',
    shortDescription:
      'Chauffeured SUV options for family travel, corporate roadshows, and special occasions.',
    intro:
      'Our chauffeured SUV service gives you the flexibility of dedicated private transportation for multi-stop itineraries, corporate meetings, and family outings.',
    benefits: [
      'Flexible hourly or point-to-point scheduling',
      'Ideal for corporate roadshows and out-of-town guests',
      'Safe, reliable door-to-door service across Western Washington',
    ],
    vehicleInfo: 'Luxury and Premium SUVs available with professional chauffeur.',
    relatedSlugs: ['suv-car-service', 'event-transportation'],
    faqs: [
      {
        q: 'Can I book an SUV for multiple stops?',
        a: 'Yes, choose Hourly Booking or Point-to-Point with notes for multi-stop itineraries.',
      },
    ],
  },
  {
    id: 'van-transportation',
    slug: 'van-transportation',
    title: 'Van Transportation',
    shortTitle: 'Group Van',
    image: '/images/services/van.jpg',
    shortDescription:
      'Group vans, minibuses, and charter buses for corporate teams, schools, and airport groups.',
    intro:
      'Keep your entire group together with NG Town Car’s Van, Minibus, and Charter Bus transportation services across Seattle and the Pacific Northwest.',
    benefits: [
      'Comfortable seating for medium and large groups',
      'Ample luggage capacity for airport group transfers',
      'Ideal for corporate offsites, school trips, and family reunions',
      'Coordinated pickup and drop-off schedules',
    ],
    vehicleInfo: 'Group Passenger Vans, Minibuses, and Charter Buses.',
    relatedSlugs: ['event-transportation', 'airport-car-service'],
    faqs: [
      {
        q: 'How do I get a rate for a Van or Minibus?',
        a: 'Van surcharges apply to standard rates, and Minibus/Charter Bus bookings are quoted based on group size and itinerary.',
      },
    ],
  },
  {
    id: 'event-transportation',
    slug: 'event-transportation',
    title: 'Event Transportation',
    shortTitle: 'Events',
    image: '/images/services/events.jpg',
    shortDescription:
      'Tailored chauffeur service for weddings, proms, sporting events, and corporate galas.',
    intro:
      'Make every occasion memorable with punctual, polished event transportation. From weddings and proms to Seahawks/Mariners games and corporate galas, we handle the logistics.',
    benefits: [
      'Customized itineraries for weddings, proms, and VIP nights',
      'Avoid venue traffic and parking hassles',
      'Coordinated multi-vehicle dispatch for large events',
      'Courteous, experienced chauffeurs',
    ],
    vehicleInfo: 'Executive Sedans, Luxury SUVs, and Group Vans.',
    relatedSlugs: ['van-transportation', 'suv-car-service'],
    faqs: [
      {
        q: 'Do you provide transportation for weddings and proms?',
        a: 'Yes, we offer customized event transportation packages for weddings, proms, concerts, and sporting events.',
      },
    ],
  },
];

export const SEATAC_RATES: RateEntry[] = [
  { city: 'Downtown Seattle', zipCodes: '98101, 98104, 98121', townCarRate: '$65 – $75', notes: 'Up to 3 passengers' },
  { city: 'Bellevue', zipCodes: '98004, 98005, 98006', townCarRate: '$75 – $85', notes: 'Up to 3 passengers' },
  { city: 'Redmond', zipCodes: '98052, 98053', townCarRate: '$85 – $95', notes: 'Up to 3 passengers' },
  { city: 'Kirkland', zipCodes: '98033, 98034', townCarRate: '$80 – $90', notes: 'Up to 3 passengers' },
  { city: 'Lynnwood', zipCodes: '98036, 98037, 98087', townCarRate: '$95 – $110', notes: 'Home base area' },
  { city: 'Everett', zipCodes: '98201, 98203, 98204', townCarRate: '$115 – $130', notes: 'Up to 3 passengers' },
  { city: 'Tacoma', zipCodes: '98402, 98405, 98409', townCarRate: '$85 – $105', notes: 'Up to 3 passengers' },
  { city: 'Bothell / Mill Creek', zipCodes: '98011, 98012, 98021', townCarRate: '$95 – $110', notes: 'Up to 3 passengers' },
  { city: 'Vancouver, BC (Cross-Border)', zipCodes: 'International', townCarRate: 'Custom Quote', notes: 'Long-distance flat rate available' },
];

export const PRICING_CONDITIONS = [
  'Published rates apply to standard Town Car service for up to 3 passengers.',
  'Additional SUV charges apply based on passenger capacity.',
  'Van surcharge applies for group van transportation.',
  'Rates exclude a standard 20% gratuity.',
  'An additional $20 night surcharge applies for pickups between 11:00 PM and 5:00 AM.',
  'Final pricing is confirmed through the official NG Town Car booking process.',
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Michael R.',
    location: 'Seattle, WA',
    rating: 5,
    service: 'Airport Car Service',
    text: 'Always on time for my early morning Sea-Tac flights. The Town Car is spotless and the chauffeur is courteous and professional.',
  },
  {
    id: 't2',
    name: 'Sarah L.',
    location: 'Bellevue, WA',
    rating: 5,
    service: 'SUV Car Service',
    text: 'We booked a Luxury SUV for our family trip with 5 suitcases. Plenty of room, smooth ride, and stress-free pickup.',
  },
  {
    id: 't3',
    name: 'David K.',
    location: 'Lynnwood, WA',
    rating: 5,
    service: 'Corporate & Event',
    text: 'Over the years NG Town Car has been our go-to for executive travel in Seattle. Reliable, clean vehicles, and great communication.',
  },
];

export const FAQS: FAQItem[] = [
  {
    id: 'f1',
    category: 'Booking',
    question: 'How far in advance should I book my ride?',
    answer:
      'We recommend booking at least 24 hours in advance to guarantee vehicle availability, though we accommodate last-minute requests whenever possible.',
  },
  {
    id: 'f2',
    category: 'Airport',
    question: 'What happens if my flight to Sea-Tac is delayed?',
    answer:
      'We monitor your flight in real time. Your chauffeur adjusts pickup timing accordingly so you are not stranded by a delay.',
  },
  {
    id: 'f3',
    category: 'Rates',
    question: 'What is included in the published Sea-Tac rates?',
    answer:
      'Published rates cover up to 3 passengers in a Town Car. They exclude the 20% gratuity, and an additional $20 fee applies for pickups between 11:00 PM and 5:00 AM.',
  },
  {
    id: 'f4',
    category: 'Vehicles',
    question: 'When should I choose an SUV or Van instead of a Town Car?',
    answer:
      'Choose a Luxury SUV for 4–6 passengers or extra luggage, and a Group Van for larger parties up to 14 passengers.',
  },
  {
    id: 'f5',
    category: 'Policies',
    question: 'How can I modify or cancel a reservation?',
    answer:
      'Please call us directly at (206) 719-0015 or email ghazal@ngtowncar.com as soon as possible to update or cancel your trip.',
  },
];
