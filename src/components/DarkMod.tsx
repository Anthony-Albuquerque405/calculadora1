"use client";

import { useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function DarkMod() {
  const [dark, setDark] = useState(false);

  const toggleDarkMode = () => {
    setDark(!dark);

    if (dark) {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  };
  return (
    <div className="fixed bottom-4 right-5 z-40">
      <span className="absolute inset-0 inline-flex bg-blue-300 animate-ping rounded-full opacity-30 dark:bg-amber-300" />
      <button
        className="relative z-10 px-3 py-2  text-white rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
        onClick={toggleDarkMode}
      >
        {dark ? (
          <Sun className="text-yellow-300 animate-pulse" />
        ) : (
          <Moon className="text-blue-400 animate-pulse" />
        )}
      </button>
    </div>
  );
}
