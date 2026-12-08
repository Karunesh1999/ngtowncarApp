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
    <div className="pointer-events-none fixed bottom-1.5 left-0 right-0 z-40 mx-auto max-w-md px-4 pb-safe md:sticky md:bottom-1.5">
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto mx-auto w-fit rounded-full border border-black/20 bg-white/90 shadow-[0_8px_28px_rgba(0,0,0,0.12)] backdrop-blur-lg"
      >
        <div className="flex items-center justify-center gap-1 px-2 py-1.5">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              aria-label={label}
              className={({ isActive }) =>
                `flex items-center justify-center rounded-full px-4 py-2.5 transition-all ${isActive
                  ? 'bg-[#B9A477]/12 text-[#B9A477]'
                  : 'text-[#777777] hover:text-[#202020]'
                }`
              }
            >
              <Icon className="h-5 w-5" strokeWidth={1.9} />
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
