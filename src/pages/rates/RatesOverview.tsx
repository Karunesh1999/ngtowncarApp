import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Info } from 'lucide-react';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import { SEATAC_RATES, PRICING_CONDITIONS } from '../../data/ngtowncar';
import { GoldButton, PrimaryButton } from '../../components/common/Buttons';

export default function RatesOverview() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const filteredRates = SEATAC_RATES.filter(
    (r) =>
      r.city.toLowerCase().includes(query.toLowerCase()) ||
      r.zipCodes.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AppLayout>
      <AppHeader title="SeaTac Rates" subtitle="City & ZIP Code Fare Lookup" />

      <div className="space-y-4 p-4">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by city or ZIP code (e.g. Bellevue, 98036)..."
            className="w-full rounded-2xl border border-[#E6E3DB] bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-[#B9A477]"
          />
        </div>

        <div className="space-y-2.5">
          {filteredRates.length > 0 ? (
            filteredRates.map((rate) => (
              <div
                key={rate.city}
                className="flex items-center justify-between rounded-2xl border border-[#E6E3DB] bg-white p-4 shadow-sm"
              >
                <div>
                  <h3 className="text-sm font-semibold text-[#202020]">{rate.city}</h3>
                  <p className="text-[11px] text-[#777777]">ZIP: {rate.zipCodes}</p>
                  {rate.notes && <p className="mt-0.5 text-[11px] text-[#B9A477]">{rate.notes}</p>}
                </div>
                <div className="text-right">
                  <span className="text-sm font-semibold text-[#242424]">{rate.townCarRate}</span>
                  <p className="text-[10px] text-[#777777]">Town Car</p>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-[#E6E3DB] bg-white p-6 text-center">
              <p className="text-sm font-semibold text-[#202020]">No published rate found</p>
              <p className="mt-1 text-xs text-[#777777]">
                Request a custom quote for "{query}" or other destinations.
              </p>
              <div className="mt-3">
                <GoldButton onClick={() => navigate('/quote')}>Request a Quote</GoldButton>
              </div>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-[#E6E3DB] bg-[#ECEBE5] p-3.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#202020]">
            <Info className="h-3.5 w-3.5 text-[#B9A477]" />
            <span>Pricing Notes</span>
          </div>
          <ul className="mt-2 space-y-1 text-[11px] leading-snug text-[#777777]">
            <li>• Rates cover Town Car (up to 3 passengers).</li>
            <li>• SUV &amp; Van upgrades carry additional charges.</li>
            <li>• Excludes 20% gratuity &amp; \$20 night fee (11 PM–5 AM).</li>
            <li>• Final fare confirmed during booking.</li>
          </ul>
        </div>

        <PrimaryButton onClick={() => navigate('/book')}>Book Your Ride</PrimaryButton>
      </div>
    </AppLayout>
  );
}
