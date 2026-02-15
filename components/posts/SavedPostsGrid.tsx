'use client';

import { useState } from 'react';
import Link from 'next/link';
import { getPostImageUrl } from '@/lib/images';
import { CommentModal } from '@/components/modals/CommentModal';
import type { PostType } from '@/types';

interface SavedPostsGridProps {
  posts: PostType[];
  isLoading?: boolean;
}

export function SavedPostsGrid({
  posts,
  isLoading = false,
}: SavedPostsGridProps) {
  const [selectedPost, setSelectedPost] = useState<PostType | null>(null);
  const [showPostModal, setShowPostModal] = useState(false);

  const handleImageClick = (post: PostType) => {
    setSelectedPost(post);
    setShowPostModal(true);
  };

  const handleCloseModal = () => {
    setShowPostModal(false);
    setSelectedPost(null);
  };

  // ✅ Loading Skeleton (sesuai Figma)
  if (isLoading) {
    return (
      <div className="grid grid-cols-3 gap-2 w-full">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="aspect-square bg-[#181D27] rounded-lg animate-pulse"
          />
        ))}
      </div>
    );
  }

  // ✅ Empty State
  if (!posts || posts.length === 0) {
    return (
      <div className="flex flex-col items-center gap-6 py-16">
        <div className="flex flex-col items-center gap-2 max-w-[453px] text-center">
          <h2 className="text-[#FDFDFD] text-lg font-bold">
            Your story starts here
          </h2>

          <p className="text-[#A4A7AE] text-base">
            Share your first post and let the world see your moments,
            passions, and memories.
          </p>
        </div>

        <Link href="/create-post">
          <button className="px-6 h-12 bg-[#6936F2] text-white font-bold rounded-full hover:opacity-90 transition-opacity">
            Upload Your First Post
          </button>
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* ✅ GRID CONTAINER — FIX UTAMA */}
      <div className="grid grid-cols-3 gap-2 w-full">

        {posts.map((post) => {
          const imageUrl = getPostImageUrl(post.imageUrl);

          return (
            <button
              key={post.id}
              onClick={() => handleImageClick(post)}
              className="group relative aspect-square w-full overflow-hidden rounded-lg bg-black"
            >
              {/* ✅ IMAGE — FIX: object-cover sesuai Figma */}
              <img
                src={imageUrl}
                alt={`Post ${post.id}`}
                className="
                  absolute inset-0
                  w-full h-full
                  object-cover
                  transition-transform duration-200
                  group-hover:scale-105
                "
              />

              {/* Hover overlay */}
              <div className="
                absolute inset-0
                bg-black/0
                group-hover:bg-black/20
                transition-colors
              " />
            </button>
          );
        })}

      </div>

      {/* Modal */}
      {selectedPost && (
        <CommentModal
          isOpen={showPostModal}
          onClose={handleCloseModal}
          post={selectedPost}
        />
      )}
    </>
  );
}