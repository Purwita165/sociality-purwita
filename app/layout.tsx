// app/layout.tsx

import "./globals.css";
import AppLayout from "@/components/layout/AppLayout";

export const metadata = {
  title: "Sociality",
  description: "Social media app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  );
}