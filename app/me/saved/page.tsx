'use client';

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';

import AppLayout from '@/components/layout/AppLayout';
import { SavedPostsGrid } from '@/components/posts/SavedPostsGrid';

import { savesApi } from '@/lib/api';
import type { PostType } from '@/types';

export default function SavedPage() {

  // GET USER FROM REDUX
  const { user, isAuthenticated } = useSelector(
    (state: RootState) => state.auth
  );

  // FETCH SAVED POSTS
  const {
    data: savedResponse,
    isLoading,
  } = useQuery({
    queryKey: ['saved-posts'],
    queryFn: () => savesApi.getMySavedPosts(),
    enabled: !!user,
  });

  // EXTRACT POSTS FROM RESPONSE
  const savedPosts: PostType[] =
    savedResponse?.items?.map((item: any) => item.post) || [];

  // NOT LOGGED IN
  if (!isAuthenticated) {
    return (
      <AppLayout>
        <div className="flex justify-center items-center min-h-screen text-white">
          Please login first
        </div>
      </AppLayout>
    );
  }

  // PAGE CONTENT
  return (
    <AppLayout>
      <div className="w-full max-w-5xl mx-auto pt-20 px-4">

        {/* PAGE TITLE */}
        <h1 className="text-white text-xl font-bold mb-6">
          Saved Posts
        </h1>

        {/* POSTS GRID */}
        <SavedPostsGrid
          posts={savedPosts}
          isLoading={isLoading}
        />

      </div>
    </AppLayout>
  );
}