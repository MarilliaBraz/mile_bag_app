/** Faixa aceita pela API para o peso opcional da bagagem sem etiqueta (kg, uma casa decimal). */
export const PESO_MINIMO_KG = 0.1;
export const PESO_MAXIMO_KG = 99.9;

/**
 * Lê o peso digitado ("23,5" ou "23.5"). Vazio é válido e vira undefined (o campo é opcional);
 * texto que não é número ou fora da faixa vira null, para a tela avisar.
 */
export function lerPesoKg(texto: string): number | undefined | null {
  const limpo = texto.trim().replace(",", ".");
  if (limpo === "") {
    return undefined;
  }
  if (!/^\d{1,2}(\.\d)?$/.test(limpo)) {
    return null;
  }
  const valor = Number(limpo);
  return valor >= PESO_MINIMO_KG && valor <= PESO_MAXIMO_KG ? valor : null;
}
