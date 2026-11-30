import { useCallback, useState } from "react";
import { bancoLocal } from "../../../../shared/services/db";
import { useIntervaloEmPrimeiroPlano } from "../../../../shared/hooks/useIntervaloEmPrimeiroPlano";
import { consultarCaminho } from "../services/viagemService";
import type { Coordenada } from "../types";

/** O GPS grava um ponto a cada 15 s: redesenhar a cada 30 s basta e não pesa na bateria. */
const INTERVALO_MS = 30_000;

type PontoComHora = Coordenada & { dataHora: string };

async function pontosGuardadosNoAparelho(entregaId: string): Promise<PontoComHora[]> {
  try {
    const guardados = await bancoLocal.pontosCaminho.filter((p) => p.entregaId === entregaId).toArray();
    return guardados.map(({ latitude, longitude, dataHora }) => ({ latitude, longitude, dataHora }));
  } catch {
    return [];
  }
}

/**
 * Frente B1: caminho já percorrido na viagem, para desenhar no mapa do motorista. Junta os pontos que a API já
 * confirmou com os que ainda estão guardados no aparelho (sem internet ou esperando o próximo envio): o desenho
 * acompanha o motorista mesmo offline. Só consulta com a viagem em andamento e o app visível.
 */
export function useCaminhoViagem(entregaId: string, ativo: boolean): Coordenada[] {
  const [caminho, setCaminho] = useState<Coordenada[]>([]);

  const atualizar = useCallback(async () => {
    if (!entregaId) {
      return;
    }
    const [doServidor, doAparelho] = await Promise.all([
      consultarCaminho(entregaId)
        .then((resposta) => resposta.pontos)
        .catch(() => [] as PontoComHora[]),
      pontosGuardadosNoAparelho(entregaId),
    ]);
    const pontos = [...doServidor, ...doAparelho].sort((a, b) => Date.parse(a.dataHora) - Date.parse(b.dataHora));
    // Sem nenhum ponto (ex.: falha de rede e nada guardado), mantém o último desenho em vez de apagá-lo.
    if (pontos.length > 0) {
      setCaminho(pontos.map(({ latitude, longitude }) => ({ latitude, longitude })));
    }
  }, [entregaId]);

  useIntervaloEmPrimeiroPlano(() => void atualizar(), INTERVALO_MS, ativo && !!entregaId);
  return ativo ? caminho : [];
}
