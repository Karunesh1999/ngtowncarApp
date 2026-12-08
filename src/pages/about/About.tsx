import { useNavigate } from 'react-router-dom';
import { Award, ShieldCheck, Clock, MapPin } from 'lucide-react';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import { COMPANY_INFO } from '../../data/ngtowncar';
import { PrimaryButton } from '../../components/common/Buttons';

export default function About() {
  const navigate = useNavigate();

  return (
    <AppLayout>
      <AppHeader title="About NG Town Car" subtitle={COMPANY_INFO.experience} />

      <div className="space-y-5 p-4">
        <div className="overflow-hidden rounded-2xl border border-[#E6E3DB] bg-white shadow-sm">
          <img
            src="/images/vehicles/business-sedan.jpg"
            alt="NG Town Car Fleet"
            className="h-44 w-full object-cover"
          />
          <div className="p-4">
            <h2 className="text-base font-semibold text-[#202020]">
              Over 20 Years of Seattle Chauffeur Excellence
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#777777]">
              NG Town Car is a premier private transportation company based in Lynnwood, WA,
              serving Greater Seattle, Sea-Tac International Airport, Bellevue, Everett, Tacoma,
              and cross-border trips to Vancouver, BC.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#777777]">
              For more than two decades, we have built our reputation on punctuality, safety,
              spotless luxury vehicles, and courteous, knowledgeable chauffeurs.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3">
          <div className="flex items-start gap-3 rounded-2xl border border-[#E6E3DB] bg-white p-4">
            <Award className="mt-0.5 h-5 w-5 shrink-0 text-[#B9A477]" />
            <div>
              <h3 className="text-sm font-semibold text-[#202020]">Service Philosophy</h3>
              <p className="mt-1 text-xs text-[#777777] leading-relaxed">
                Every ride is tailored for comfort and reliability—whether it is an early-morning
                airport transfer, corporate roadshow, or special event.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-[#E6E3DB] bg-white p-4">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#B9A477]" />
            <div>
              <h3 className="text-sm font-semibold text-[#202020]">Professional Chauffeurs</h3>
              <p className="mt-1 text-xs text-[#777777] leading-relaxed">
                Our seasoned drivers know Pacific Northwest routes and traffic patterns, ensuring
                smooth, stress-free door-to-door transit.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-[#E6E3DB] bg-white p-4">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#B9A477]" />
            <div>
              <h3 className="text-sm font-semibold text-[#202020]">24/7 Availability</h3>
              <p className="mt-1 text-xs text-[#777777] leading-relaxed">
                Round-the-clock dispatch and flight monitoring for Sea-Tac arrivals and departures.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-[#E6E3DB] bg-white p-4">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#B9A477]" />
            <div>
              <h3 className="text-sm font-semibold text-[#202020]">Service Area</h3>
              <p className="mt-1 text-xs text-[#777777] leading-relaxed">
                {COMPANY_INFO.serviceArea}
              </p>
            </div>
          </div>
        </div>

        <PrimaryButton onClick={() => navigate('/book')}>Book Your Ride</PrimaryButton>
      </div>
    </AppLayout>
  );
}
