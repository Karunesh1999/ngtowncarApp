import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import VehicleCard from '../../components/cards/VehicleCard';
import { VEHICLES } from '../../data/ngtowncar';

export default function VehicleCategories() {
  return (
    <AppLayout>
      <AppHeader title="Our Fleet" subtitle="Luxury Sedans, SUVs & Group Vans" />
      <div className="space-y-4 p-4">
        {VEHICLES.map((vehicle) => (
          <VehicleCard key={vehicle.id} vehicle={vehicle} />
        ))}
      </div>
    </AppLayout>
  );
}
