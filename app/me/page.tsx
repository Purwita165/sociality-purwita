'use client';

import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import AppLayout from '@/components/layout/AppLayout';

export default function MyProfilePage() {

  const { user, isAuthenticated } = useSelector(
    (state: RootState) => state.auth
  );

  console.log("USER:", user);
  console.log("AUTH:", isAuthenticated);

  return (
    <AppLayout>

      <div className="min-h-screen bg-black text-white p-6">

        <h1 className="text-xl font-bold mb-6">
          My Profile
        </h1>

        {!isAuthenticated && (
          <div className="text-red-400">
            Not authenticated
          </div>
        )}

        {isAuthenticated && user && (
          <div className="space-y-2">

            <div>
              <span className="text-gray-400">Name:</span>{" "}
              {user.name}
            </div>

            <div>
              <span className="text-gray-400">Username:</span>{" "}
              {user.username}
            </div>

            <div>
              <span className="text-gray-400">Email:</span>{" "}
              {user.email}
            </div>

            <div className="text-green-400 mt-4">
              Profile loaded successfully
            </div>

          </div>
        )}

        {isAuthenticated && !user && (
          <div className="text-yellow-400">
            Authenticated but user is null
          </div>
        )}

      </div>

    </AppLayout>
  );
}