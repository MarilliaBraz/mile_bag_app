import type { MalasDoBdo } from "./malas";

/**
 * HU40: cópia das malas (números de BDO e etiquetas, sem dados do passageiro) das últimas entregas abertas, para conferir
 * a etiqueta também sem internet. Sem armazenamento no aparelho, a conferência só não aparece offline.
 */
const CHAVE = "milebag.malas-conferencia";
const MAXIMO_ENTREGAS = 20;

type Guardadas = [entregaId: string, linhas: MalasDoBdo[]][];

function ler(): Guardadas {
  try {
    const valor: unknown = JSON.parse(localStorage.getItem(CHAVE) ?? "[]");
    return Array.isArray(valor) ? (valor as Guardadas) : [];
  } catch {
    return [];
  }
}

export function guardarMalas(entregaId: string, linhas: MalasDoBdo[]): void {
  try {
    const outras = ler().filter(([id]) => id !== entregaId);
    localStorage.setItem(CHAVE, JSON.stringify([[entregaId, linhas], ...outras].slice(0, MAXIMO_ENTREGAS)));
  } catch {
    // Armazenamento cheio ou bloqueado: a conferência continua funcionando com internet.
  }
}

export function malasGuardadas(entregaId: string): MalasDoBdo[] | null {
  return ler().find(([id]) => id === entregaId)?.[1] ?? null;
}
