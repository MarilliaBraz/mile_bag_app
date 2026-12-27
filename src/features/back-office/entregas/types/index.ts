import type { EntregaStatus } from "../../../motorista/painel-entregas/types";

/**
 * Espelha com.marillia.milebag.business.rastreabilidade.model.EntregaGestaoResponse (V46). V47: também o BDO que
 * ninguém assumiu - `entregaId` nulo e status AGUARDANDO_ATRIBUICAO -, para a empresa poder cancelá-lo.
 */
export type EntregaGestao = {
  entregaId: string | null;
  bdoId: string;
  /** O BDO viaja junto de outra entrega (bagagem carona). */
  bagagemCarona: boolean;
  status: EntregaStatus;
  bdoNumero: string | null;
  passageiroNome: string | null;
  endereco: string | null;
  motoristaNome: string | null;
  atualizadoEm: string;
  /** V51: o motorista corrigiu alguma etapa (selo "Corrigida"; o detalhe está no histórico). */
  corrigida: boolean;
  /** V52: código IATA da base do BDO (quem pode assumir). */
  baseCodigo: string | null;
  /** Item 8: números dos outros BDOs em aberto que vão para o mesmo endereço. Ausente em respostas antigas. */
  mesmoEnderecoQue?: string[];
  /** V60: dia em que a empresa pagou a entrega ao motorista (só vem na busca pelo número; a paga sai da lista). */
  pagoEm?: string | null;
  /** HU40: alguma etiqueta lida não é a do BDO (o detalhe está no histórico). Ausente em respostas antigas. */
  etiquetaDivergente?: boolean;
};

export type TipoEventoRastreabilidade =
  | "BDO_RECEBIDO"
  | "BAGAGEM_RETIRADA"
  | "VIAGEM_INICIADA"
  | "OCORRENCIA"
  | "DISPENSA_SEM_BAGAGEM"
  | "DISPENSA_COM_BAGAGEM"
  | "ENTREGUE"
  | "CANCELADO"
  /** V50: segunda via enviada por e-mail; `descricao` é o endereço de destino. */
  | "SEGUNDA_VIA_ENVIADA"
  /** V51: etapa corrigida pelo motorista; `descricao` é a etapa (FOTO_PORTA...), `detalhe` o motivo, antes e depois. */
  | "CORRECAO"
  /** V52: a empresa trocou a base do BDO; `descricao` "GYN -> BSB", `detalhe` o motivo. */
  | "BASE_ALTERADA"
  /** V59: a empresa corrigiu os dados do passageiro; `descricao` "Endereco: antes -> depois; ...", `detalhe` o motivo. */
  | "DADOS_ALTERADOS"
  /** HU40: etiqueta de uma mala conferida; `descricao` é o momento e o resultado (RETIRADA_CONFERE...). */
  | "ETIQUETA_CONFERIDA";

/** Espelha EventoRastreabilidade: um fato da vida da mala, na ordem em que aconteceu. */
export type EventoRastreabilidade = {
  tipo: TipoEventoRastreabilidade;
  dataHora: string | null;
  motoristaNome: string | null;
  descricao: string | null;
  detalhe: string | null;
};

/** Espelha HistoricoEntregaResponse. */
export type HistoricoEntrega = {
  entrega: EntregaGestao;
  eventos: EventoRastreabilidade[];
  /** Item 9: km de cada viagem encerrada. Ausente em respostas antigas. */
  quilometragem?: KmViagem[];
};

/** Espelha KmViagemResponse (item 9): calculado x percorrido (GPS, só a ida) x pago. */
export type KmViagem = {
  dataInicio: string;
  motoristaNome: string | null;
  kmIdaCalculado: number | null;
  kmVoltaCalculado: number | null;
  kmPercorrido: number | null;
  kmIdaPago: number | null;
  kmVoltaPago: number | null;
  usouPercorrido: boolean;
  valorFixo: boolean;
};

/** Espelha FotoGestaoResponse (V48): o arquivo vem de .../fotos/{id}. */
export type FotoEntrega = {
  id: string;
  tipo: "RETIRADA" | "AVARIA_RETIRADA" | "PORTA" | "AVARIA_ENTREGA" | "BDO_ASSINADO";
  dataHora: string;
  /** V51: trocada por uma correção - continua guardada para auditoria. */
  substituida: boolean;
};
