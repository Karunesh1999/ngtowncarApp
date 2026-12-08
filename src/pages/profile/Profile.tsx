import { Link } from 'react-router-dom';
import {
  User,
  Calendar,
  Settings,
  Phone,
  HelpCircle,
  Info,
  ChevronRight,
  LogIn,
  Edit3,
} from 'lucide-react';
import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import { useApp } from '../../context/AppContext';
import { COMPANY_INFO } from '../../data/ngtowncar';

export default function Profile() {
  const { userProfile, isAuthenticated, setIsAuthenticated } = useApp();

  const menuItems = [
    { to: '/profile/bookings', label: 'My Saved Requests', icon: Calendar },
    { to: '/profile/edit', label: 'Edit Profile', icon: Edit3 },
    { to: '/profile/settings', label: 'App Settings', icon: Settings },
    { to: '/faq', label: 'FAQs & Policies', icon: HelpCircle },
    { to: '/about', label: 'About NG Town Car', icon: Info },
    { to: '/contact', label: 'Contact & Support', icon: Phone },
  ];

  return (
    <AppLayout>
      <AppHeader title="Profile" subtitle="Account & Preferences" showBack={false} />

      <div className="space-y-4 p-4">
        <div className="flex items-center gap-3.5 rounded-2xl border border-[#E6E3DB] bg-white p-4 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#242424] text-[#D6C49A]">
            <User className="h-6 w-6" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-base font-semibold text-[#202020]">{userProfile.name}</h2>
            <p className="truncate text-xs text-[#777777]">
              {userProfile.email || 'Guest Mode • Local Preferences'}
            </p>
          </div>
          {isAuthenticated ? (
            <button
              type="button"
              onClick={() => setIsAuthenticated(false)}
              className="rounded-xl border border-[#E6E3DB] px-3 py-1.5 text-xs font-medium text-[#777777]"
            >
              Sign Out
            </button>
          ) : (
            <Link
              to="/auth"
              className="inline-flex items-center gap-1 rounded-xl bg-[#B9A477] px-3 py-1.5 text-xs font-semibold text-[#242424]"
            >
              <LogIn className="h-3.5 w-3.5" /> Sign In
            </Link>
          )}
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#E6E3DB] bg-white shadow-sm">
          {menuItems.map(({ to, label, icon: Icon }, idx) => (
            <Link
              key={to}
              to={to}
              className={`flex items-center justify-between px-4 py-3.5 transition hover:bg-[#F5F5F1] ${
                idx !== menuItems.length - 1 ? 'border-b border-[#E6E3DB]' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className="h-4 w-4 text-[#B9A477]" />
                <span className="text-sm font-medium text-[#202020]">{label}</span>
              </div>
              <ChevronRight className="h-4 w-4 text-[#777777]" />
            </Link>
          ))}
        </div>

        <div className="rounded-2xl border border-[#E6E3DB] bg-[#ECEBE5] p-4 text-center text-xs text-[#777777]">
          <p className="font-semibold text-[#202020]">{COMPANY_INFO.name}</p>
          <p className="mt-0.5">{COMPANY_INFO.location} • {COMPANY_INFO.phone}</p>
        </div>
      </div>
    </AppLayout>
  );
}
