"use client";

import Link from "next/link";
import Image from "next/image";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "@/store";
import { useState, useRef, useEffect } from "react";
import { setCredentials } from "@/store/authSlice";
import { useRouter } from "next/navigation";
import { SearchInput } from "./SearchInput";



export function Navbar() {

  const { user, isAuthenticated } = useSelector(
    (state: RootState) => state.auth
  );

  const dispatch = useDispatch();
  const router = useRouter();

  const [open, setOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  // close when click outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleLogout() {

    localStorage.removeItem("token");

    dispatch(
      setCredentials({
        user: null,
        token: "",
      })
    );

    router.push("/login");
  }

  return (
    <header className="bg-[#0B1120] border-b border-gray-800">

      <div className="max-w-4xl mx-auto flex items-center justify-between px-4 h-14">

        {/* logo */}
        <Link
          href="/feed"
          className="text-white font-bold text-lg"
        >
          Sociality
        </Link>

        <SearchInput />

        {/* right side */}
        <div className="flex items-center gap-4">

          {!isAuthenticated || !user ? (
            <>
              <Link href="/login" className="text-white">
                Login
              </Link>

              <Link
                href="/register"
                className="bg-blue-600 text-white px-3 py-1 rounded"
              >
                Register
              </Link>
            </>
          ) : (

            <div
              className="relative"
              ref={dropdownRef}
            >

              {/* avatar button */}
              <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2"
              >

                {user.avatarUrl ? (
                  <Image
                    src={user.avatarUrl}
                    alt="avatar"
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                ) : (
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white">
                    {user.name?.charAt(0)}
                  </div>
                )}

                <span className="text-white text-sm">
                  {user.name}
                </span>

              </button>

              {/* dropdown */}
              {open && (
                <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-700 rounded shadow-lg">

                  <Link
                    href="/me"
                    className="block px-4 py-2 text-white hover:bg-gray-800"
                    onClick={() => setOpen(false)}
                  >
                    Edit Profile
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-red-400 hover:bg-gray-800"
                  >
                    Logout
                  </button>

                </div>
              )}

            </div>

          )}

        </div>

      </div>

    </header>
  );
}