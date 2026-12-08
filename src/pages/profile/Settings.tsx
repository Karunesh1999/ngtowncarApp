import AppLayout from '../../components/layouts/AppLayout';
import AppHeader from '../../components/common/AppHeader';
import { useApp } from '../../context/AppContext';
import { COMPANY_INFO } from '../../data/ngtowncar';

export default function Settings() {
  const { userProfile, updateUserProfile } = useApp();

  return (
    <AppLayout>
      <AppHeader title="Settings" subtitle="Preferences & Legal" />
      <div className="space-y-4 p-4">
        <div className="flex items-center justify-between rounded-2xl border border-[#E6E3DB] bg-white p-4 shadow-sm">
          <div>
            <p className="text-sm font-semibold text-[#202020]">Trip Notifications</p>
            <p className="text-xs text-[#777777]">Updates for saved booking drafts</p>
          </div>
          <input
            type="checkbox"
            checked={userProfile.notificationsEnabled}
            onChange={(e) => updateUserProfile({ notificationsEnabled: e.target.checked })}
            className="h-5 w-5 accent-[#B9A477]"
          />
        </div>

        <div className="rounded-2xl border border-[#E6E3DB] bg-white p-4 shadow-sm space-y-2 text-xs text-[#777777]">
          <h3 className="text-sm font-semibold text-[#202020]">Privacy & Terms</h3>
          <p>
            This mobile web application stores your booking drafts and favorite vehicles locally
            on your device. Official reservations and payments are completed through{' '}
            {COMPANY_INFO.websiteUrl}.
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
