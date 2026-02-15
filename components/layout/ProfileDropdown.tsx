'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { UserAvatar } from '@/components/users/UserAvatar';
import { LogOut, User, Settings } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import type { UserType } from '@/types';

interface ProfileDropdownProps {
  user: UserType;
}

export function ProfileDropdown({ user }: ProfileDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { logout } = useAuth();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () =>
      document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      
      {/* Avatar Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 hover:opacity-80"
      >
        <UserAvatar user={user} size="sm" />
        <span className="text-white text-sm hidden md:block">
          {user.name}
        </span>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-52 bg-[#0A0D12] border border-[#181D27] rounded-xl shadow-lg z-[9999]">
          
          {/* View Profile */}
          <Link
            href="/me"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-[#181D27]"
          >
            <User size={16} />
            View Profile
          </Link>

          {/* Settings */}
          <Link
            href="/settings"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-[#181D27]"
          >
            <Settings size={16} />
            Settings
          </Link>

          {/* Divider */}
          <div className="border-t border-[#181D27]" />

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 text-sm w-full text-left text-red-400 hover:bg-[#181D27]"
          >
            <LogOut size={16} />
            Logout
          </button>

        </div>
      )}
    </div>
  );
}