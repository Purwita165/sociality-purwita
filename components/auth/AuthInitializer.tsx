'use client';

import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useQuery } from '@tanstack/react-query';
import { usePathname } from 'next/navigation';
import { setCredentials } from '@/store/authSlice';
import { usersApi } from '@/lib/api';

export function AuthInitializer() {
  const dispatch = useDispatch();
  const pathname = usePathname();

  const isAuthPage = pathname === '/login' || pathname === '/register';

  const token =
    typeof window !== 'undefined'
      ? localStorage.getItem('token')
      : null;

  const shouldFetch =
    !isAuthPage &&
    !!(token && token !== 'undefined' && token !== 'null');

  const { data: meData, error: meError } = useQuery({
    queryKey: ['me'],
    queryFn: usersApi.getMe,
    enabled: shouldFetch,
    retry: false,
  });

  // Set token immediately
  useEffect(() => {
    if (!shouldFetch) return;

    dispatch(setCredentials({ user: null, token: token! }));
  }, [shouldFetch, dispatch, token]);

  // Update user when fetched
  useEffect(() => {
    if (!shouldFetch || !meData) return;

    const userProfile = meData.profile || meData;
    dispatch(setCredentials({ user: userProfile, token: token! }));
  }, [shouldFetch, meData, dispatch, token]);

  // Handle invalid token
  useEffect(() => {
    if (!shouldFetch || !meError) return;

    localStorage.removeItem('token');
    dispatch(setCredentials({ user: null, token: '' }));
  }, [shouldFetch, meError, dispatch]);

  return null;
}
