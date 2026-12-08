import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import { useApp } from '../../context/AppContext';
import { VEHICLES, SERVICES } from '../../data/ngtowncar';
import VehicleCard from '../../components/cards/VehicleCard';
import ServiceCard from '../../components/cards/ServiceCard';
import EmptyState from '../../components/common/EmptyState';
import { GoldButton } from '../../components/common/Buttons';

export default function Favorites() {
  const navigate = useNavigate();
  const { favoriteVehicleIds, favoriteServiceIds } = useApp();

  const favVehicles = VEHICLES.filter((v) => favoriteVehicleIds.includes(v.id));
  const favServices = SERVICES.filter((s) => favoriteServiceIds.includes(s.id));

  const isEmpty = favVehicles.length === 0 && favServices.length === 0;

  return (
    <AppLayout>
      <AppHeader title="Favorites" subtitle="Saved Vehicles & Services" showBack={false} />

      <div className="space-y-6 p-4">
        {isEmpty ? (
          <EmptyState
            icon={Heart}
            title="No Favorites Saved"
            description="Tap the heart icon on any vehicle or service to save it here for quick access."
            action={<GoldButton onClick={() => navigate('/services')}>Explore Services</GoldButton>}
          />
        ) : (
          <>
            {favVehicles.length > 0 && (
              <section>
                <h2 className="mb-3 text-sm font-semibold text-[#202020]">Saved Vehicles</h2>
                <div className="space-y-3">
                  {favVehicles.map((v) => (
                    <VehicleCard key={v.id} vehicle={v} />
                  ))}
                </div>
              </section>
            )}

            {favServices.length > 0 && (
              <section>
                <h2 className="mb-3 text-sm font-semibold text-[#202020]">Saved Services</h2>
                <div className="grid grid-cols-2 gap-3">
                  {favServices.map((s) => (
                    <ServiceCard key={s.id} service={s} compact />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </AppLayout>
  );
}
