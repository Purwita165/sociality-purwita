"use client";

import { ReactNode, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

interface AuthGuardProps {
  children: ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    setMounted(true);

    const token = localStorage.getItem("token");

    const publicRoutes = ["/", "/login", "/register"];

    if (publicRoutes.includes(pathname)) {
      setIsAuthenticated(true);
      return;
    }

    if (!token) {
      router.replace("/login");
    } else {
      setIsAuthenticated(true);
    }
  }, [pathname, router]);

  if (!mounted) return null;

  if (!isAuthenticated) return null;

  return <>{children}</>;
}
