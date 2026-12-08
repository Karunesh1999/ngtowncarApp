import { useParams, useNavigate } from 'react-router-dom';
import { Users, Briefcase, CheckCircle2 } from 'lucide-react';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import { VEHICLES } from '../../data/ngtowncar';
import { useApp } from '../../context/AppContext';
import { PrimaryButton, GoldButton } from '../../components/common/Buttons';

export default function VehicleDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { updateBookingDraft } = useApp();
  const vehicle = VEHICLES.find((v) => v.id === id) || VEHICLES[0];

  const handleBookVehicle = () => {
    updateBookingDraft({ vehicleId: vehicle.id });
    navigate('/book');
  };

  return (
    <AppLayout>
      <AppHeader title={vehicle.name} subtitle={vehicle.category} />

      <div className="space-y-5 p-4">
        <div className="overflow-hidden rounded-2xl border border-[#E6E3DB] bg-white shadow-sm">
          <img
            src={vehicle.image}
            alt={vehicle.name}
            className="h-52 w-full object-cover"
          />
          <div className="p-4">
            <h2 className="text-lg font-semibold text-[#202020]">{vehicle.name}</h2>
            
            <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs text-[#202020]">
              <div className="flex items-center gap-2 rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3 py-2 font-medium">
                <Users className="h-3.5 w-3.5 shrink-0 text-[#B9A477]" />
                <span className="truncate">{vehicle.passengers}</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-[#E6E3DB] bg-[#F5F5F1] px-3 py-2 font-medium">
                <Briefcase className="h-3.5 w-3.5 shrink-0 text-[#B9A477]" />
                <span className="truncate">{vehicle.luggage}</span>
              </div>
            </div>
            <p className="mt-3 border-t border-[#E6E3DB]/70 pt-3 text-xs font-medium text-[#B9A477]">
              {vehicle.fareNote}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E6E3DB] bg-white p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-[#202020]">Amenities & Features</h3>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {vehicle.amenities.map((amenity) => (
              <div key={amenity} className="flex items-center gap-2 text-xs text-[#202020]">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#B9A477]" />
                <span>{amenity}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <GoldButton onClick={() => navigate('/quote')}>Request Quote</GoldButton>
          <PrimaryButton onClick={handleBookVehicle}>Book Vehicle</PrimaryButton>
        </div>
      </div>
    </AppLayout>
  );
}
