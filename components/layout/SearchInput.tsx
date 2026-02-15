"use client";

import { useState } from "react";

export function SearchInput() {
  const [value, setValue] = useState("");

  return (
    <input
      type="text"
      placeholder="Search"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      className="
        hidden md:block
        w-[491px]
        h-[48px]
        px-4
        bg-[#111]
        border border-[#222]
        rounded-full
        text-white
        placeholder-gray-400
        focus:outline-none
        focus:border-gray-500
      "
    />
  );
}