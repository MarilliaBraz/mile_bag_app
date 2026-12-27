/** Espelha com.marillia.milebag.business.conferencia.model.MotivoConferencia (só os que o motorista escolhe). */
export type MotivoConferencia = "ETIQUETA_REENVIO" | "BDO_COM_NUMERO_ERRADO" | "SEM_ETIQUETA" | "ETIQUETA_ILEGIVEL" | "OUTRO";

export type OrigemConferencia = "CODIGO_BARRAS" | "DIGITADO" | "SEM_LEITURA";

/** Espelha ConferenciaInformada (HU40): vai com a retirada e com o comprovante, também pela fila offline. */
export type ConferenciaInformada = {
  caronaId: string | null;
  numeroEsperado: string | null;
  numeroLido: string | null;
  origem: OrigemConferencia;
  companhiaConfirmada: boolean;
  motivo: MotivoConferencia | null;
  complemento: string | null;
};

/** Uma mala do quadro de conferência na tela. */
export type MalaEmConferencia = ConferenciaInformada & {
  chave: string;
  bdoNumero: string | null;
  carona: boolean;
  /** O motorista disse que não consegue ler a etiqueta. */
  semLeitura: boolean;
};
