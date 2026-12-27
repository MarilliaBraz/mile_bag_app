import type { ItemPainelDetalhe } from "../types";

/** As malas de um BDO: quantas são (nulo se não informa), as etiquetas e se viaja como carona. */
export type MalasDoBdo = {
  bdoNumero: string | null;
  quantidade: number | null;
  carona: boolean;
  /** HU40: como no BDO, separadas por vírgula. */
  etiquetas: string | null;
  caronaId: string | null;
};

/** Item 8: as malas da entrega e das caronas. */
export function malasParaConferir(entrega: ItemPainelDetalhe): MalasDoBdo[] {
  return [
    {
      bdoNumero: entrega.bdoNumero,
      quantidade: entrega.quantidadeMalas ?? null,
      carona: false,
      etiquetas: entrega.etiquetaBagagem,
      caronaId: null,
    },
    ...entrega.bagagensCarona.map((carona) => ({
      bdoNumero: carona.bdoNumero ?? null,
      quantidade: carona.quantidadeMalas ?? null,
      carona: true,
      etiquetas: carona.etiquetaBagagem,
      caronaId: carona.id,
    })),
  ];
}

/** O total de malas, quando todos os BDOs informam a quantidade. */
export function totalDeMalas(linhas: MalasDoBdo[]): number | null {
  return linhas.every((linha) => linha.quantidade != null) ? linhas.reduce((soma, linha) => soma + (linha.quantidade ?? 0), 0) : null;
}
