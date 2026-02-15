"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function SettingsPage() {
  const router = useRouter();

  return (
    <div className="w-full bg-black min-h-screen text-white">

      {/* Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-black border-b border-[#181D27]">
        <div className="flex items-center px-4 h-16">

          <button
            onClick={() => router.back()}
            className="w-8 h-8 flex items-center justify-center hover:bg-[#181D27] rounded-full"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>

          <h1 className="ml-4 font-semibold text-lg">
            Settings
          </h1>

        </div>
      </div>

      {/* Content */}
      <div className="pt-20 px-4">
        Settings content here
      </div>

    </div>
  );
}