import { useCallback, useState } from "react";
import { Polyline } from "react-leaflet";
import { Alerta, Carregando } from "../../../../shared/components/Alerta";
import { Icone } from "../../../../shared/components/Icone";
import { MapaBase, type MarcadorMapa } from "../../../../shared/components/MapaBase";
import { useIntervaloEmPrimeiroPlano } from "../../../../shared/hooks/useIntervaloEmPrimeiroPlano";
import { formatarHora } from "../../../../shared/utils/formatar";
import { useTextos } from "../../../../shared/utils/i18n/idioma";
import { consultarCaminho } from "../../../motorista/rota/services/viagemService";
import type { CaminhoViagem } from "../../../motorista/rota/types";
import type { RotaAtiva } from "../types";

/** O painel já se atualiza a cada 30 s: o detalhe acompanha o mesmo ritmo. */
const INTERVALO_MS = 30_000;

/**
 * Frente C2: o caminho completo de uma viagem em andamento - o trajeto percorrido, onde o motorista está agora e o
 * endereço de entrega. Os dados vêm do mesmo caminho que o motorista vê no app (GET .../viagem/caminho).
 */
export function DetalheViagem({ rota, aoFechar }: { rota: RotaAtiva; aoFechar: () => void }) {
  const t = useTextos().backOffice.painel;
  const [caminho, setCaminho] = useState<CaminhoViagem | null>(null);
  const [falhou, setFalhou] = useState(false);

  const atualizar = useCallback(() => {
    consultarCaminho(rota.entregaId)
      .then((resposta) => {
        setCaminho(resposta);
        setFalhou(false);
      })
      .catch(() => setFalhou(true));
  }, [rota.entregaId]);
  useIntervaloEmPrimeiroPlano(atualizar, INTERVALO_MS);

  const atual = caminho?.pontos.at(-1);
  const marcadores: MarcadorMapa[] = [
    ...(atual ? [{ posicao: atual, rotulo: t.motoristaAgora(rota.motorista ?? "–", formatarHora(atual.dataHora)), destaque: true }] : []),
    ...(caminho?.destino ? [{ posicao: caminho.destino, rotulo: t.destinoEntrega(rota.destino ?? "–") }] : []),
  ];

  return (
    <section className="cartao pilha" aria-label={t.detalheViagem(rota.numero ?? "–")}>
      <div className="cabecalho-detalhe-viagem">
        <h3 className="mb-0">{t.detalheViagem(rota.numero ?? "–")}</h3>
        <button type="button" className="botao fantasma compacto" onClick={aoFechar}>
          {t.fecharMapa}
        </button>
      </div>
      {falhou && <Alerta tipo="aviso">{t.falhaCaminho}</Alerta>}
      {!caminho && !falhou && <Carregando texto={t.carregandoCaminho} />}
      {caminho && marcadores.length === 0 && <p className="texto-apoio">{t.semPosicaoAinda}</p>}
      {caminho && marcadores.length > 0 && (
        <>
          <MapaBase
            // Enquadra de novo quando aparece a primeira posição ou o destino.
            key={marcadores.length}
            centro={marcadores[0].posicao}
            marcadores={marcadores}
            altura={360}
            descricao={t.mapaViagem(rota.motorista ?? "–")}
          >
            {caminho.pontos.length > 1 && (
              <Polyline positions={caminho.pontos.map((p) => [p.latitude, p.longitude])} className="tracado-percorrido" />
            )}
          </MapaBase>
          <p className="legenda-mapa texto-apoio">
            <span>
              <span className="legenda-linha legenda-linha-percorrido" aria-hidden="true" /> {t.caminhoPercorrido}
            </span>
            <span>
              <span className="legenda-ponto" aria-hidden="true" /> {t.ondeEstaAgora}
            </span>
            <span>
              <Icone nome="pino" /> {t.enderecoEntrega}
            </span>
          </p>
        </>
      )}
    </section>
  );
}
