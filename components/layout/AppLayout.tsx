'use client';

import { AuthGuard } from '@/components/auth/AuthGuard';
import { AuthInitializer } from '@/components/auth/AuthInitializer';
import { Navbar } from './Navbar';
import { BottomNavigation } from '@/components/navigation/BottomNavigation';

interface AppLayoutProps {
  children: React.ReactNode;
  showBottomNavigation?: boolean;
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>
        <div>TEST LAYOUT</div>
        {children}
      </body>
    </html>
  );
}

