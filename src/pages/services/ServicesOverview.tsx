import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import ServiceCard from '../../components/cards/ServiceCard';
import { SERVICES } from '../../data/ngtowncar';

export default function ServicesOverview() {
  return (
    <AppLayout>
      <AppHeader
        title="Our Services"
        subtitle="Luxury private transportation in Seattle"
        showBack={false}
      />
      <div className="p-4">
        <div className="grid grid-cols-2 gap-3">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
