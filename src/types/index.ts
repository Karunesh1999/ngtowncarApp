export type RideCategory =
  | 'Airport Arrival'
  | 'Airport Departure'
  | 'Hourly Booking'
  | 'Point-to-Point'
  | 'Event Transportation';

export interface VehicleCategory {
  id: string;
  name: string;
  category: string;
  image: string;
  passengers: string;
  luggage: string;
  description: string;
  fareNote: string;
  amenities: string[];
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  image: string;
  shortDescription: string;
  intro: string;
  benefits: string[];
  vehicleInfo: string;
  relatedSlugs: string[];
  faqs: { q: string; a: string }[];
}

export interface RateEntry {
  city: string;
  zipCodes: string;
  townCarRate: string;
  notes?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  service: string;
}

export interface FAQItem {
  id: string;
  category: 'Booking' | 'Airport' | 'Vehicles' | 'Policies' | 'Rates';
  question: string;
  answer: string;
}

export interface BookingDraft {
  rideType: RideCategory;
  pickupLocation: string;
  dropoffLocation: string;
  date: string;
  time: string;
  passengers: number;
  luggage: number;
  flightNumber: string;
  airline: string;
  vehicleId: string;
  fullName: string;
  email: string;
  phone: string;
  specialRequests: string;
}

export interface SavedBooking extends BookingDraft {
  id: string;
  createdAt: string;
  status: 'Saved' | 'Handoff Pending' | 'Quote Requested';
  paymentMethod?: string;
}
