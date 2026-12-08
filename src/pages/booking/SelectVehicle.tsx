import { useNavigate } from 'react-router-dom';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import VehicleCard from '../../components/cards/VehicleCard';
import { VEHICLES } from '../../data/ngtowncar';
import { useApp } from '../../context/AppContext';
import { PrimaryButton } from '../../components/common/Buttons';

export default function SelectVehicle() {
  const navigate = useNavigate();
  const { bookingDraft, updateBookingDraft } = useApp();

  return (
    <AppLayout>
      <AppHeader title="Select Vehicle" subtitle="Step 2 of 4 • Choose Your Fleet" />

      <div className="space-y-4 p-4">
        <div className="space-y-3">
          {VEHICLES.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              selected={bookingDraft.vehicleId === vehicle.id}
              onSelect={(v) => updateBookingDraft({ vehicleId: v.id })}
            />
          ))}
        </div>

        <PrimaryButton onClick={() => navigate('/book/passenger')}>
          Confirm Vehicle & Continue
        </PrimaryButton>
      </div>
    </AppLayout>
  );
}
