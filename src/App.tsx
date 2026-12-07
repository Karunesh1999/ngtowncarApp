import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useEffect, type ReactNode } from "react";
import { DesktopDeviceFrame } from "@/layout/DesktopDeviceFrame";
import PhoneShell from "@/components/PhoneShell";
import TabLayout from "@/components/TabLayout";
import { useStore } from "@/lib/store";
import About from "@/pages/About";
import Booking from "@/pages/Booking";
import BookingConfirmed from "@/pages/BookingConfirmed";
import Contact from "@/pages/Contact";
import EditProfile from "@/pages/EditProfile";
import Favorites from "@/pages/Favorites";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Messages from "@/pages/Messages";
import Notifications from "@/pages/Notifications";
import Profile from "@/pages/Profile";
import Rates from "@/pages/Rates";
import ServiceDetail from "@/pages/ServiceDetail";
import Services from "@/pages/Services";
import TripDetail from "@/pages/TripDetail";
import Trips from "@/pages/Trips";
import VehicleDetails from "@/pages/VehicleDetails";
import Welcome from "@/pages/Welcome";

function Guard({ children }: { children: ReactNode }) {
  const { onboarded, signedIn } = useStore();
  if (!onboarded) return <Navigate to="/welcome" replace />;
  if (!signedIn) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => { document.querySelectorAll(".overflow-y-auto").forEach((el) => (el.scrollTop = 0)); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <DesktopDeviceFrame>
      <ScrollTop />
      <Routes>
        <Route element={<PhoneShell />}>
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route element={<Guard><TabLayout /></Guard>}>
            <Route index element={<Home />} />
            <Route path="rates" element={<Rates />} />
            <Route path="trips" element={<Trips />} />
            <Route path="favorites" element={<Favorites />} />
            <Route path="profile" element={<Profile />} />
          </Route>
          <Route path="vehicle/:id" element={<Guard><VehicleDetails /></Guard>} />
          <Route path="book" element={<Guard><Booking /></Guard>} />
          <Route path="book/confirmed/:id" element={<Guard><BookingConfirmed /></Guard>} />
          <Route path="trips/:id" element={<Guard><TripDetail /></Guard>} />
          <Route path="services" element={<Guard><Services /></Guard>} />
          <Route path="services/:id" element={<Guard><ServiceDetail /></Guard>} />
          <Route path="profile/edit" element={<Guard><EditProfile /></Guard>} />
          <Route path="notifications" element={<Guard><Notifications /></Guard>} />
          <Route path="messages" element={<Guard><Messages /></Guard>} />
          <Route path="contact" element={<Guard><Contact /></Guard>} />
          <Route path="about" element={<Guard><About /></Guard>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </DesktopDeviceFrame>
  );
}
