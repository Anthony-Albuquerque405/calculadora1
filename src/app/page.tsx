"use client";
import { useState, useEffect } from "react";
import Cal from "@/components/Cal";
import DarkMod from "@/components/DarkMod";

export default function Home() {
  const [showBanner, setShowBanner] = useState(true);

  useEffect(() => {
    // Faz o banner sumir após 3 segundos
    const timer = setTimeout(() => {
      setShowBanner(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen dark:bg-gray-900">
      {showBanner ? (
        <div className="w-full min-h-screen bg-[url('/img/inicio1.avif')] bg-cover bg-center text-white p-10 rounded-lg shadow-lg mb-8">
          <h1 className="text-3xl text-center font-bold text-white animate-bounce">
            Bem-vindo!
          </h1>
          <p className="mt-50 text-shadow-lg text-white animate-pulse">
            A calculadora será carregada em instantes...
          </p>
        </div>
      ) : (
        <>
          <Cal />
          <DarkMod />
        </>
      )}
    </div>
  );
}
