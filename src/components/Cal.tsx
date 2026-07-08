"use client";
import { DrawerIndentBackground, Input } from "@base-ui/react";
import {
  Somar,
  Subtrair,
  Multiplicar,
  Dividir,
  Porcentagem,
  RaizQuadrada,
} from "@/lib/utils";
import { useState } from "react";

export default function Cal() {
  const [n1, setN1] = useState<number>();
  const [n2, setN2] = useState<number>();
  const [resultado, setResultado] = useState<number | string>("");

  // style={{ backgroundImage: 'url("/img/claro.jpg")' }}
  // dark:bg-gray-800

  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen
     dark:bg-gray-900"
    >
      <form
        className="flex flex-col gap-6 items-center p-6 h-auto w-80 border-2 border-gray-300 rounded-lg shadow-lg bg-[url('/img/claro.jpg')] bg-cover bg-top dark:bg-[url('/img/dark.jpg')] dark:bg-center"
        onSubmit={(e) => e.preventDefault()}
      >
        {/* Primeiro campo */}
        <div className="w-full">
          <Input
            type="number"
            placeholder="Digite um número"
            className="w-full px-3 py-2 border-2 border-red-500 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400 dark:text-gray-900"
            onChange={(e) =>
              setN1(e.target ? Number(e.target.value) : undefined)
            }
            value={n1 ?? ""}
          />
        </div>

        {/* Segundo campo */}
        <div className="w-full">
          <Input
            type="number"
            placeholder="Digite outro número"
            className="w-full px-3 py-2 border-2 border-blue-500 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 dark:text-gray-900"
            onChange={(e) =>
              setN2(e.target ? Number(e.target.value) : undefined)
            }
            value={n2 ?? ""}
          />
        </div>

        {/* Botões de operação */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setResultado(Somar(n1!, n2!))}
            className="px-3 py-2 bg-green-500 text-white rounded hover:bg-green-600 dark:bg-green-700 dark:hover:bg-green-800 dark:text-gray-900"
          >
            Somar
          </button>
          <button
            type="button"
            onClick={() => setResultado(Subtrair(n1!, n2!))}
            className="px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 dark:bg-red-700 dark:hover:bg-red-800 dark:text-gray-900"
          >
            Subtrair
          </button>
          <button
            type="button"
            onClick={() => setResultado(Multiplicar(n1!, n2!))}
            className="px-3 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 dark:bg-purple-700 dark:hover:bg-purple-800 dark:text-gray-900"
          >
            Multiplicar
          </button>
          <button
            type="button"
            onClick={() => setResultado(Dividir(n1!, n2!))}
            className="px-3 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 dark:bg-yellow-700 dark:hover:bg-yellow-800 dark:text-gray-900"
          >
            Divisão
          </button>
          <button
            type="button"
            onClick={() => setResultado(Porcentagem(n1!, n2!))}
            className="px-3 py-2 bg-pink-500 text-white rounded hover:bg-pink-600 dark:bg-pink-700 dark:hover:bg-pink-800 dark:text-gray-900"
          >
            Porcentagem
          </button>
          <button
            type="button"
            onClick={() => setResultado(RaizQuadrada(n1!))}
            className="px-3 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 dark:bg-indigo-700 dark:hover:bg-indigo-800 dark:text-gray-900"
          >
            Raiz Quadrada
          </button>
        </div>
      </form>

      {/* Resultado */}
      <div className="mt-4 text-lg font-semibold px-4 py-3  text-gray-700">
        <p>
          Resultado:{" "}
          <span className="text-blue-600 dark:text-blue-400">
            {resultado.toLocaleString()}
          </span>
        </p>
      </div>
    </div>
  );
}
