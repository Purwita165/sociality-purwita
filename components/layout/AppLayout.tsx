"use client";

import Providers from "@/components/providers/Providers";
import { AuthInitializer } from "@/components/auth/AuthInitializer";
import { Navbar } from "@/components/layout/Navbar";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Providers>

      <AuthInitializer />

      <div className="min-h-screen bg-black text-white">

        <Navbar />

        <main>
          {children}
        </main>

      </div>

    </Providers>
  );
}