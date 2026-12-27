import type { ConferenciaInformada, MalaEmConferencia, MotivoConferencia } from "../types/conferencia";
import type { MalasDoBdo } from "./malas";

/** RD26: a mesma regra de ComparadorEtiqueta (mile_bag_api), para avisar sem internet. O que vale é o resultado da API. */
export type Comparacao = "IGUAL" | "SERIE_IGUAL" | "DIFERENTE";

const DEZ_DIGITOS = /^[0-9]{10}$/;
const COMPANHIA_E_SERIE = /^([A-Z]{2}|[A-Z][0-9]|[0-9][A-Z])[0-9]{6}$/;
const DIGITOS_DA_SERIE = 6;

export const MOTIVOS_DIVERGENTE: MotivoConferencia[] = ["ETIQUETA_REENVIO", "BDO_COM_NUMERO_ERRADO", "OUTRO"];
export const MOTIVOS_SEM_LEITURA: MotivoConferencia[] = ["SEM_ETIQUETA", "ETIQUETA_ILEGIVEL", "OUTRO"];

export function normalizarEtiqueta(numero: string | null | undefined): string {
  return (numero ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export function compararEtiquetas(esperado: string | null, lido: string | null): Comparacao {
  const a = normalizarEtiqueta(esperado);
  const b = normalizarEtiqueta(lido);
  if (!a || !b) {
    return "DIFERENTE";
  }
  if (a === b) {
    return "IGUAL";
  }
  const formasDiferentes = (COMPANHIA_E_SERIE.test(a) && DEZ_DIGITOS.test(b)) || (DEZ_DIGITOS.test(a) && COMPANHIA_E_SERIE.test(b));
  return formasDiferentes && a.slice(-DIGITOS_DA_SERIE) === b.slice(-DIGITOS_DA_SERIE) ? "SERIE_IGUAL" : "DIFERENTE";
}

/** O BDO guarda várias etiquetas separadas por vírgula. */
export function etiquetasDoBdo(texto: string | null | undefined): string[] {
  return (texto ?? "")
    .split(/[,;]/)
    .map((etiqueta) => etiqueta.trim())
    .filter((etiqueta) => normalizarEtiqueta(etiqueta) !== "");
}

/** O código lido pela câmera é de uma etiqueta de bagagem (10 dígitos, companhia + série ou o QR do código SID)? */
export function pareceEtiqueta(codigo: string): boolean {
  const numero = normalizarEtiqueta(codigo);
  return DEZ_DIGITOS.test(numero) || COMPANHIA_E_SERIE.test(numero) || /^SID[A-Z]{3}[0-9]{10}$/.test(numero);
}

/** Uma linha por mala: as etiquetas do BDO e, se ele informa mais malas do que etiquetas, malas sem número esperado. */
export function malasEmConferencia(linhas: MalasDoBdo[]): MalaEmConferencia[] {
  return linhas.flatMap((linha, bdo) => {
    const etiquetas = etiquetasDoBdo(linha.etiquetas);
    const total = Math.max(linha.quantidade ?? 0, etiquetas.length, 1);
    return Array.from({ length: total }, (_, mala) => ({
      chave: `${bdo}-${mala}`,
      caronaId: linha.caronaId ?? null,
      bdoNumero: linha.bdoNumero,
      carona: linha.carona,
      numeroEsperado: etiquetas[mala] ?? null,
      numeroLido: null,
      origem: "SEM_LEITURA" as const,
      companhiaConfirmada: false,
      motivo: null,
      complemento: null,
      semLeitura: false,
    }));
  });
}

export type SituacaoMala = "PENDENTE" | "CONFERE" | "SERIE_IGUAL" | "DIVERGENTE" | "BDO_SEM_ETIQUETA" | "SEM_LEITURA";

export function situacaoDaMala(mala: MalaEmConferencia): SituacaoMala {
  if (!mala.numeroLido) {
    return mala.semLeitura ? "SEM_LEITURA" : "PENDENTE";
  }
  if (!mala.numeroEsperado) {
    return "BDO_SEM_ETIQUETA";
  }
  const comparacao = compararEtiquetas(mala.numeroEsperado, mala.numeroLido);
  if (comparacao === "IGUAL" || (comparacao === "SERIE_IGUAL" && mala.companhiaConfirmada)) {
    return "CONFERE";
  }
  return comparacao === "SERIE_IGUAL" && !mala.motivo ? "SERIE_IGUAL" : "DIVERGENTE";
}

/** A mala não prende mais a etapa: conferiu, ou tem o motivo (com a descrição, se for "outro"). */
export function malaResolvida(mala: MalaEmConferencia): boolean {
  const situacao = situacaoDaMala(mala);
  if (situacao === "CONFERE" || situacao === "BDO_SEM_ETIQUETA") {
    return true;
  }
  if (situacao === "PENDENTE" || situacao === "SERIE_IGUAL") {
    return false;
  }
  return mala.motivo !== null && (mala.motivo !== "OUTRO" || !!mala.complemento?.trim());
}

/**
 * Aplica um número lido. Com várias malas, o motorista pode ler qualquer uma: o número vai para a mala que o espera;
 * só se nenhuma espera fica na mala escolhida. Devolve nulo se a etiqueta já foi usada em outra mala.
 */
export function aplicarLeitura(
  malas: MalaEmConferencia[],
  chave: string,
  numero: string,
  origem: "CODIGO_BARRAS" | "DIGITADO",
): MalaEmConferencia[] | null {
  const lido = normalizarEtiqueta(numero);
  if (malas.some((mala) => mala.chave !== chave && normalizarEtiqueta(mala.numeroLido) === lido)) {
    return null;
  }
  const espera = (mala: MalaEmConferencia) => compararEtiquetas(mala.numeroEsperado, lido) === "IGUAL";
  const escolhida = malas.find((mala) => mala.chave === chave);
  const dona = escolhida && espera(escolhida) ? escolhida : (malas.find((mala) => !mala.numeroLido && espera(mala)) ?? escolhida);
  return malas.map((mala) =>
    mala.chave === dona?.chave
      ? { ...mala, numeroLido: lido, origem, semLeitura: false, companhiaConfirmada: false, motivo: null, complemento: null }
      : mala,
  );
}

/** O que vai para a API: sem os campos que só a tela usa. */
export function paraEnviar(malas: MalaEmConferencia[]): ConferenciaInformada[] {
  return malas.map(({ caronaId, numeroEsperado, numeroLido, origem, companhiaConfirmada, motivo, complemento }) => ({
    caronaId,
    numeroEsperado,
    numeroLido,
    origem,
    companhiaConfirmada,
    motivo,
    complemento: complemento?.trim() || null,
  }));
}
