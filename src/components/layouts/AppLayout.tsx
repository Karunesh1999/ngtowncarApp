import React from 'react';
import DesktopDeviceFrame from '../../layout/DesktopDeviceFrame';
import BottomNavigation from '../navigation/BottomNavigation';

interface AppLayoutProps {
  children: React.ReactNode;
  hideBottomNav?: boolean;
}

export default function AppLayout({ children, hideBottomNav = false }: AppLayoutProps) {
  return (
    <DesktopDeviceFrame>
      <div className="flex min-h-full flex-col bg-[#F5F5F1] text-[#202020]">
        <main className={`flex-1 ${hideBottomNav ? 'pb-6' : 'pb-24'}`}>{children}</main>
        {!hideBottomNav && <BottomNavigation />}
      </div>
    </DesktopDeviceFrame>
  );
}
