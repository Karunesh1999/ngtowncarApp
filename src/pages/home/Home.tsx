import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Plane,
  Car,
  Users,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Clock,
  Award,
  ChevronRight,
  DollarSign,
} from 'lucide-react';
import AppLayout from '../../components/layouts/AppLayout';
import { COMPANY_INFO, SERVICES, TESTIMONIALS } from '../../data/ngtowncar';
import ServiceCard from '../../components/cards/ServiceCard';
import TestimonialCard from '../../components/cards/TestimonialCard';
import { GoldButton, PrimaryButton } from '../../components/common/Buttons';

export default function Home() {
  const navigate = useNavigate();
  const [showSplash, setShowSplash] = useState(() => !sessionStorage.getItem('ng_splash_seen'));

  useEffect(() => {
    if (showSplash) {
      const timer = setTimeout(() => {
        setShowSplash(false);
        sessionStorage.setItem('ng_splash_seen', '1');
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [showSplash]);

  if (showSplash) {
    return (
      <AppLayout hideBottomNav>
        <div className="flex min-h-[85vh] flex-col items-center justify-center bg-[#242424] px-6 text-center text-white">
          <img
            src={COMPANY_INFO.logo}
            alt="NG Town Car Logo"
            className="h-20 w-auto rounded-xl object-contain"
          />
          <h1 className="mt-4 text-xl font-semibold tracking-wide text-[#D6C49A]">
            {COMPANY_INFO.name}
          </h1>
          <p className="mt-1 text-xs text-neutral-400">{COMPANY_INFO.experience}</p>
          <div className="mt-6 h-1 w-24 overflow-hidden rounded-full bg-neutral-700">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-[#B9A477]" />
          </div>
        </div>
      </AppLayout>
    );
  }

  const quickShortcuts = [
    { label: 'Airport', icon: Plane, to: '/services/airport-car-service' },
    { label: 'Luxury SUV', icon: Car, to: '/services/suv-car-service' },
    { label: 'Group Van', icon: Users, to: '/services/van-transportation' },
    { label: 'Events', icon: Sparkles, to: '/services/event-transportation' },
  ];

  return (
    <AppLayout>
      {/* Top Brand Header */}
      <header className="flex items-center justify-between bg-[#242424] px-4 py-3.5 text-white">
        <div className="flex items-center gap-3">
          <img
            src={COMPANY_INFO.logo}
            alt="NG Town Car"
            className="h-10 w-10 rounded-xl bg-white object-contain p-1"
          />
          <div>
            <h1 className="text-base font-semibold tracking-tight text-white">
              {COMPANY_INFO.name}
            </h1>
            <p className="text-[11px] text-[#D6C49A]">Seattle Private Chauffeur</p>
          </div>
        </div>
        <a
          href={COMPANY_INFO.phoneHref}
          aria-label="Call NG Town Car"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#353535] text-[#D6C49A] transition hover:bg-[#B9A477] hover:text-[#242424]"
        >
          <Phone className="h-4 w-4" />
        </a>
      </header>

      <div className="space-y-6 px-4 pt-4">
        {/* Hero Vehicle Banner */}
        <section className="overflow-hidden rounded-2xl border border-[#E6E3DB] bg-white shadow-sm">
          <div className="relative h-48 w-full bg-[#242424]">
            <img
              src="/images/vehicles/executive-sedan.jpg"
              alt="NG Town Car Luxury Sedan"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#242424]/90 via-[#242424]/30 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 text-white">
              <span className="inline-block rounded-full bg-[#B9A477] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#242424]">
                {COMPANY_INFO.experience}
              </span>
              <h2 className="mt-1.5 text-lg font-semibold leading-snug">
                Luxury Chauffeur & Airport Transfers
              </h2>
            </div>
          </div>
          <div className="p-4">
            <p className="text-xs leading-relaxed text-[#777777]">
              Punctual, door-to-door private transportation across Seattle, Sea-Tac Airport,
              Bellevue, and the Pacific Northwest.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <GoldButton onClick={() => navigate('/quote')}>Get a Quote</GoldButton>
              <PrimaryButton onClick={() => navigate('/book')}>Book Now</PrimaryButton>
            </div>
          </div>
        </section>

        {/* Quick Service Shortcuts */}
        <section>
          <div className="grid grid-cols-4 gap-2">
            {quickShortcuts.map(({ label, icon: Icon, to }) => (
              <Link
                key={label}
                to={to}
                className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#E6E3DB] bg-white py-3 px-1 text-center shadow-sm transition hover:border-[#B9A477]"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ECEBE5] text-[#242424]">
                  <Icon className="h-4 w-4 text-[#B9A477]" />
                </div>
                <span className="text-[11px] font-medium text-[#202020]">{label}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Quick Links: Rates & Fleet */}
        <section className="grid grid-cols-2 gap-2.5">
          <Link
            to="/rates"
            className="flex items-center justify-between rounded-2xl border border-[#E6E3DB] bg-white p-3.5 shadow-sm transition hover:border-[#B9A477]"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#ECEBE5]">
                <DollarSign className="h-4 w-4 text-[#B9A477]" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#202020]">SeaTac Rates</p>
                <p className="text-[10px] text-[#777777]">City & ZIP lookup</p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-[#777777]" />
          </Link>
          <Link
            to="/vehicles"
            className="flex items-center justify-between rounded-2xl border border-[#E6E3DB] bg-white p-3.5 shadow-sm transition hover:border-[#B9A477]"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#ECEBE5]">
                <Car className="h-4 w-4 text-[#B9A477]" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#202020]">Our Fleet</p>
                <p className="text-[10px] text-[#777777]">Sedans, SUVs, Vans</p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-[#777777]" />
          </Link>
        </section>

        {/* Featured Services */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#202020]">Featured Services</h2>
            <Link to="/services" className="text-xs font-semibold text-[#B9A477]">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {SERVICES.slice(0, 4).map((service) => (
              <ServiceCard key={service.id} service={service} compact />
            ))}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="rounded-2xl border border-[#E6E3DB] bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#202020]">Why Choose NG Town Car</h2>
            <Link to="/about" className="text-xs font-semibold text-[#B9A477]">
              About Us
            </Link>
          </div>
          <div className="mt-3 space-y-3">
            <div className="flex items-start gap-3">
              <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#B9A477]" />
              <div>
                <p className="text-xs font-semibold text-[#202020]">20+ Years Experience</p>
                <p className="text-[11px] text-[#777777]">
                  Trusted private transportation across Greater Seattle.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B9A477]" />
              <div>
                <p className="text-xs font-semibold text-[#202020]">24/7 Punctual Dispatch</p>
                <p className="text-[11px] text-[#777777]">
                  Real-time flight tracking and on-time airport pickups.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B9A477]" />
              <div>
                <p className="text-xs font-semibold text-[#202020]">Professional Chauffeurs</p>
                <p className="text-[11px] text-[#777777]">
                  Courteous, experienced drivers and spotless luxury vehicles.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Customer Reviews Preview */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#202020]">Client Testimonials</h2>
            <Link to="/testimonials" className="text-xs font-semibold text-[#B9A477]">
              Read All
            </Link>
          </div>
          <TestimonialCard item={TESTIMONIALS[0]} />
        </section>

        {/* Contact Preview */}
        <section className="rounded-2xl border border-[#E6E3DB] bg-[#242424] p-4 text-white">
          <h2 className="text-sm font-semibold text-[#D6C49A]">24/7 Dispatch & Support</h2>
          <p className="mt-1 text-xs text-neutral-300">{COMPANY_INFO.location}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#B9A477] px-3 py-2 text-xs font-semibold text-[#242424]"
            >
              <Phone className="h-3.5 w-3.5" /> {COMPANY_INFO.phone}
            </a>
            <a
              href={COMPANY_INFO.emailHref}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#353535] px-3 py-2 text-xs font-medium text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[#D6C49A]" /> Email
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#353535] px-3 py-2 text-xs font-medium text-white"
            >
              <MapPin className="h-3.5 w-3.5 text-[#D6C49A]" /> Contact
            </Link>
          </div>
        </section>
      </div>
    </AppLayout>
  );
}
