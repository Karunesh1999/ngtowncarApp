import React, { createContext, useContext, useState, useEffect } from 'react';
import { BookingDraft, SavedBooking } from '../types';

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  defaultPickup: string;
  notificationsEnabled: boolean;
}

interface AppContextType {
  bookingDraft: BookingDraft;
  updateBookingDraft: (patch: Partial<BookingDraft>) => void;
  resetBookingDraft: () => void;
  favoriteVehicleIds: string[];
  toggleFavoriteVehicle: (id: string) => void;
  favoriteServiceIds: string[];
  toggleFavoriteService: (id: string) => void;
  savedBookings: SavedBooking[];
  addSavedBooking: (booking: Omit<SavedBooking, 'id' | 'createdAt'>) => SavedBooking;
  userProfile: UserProfile;
  updateUserProfile: (patch: Partial<UserProfile>) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
}

const DEFAULT_DRAFT: BookingDraft = {
  rideType: 'Airport Arrival',
  pickupLocation: 'Seattle-Tacoma International Airport (SEA)',
  dropoffLocation: '',
  date: new Date().toISOString().split('T')[0],
  time: '10:00',
  passengers: 2,
  luggage: 2,
  flightNumber: '',
  airline: '',
  vehicleId: 'executive-town-car',
  fullName: '',
  email: '',
  phone: '',
  specialRequests: '',
};

const DEFAULT_PROFILE: UserProfile = {
  name: 'Guest Traveler',
  email: '',
  phone: '',
  defaultPickup: 'Seattle-Tacoma International Airport (SEA)',
  notificationsEnabled: true,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [bookingDraft, setBookingDraft] = useState<BookingDraft>(DEFAULT_DRAFT);
  const [favoriteVehicleIds, setFavoriteVehicleIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ng_fav_vehicles');
      return saved ? JSON.parse(saved) : ['executive-town-car'];
    } catch {
      return ['executive-town-car'];
    }
  });
  const [favoriteServiceIds, setFavoriteServiceIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ng_fav_services');
      return saved ? JSON.parse(saved) : ['airport-car-service'];
    } catch {
      return ['airport-car-service'];
    }
  });
  const [savedBookings, setSavedBookings] = useState<SavedBooking[]>(() => {
    try {
      const saved = localStorage.getItem('ng_saved_bookings');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('ng_user_profile');
      return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    localStorage.setItem('ng_fav_vehicles', JSON.stringify(favoriteVehicleIds));
  }, [favoriteVehicleIds]);

  useEffect(() => {
    localStorage.setItem('ng_fav_services', JSON.stringify(favoriteServiceIds));
  }, [favoriteServiceIds]);

  useEffect(() => {
    localStorage.setItem('ng_saved_bookings', JSON.stringify(savedBookings));
  }, [savedBookings]);

  useEffect(() => {
    localStorage.setItem('ng_user_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  const updateBookingDraft = (patch: Partial<BookingDraft>) => {
    setBookingDraft((prev) => ({ ...prev, ...patch }));
  };

  const resetBookingDraft = () => {
    setBookingDraft(DEFAULT_DRAFT);
  };

  const toggleFavoriteVehicle = (id: string) => {
    setFavoriteVehicleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleFavoriteService = (id: string) => {
    setFavoriteServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addSavedBooking = (booking: Omit<SavedBooking, 'id' | 'createdAt'>) => {
    const newBooking: SavedBooking = {
      ...booking,
      id: `NG-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
    };
    setSavedBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  const updateUserProfile = (patch: Partial<UserProfile>) => {
    setUserProfile((prev) => ({ ...prev, ...patch }));
  };

  return (
    <AppContext.Provider
      value={{
        bookingDraft,
        updateBookingDraft,
        resetBookingDraft,
        favoriteVehicleIds,
        toggleFavoriteVehicle,
        favoriteServiceIds,
        toggleFavoriteService,
        savedBookings,
        addSavedBooking,
        userProfile,
        updateUserProfile,
        isAuthenticated,
        setIsAuthenticated,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
