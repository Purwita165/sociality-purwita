'use client';

export const dynamic = 'force-dynamic';

import { useInfiniteQuery } from '@tanstack/react-query';
import { postsApi } from '@/lib/api';
import { PostCard } from '@/components/posts/PostCard';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, Suspense } from 'react';

function FeedContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const scrollToPostId = searchParams.get('scrollTo');

  // Redirect if not authenticated
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      const hasToken = !!(token && token !== 'undefined' && token !== 'null');

      if (!hasToken && !isAuthenticated) {
        router.push('/login');
      }
    }
  }, [isAuthenticated, router]);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
  } = useInfiniteQuery({
    queryKey: ['feed'],
    queryFn: ({ pageParam = 1 }) => postsApi.getFeed(pageParam),
    getNextPageParam: (lastPage) => {
      if (
        lastPage.pagination &&
        lastPage.pagination.page < lastPage.pagination.totalPages
      ) {
        return lastPage.pagination.page + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
    enabled: isAuthenticated,
  });

  const posts = data?.pages.flatMap((page) => page.items || []) || [];

  // Scroll restore
  useEffect(() => {
    if (scrollToPostId && posts.length > 0) {
      const timer = setTimeout(() => {
        const postElement = document.getElementById(`post-${scrollToPostId}`);

        if (postElement) {
          const target = postElement.offsetTop - 100;

          window.scrollTo({
            top: target,
            behavior: 'smooth',
          });

          const url = new URL(window.location.href);
          url.searchParams.delete('scrollTo');
          window.history.replaceState({}, '', url.toString());
        }
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [scrollToPostId, posts.length]);

  if (isLoading) {
    return (
      <div className='w-full bg-black min-h-screen'>
        <div className='w-full md:w-[600px] mx-auto pt-20 md:pt-[120px] px-4 md:px-0 flex flex-col gap-4'>
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className='w-full h-[700px] bg-[#0A0D12] rounded-lg animate-pulse'
            />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className='w-full bg-black min-h-screen'>
        <div className='w-full md:w-[600px] mx-auto pt-20 md:pt-[120px] px-4'>
          <div className='text-center py-12'>
            <p className='text-red-500 mb-4 font-semibold'>
              Failed to load feed
            </p>

            <Button
              onClick={() => window.location.reload()}
              className='bg-[#6936F2] text-white rounded-full'
            >
              Retry
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='w-full bg-black min-h-screen'>
      <div className='w-full md:w-[600px] mx-auto pt-20 md:pt-[120px] px-4 md:px-0 flex flex-col gap-6'>

        {posts.length === 0 && (
          <div className='text-center py-12'>
            <p className='text-[#A4A7AE]'>No posts yet</p>
            <p className='text-[#717680] text-sm'>
              Follow users to see their posts
            </p>
          </div>
        )}

        {posts.map((post, index) => (
          <div key={post.id} id={`post-${post.id}`}>
            <PostCard post={post} priority={index === 0} />

            {index < posts.length - 1 && (
              <div className='w-full h-px bg-[#181D27] mt-6' />
            )}
          </div>
        ))}

        {hasNextPage && (
          <div className='flex justify-center py-6'>
            <Button
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage}
              className='bg-[#6936F2] text-white rounded-full'
            >
              {isFetchingNextPage ? (
                <>
                  <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                  Loading...
                </>
              ) : (
                'Load More'
              )}
            </Button>
          </div>
        )}

      </div>
    </div>
  );
}

export default function FeedPage() {
  return (
    <Suspense
      fallback={
        <div className='w-full bg-black min-h-screen'>
          Loading...
        </div>
      }
    >
      <FeedContent />
    </Suspense>
  );
}