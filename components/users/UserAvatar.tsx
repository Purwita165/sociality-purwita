"use client";

import Image from "next/image";
import type { UserType } from "@/types";

interface UserAvatarProps {
  user: UserType;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export function UserAvatar({
  user,
  size = "md",
  className = "",
}: UserAvatarProps) {
  // =========================
  // SIZE CLASS
  // =========================

  const sizeClass =
    size === "sm"
      ? "w-6 h-6"
      : size === "lg"
        ? "w-12 h-12"
        : size === "xl"
          ? "w-16 h-16"
          : "w-8 h-8";

  // =========================
  // AVATAR URL (SAFE)
  // =========================

  const avatarUrl = user?.avatarUrl || null;

  // =========================
  // INITIAL
  // =========================

  const initial =
    user?.name?.charAt(0)?.toUpperCase() ||
    user?.username?.charAt(0)?.toUpperCase() ||
    "U";

  // =========================
  // RENDER
  // =========================

  return (
    <div
      className={`${sizeClass} ${className} rounded-full overflow-hidden bg-[#6936F2] flex items-center justify-center select-none`}
    >
      {avatarUrl ? (
        <Image
          src={avatarUrl}
          alt="avatar"
          width={100}
          height={100}
          className="w-full h-full object-cover"
        />
      ) : (
        <span className="text-white font-bold">{initial}</span>
      )}
    </div>
  );
}
