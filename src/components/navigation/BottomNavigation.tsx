import { NavLink } from 'react-router-dom';
import { Home, Briefcase, Heart, User } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/services', label: 'Services', icon: Briefcase },
  { to: '/favorites', label: 'Favorites', icon: Heart },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function BottomNavigation() {
  return (
    <nav
      aria-label="Primary Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 mx-auto max-w-md border-t border-[#E6E3DB] bg-white/95 backdrop-blur-md pb-safe md:sticky"
    >
      <div className="flex items-center justify-around px-2 py-2">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-0.5 rounded-xl px-3 py-1.5 text-[11px] font-medium transition-colors ${
                isActive
                  ? 'text-[#B9A477]'
                  : 'text-[#777777] hover:text-[#202020]'
              }`
            }
          >
            <Icon className="h-5 w-5" strokeWidth={1.9} />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
