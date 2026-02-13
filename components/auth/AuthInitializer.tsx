'use client';

import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useQuery } from '@tanstack/react-query';
import { usePathname } from 'next/navigation';
import { setCredentials } from '@/store/authSlice';
import { usersApi } from '@/lib/api';

export function AuthInitializer() {
  const dispatch = useDispatch();
  const pathname = usePathname();

  const isAuthPage =
    pathname === '/login' || pathname === '/register';

  // ✅ FIX: store token in state (NOT direct localStorage read)
  const [token, setToken] = useState<string | null>(null);

  // load token once
  useEffect(() => {
    const storedToken = localStorage.getItem('token');

    if (
      storedToken &&
      storedToken !== 'undefined' &&
      storedToken !== 'null'
    ) {
      setToken(storedToken);
    }
  }, []);

  const shouldFetch = !!token && !isAuthPage;

  const { data, error } = useQuery({
    queryKey: ['me'],
    queryFn: usersApi.getMe,
    enabled: shouldFetch,
    retry: false,
  });

  // set token immediately
  useEffect(() => {
    if (!token) return;

    dispatch(
      setCredentials({
        user: null,
        token,
      })
    );
  }, [token, dispatch]);

  // update user
  useEffect(() => {
    if (!data || !token) return;

    const userProfile = data.profile || data;

    dispatch(
      setCredentials({
        user: userProfile,
        token,
      })
    );
  }, [data, token, dispatch]);

  // invalid token
  useEffect(() => {
    if (!error) return;

    localStorage.removeItem('token');
    setToken(null);

    dispatch(
      setCredentials({
        user: null,
        token: '',
      })
    );
  }, [error, dispatch]);

  return null;
}