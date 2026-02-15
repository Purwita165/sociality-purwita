'use client';

interface HomeLayoutProps {
  children: React.ReactNode;
}

export function HomeLayout({ children }: HomeLayoutProps) {
  return (
    <div className='min-h-screen bg-black'>
      <main className='w-full px-0 pt-0'>{children}</main>
    </div>
  );
}
