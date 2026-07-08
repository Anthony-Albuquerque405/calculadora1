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
    <div className="fixed bottom-4 right-5 z-20">
      <span className="absolute inset-0 inline-flex bg-red-300 animate-ping rounded-full opacity-30 dark:bg-purple-300" />
      <button
        className="relative z-10 px-3 py-2  text-white rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
        onClick={toggleDarkMode}
      >
        {dark ? (
          <img
            src="/img/botton_white"
            alt="Escuro"
            className="w-10 border-none"
          />
        ) : (
          <img
            src="/img/botton_dark.jpg"
            alt="Claro"
            className="w-10 border-none animate-spin"
          />
        )}
      </button>
    </div>
  );
}
