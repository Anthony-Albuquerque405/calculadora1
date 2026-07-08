import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Somar(a: number, b: number) {
  return a + b;
}

export function Subtrair(a: number, b: number) {
  return a - b;
}

export function Multiplicar(a: number, b: number) {
  return a * b;
}

export function Dividir(a: number, b: number): number | string {
  if (b === 0) {
    return "Divisão impossível por Zero";
  }

  return a / b;
}

export function Porcentagem(a: number, b: number): number | string {
  if (a === 0) {
    return "Porcentagem impossível por Zero";
  }
  return ((b / a) * 100).toFixed(2) + "%";
}

export function RaizQuadrada(a: number): number | string {
  if (a < 0) {
    return "Raiz quadrada de número negativo não é possível";
  }
  return Math.sqrt(a);
}
