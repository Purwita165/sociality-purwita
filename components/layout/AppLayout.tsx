'use client';

import { AuthInitializer } from '@/components/auth/AuthInitializer';
import { Navbar } from './Navbar';
import { BottomNavigation } from '@/components/navigation/BottomNavigation';

interface AppLayoutProps {
  children: React.ReactNode;
  showBottomNavigation?: boolean;
}

export default function AppLayout({
  children,
  showBottomNavigation = true,
}: AppLayoutProps) {
  return (
    <>
      <AuthInitializer />

      <div className="min-h-screen bg-black text-white">
        <Navbar />

        <main className="pb-20">
          {children}
        </main>

        {showBottomNavigation && <BottomNavigation />}
      </div>
    </>
  );
}