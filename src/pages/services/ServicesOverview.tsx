import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import ServiceCard from '../../components/cards/ServiceCard';
import { SERVICES } from '../../data/ngtowncar';

type ServiceFilter = 'all' | 'airport' | 'suv' | 'van' | 'events';

const FILTER_OPTIONS: { id: ServiceFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'airport', label: 'Airport' },
  { id: 'suv', label: 'SUV' },
  { id: 'van', label: 'Group & Van' },
  { id: 'events', label: 'Events' },
];

function matchesFilter(service: (typeof SERVICES)[number], filter: ServiceFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'airport') return service.id.includes('airport');
  if (filter === 'suv') return service.id.includes('suv');
  if (filter === 'van') return service.id.includes('van');
  if (filter === 'events') return service.id.includes('event');
  return true;
}

export default function ServicesOverview() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<ServiceFilter>('all');

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter((service) => {
      if (!matchesFilter(service, activeFilter)) return false;
      if (!q) return true;
      return (
        service.title.toLowerCase().includes(q) ||
        service.shortTitle.toLowerCase().includes(q) ||
        service.shortDescription.toLowerCase().includes(q) ||
        service.intro.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, activeFilter]);

  const resetFilters = () => {
    setSearchQuery('');
    setActiveFilter('all');
  };

  return (
    <AppLayout>
      <AppHeader
        title="Our Services"
        subtitle="Luxury private transportation in Seattle"
        showBack={false}
      />
      <div className="p-4 space-y-3">
        {/* Search Input */}
        <div className="relative">
          <Search
            className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search services..."
            aria-label="Search services"
            className="w-full pl-10 pr-9 py-2.5 rounded-full bg-white border border-stone-200 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-900/15 focus:border-stone-400 transition"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filter Chips */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
          role="tablist"
          aria-label="Filter services by category"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(option.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition ${
                  isActive
                    ? 'bg-stone-900 text-white shadow-sm'
                    : 'bg-white text-stone-600 border border-stone-200 hover:border-stone-300 hover:text-stone-900'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Services List or Empty State */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 gap-4">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} variant="featured" />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 text-center space-y-2">
            <p className="text-sm font-medium text-stone-800">No services found</p>
            <p className="text-xs text-stone-500">
              Try adjusting your search or category filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-2 inline-flex items-center px-4 py-1.5 rounded-full bg-stone-900 text-white text-xs font-medium hover:bg-stone-800 transition"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
