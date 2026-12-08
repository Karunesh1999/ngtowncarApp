import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

import Home from './pages/home/Home';
import About from './pages/about/About';
import Testimonials from './pages/testimonials/Testimonials';
import Contact from './pages/contact/Contact';
import FAQ from './pages/contact/FAQ';
import Quote from './pages/contact/Quote';

import ServicesOverview from './pages/services/ServicesOverview';
import ServiceDetail from './pages/services/ServiceDetail';

import VehicleCategories from './pages/vehicles/VehicleCategories';
import VehicleDetails from './pages/vehicles/VehicleDetails';
import RatesOverview from './pages/rates/RatesOverview';

import BookRide from './pages/booking/BookRide';
import LocationSelect from './pages/booking/LocationSelect';
import SelectVehicle from './pages/booking/SelectVehicle';
import PassengerInfo from './pages/booking/PassengerInfo';
import BookingReview from './pages/booking/BookingReview';
import PaymentMethod from './pages/booking/PaymentMethod';
import BookingConfirmation from './pages/booking/BookingConfirmation';

import Favorites from './pages/profile/Favorites';
import Profile from './pages/profile/Profile';
import MyBookings from './pages/profile/MyBookings';
import EditProfile from './pages/profile/EditProfile';
import Settings from './pages/profile/Settings';
import Auth from './pages/authentication/Auth';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/quote" element={<Quote />} />

          <Route path="/services" element={<ServicesOverview />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />

          <Route path="/vehicles" element={<VehicleCategories />} />
          <Route path="/vehicles/:id" element={<VehicleDetails />} />
          <Route path="/rates" element={<RatesOverview />} />

          <Route path="/book" element={<BookRide />} />
          <Route path="/book/location" element={<LocationSelect />} />
          <Route path="/book/vehicle" element={<SelectVehicle />} />
          <Route path="/book/passenger" element={<PassengerInfo />} />
          <Route path="/book/review" element={<BookingReview />} />
          <Route path="/book/payment" element={<PaymentMethod />} />
          <Route path="/book/confirmation" element={<BookingConfirmation />} />

          <Route path="/favorites" element={<Favorites />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/bookings" element={<MyBookings />} />
          <Route path="/profile/edit" element={<EditProfile />} />
          <Route path="/profile/settings" element={<Settings />} />
          <Route path="/auth" element={<Auth />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
