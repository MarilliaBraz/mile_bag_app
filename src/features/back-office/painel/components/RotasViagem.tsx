import { useState } from "react";
import { Link } from "react-router-dom";
import { MapaBase, type MarcadorMapa } from "../../../../shared/components/MapaBase";
import { Painel } from "../../../../shared/components/Pagina";
import { formatarHora, formatarNumero } from "../../../../shared/utils/formatar";
import { useTextos } from "../../../../shared/utils/i18n/idioma";
import type { RotaAtiva, SituacaoRota } from "../types";
import { DetalheViagem } from "./DetalheViagem";

/** Parado pode ser trânsito (amarelo); sem sinal e desvio pedem ação já (vermelho, a cor de urgência). */
const SELO: Record<SituacaoRota, string> = { NORMAL: "selo-sucesso", PARADO: "selo-aviso", SEM_SINAL: "selo-erro", DESVIO: "selo-erro" };
const TOM: Record<SituacaoRota, NonNullable<MarcadorMapa["tom"]>> = {
  NORMAL: "sucesso",
  PARADO: "aviso",
  SEM_SINAL: "erro",
  DESVIO: "erro",
};
const ORDEM: Record<SituacaoRota, number> = { DESVIO: 0, SEM_SINAL: 1, PARADO: 2, NORMAL: 3 };
/** Centro do Brasil: o mapa abre no país quando há um motorista só. */
const CENTRO_BRASIL = { latitude: -14.2, longitude: -51.9 };

/** Iniciais do motorista no marcador (o nome completo fica no balão e na tabela). */
function iniciais(nome: string | null): string {
  const partes = (nome ?? "").trim().split(/\s+/).filter(Boolean);
  return ((partes[0]?.[0] ?? "?") + (partes.length > 1 ? partes[partes.length - 1][0] : "")).toUpperCase();
}

/**
 * Frente C: todas as viagens em andamento - no mapa, cada motorista na última posição, na cor da situação (C1); na
 * tabela, as que pedem atenção primeiro. "Ver no mapa" abre o caminho completo de uma viagem (C2).
 */
export function RotasViagem({ rotas }: { rotas: RotaAtiva[] }) {
  const t = useTextos().backOffice.painel;
  const [selecionada, setSelecionada] = useState<string | null>(null);
  const ordenadas = [...rotas].sort((a, b) => ORDEM[a.situacao] - ORDEM[b.situacao]);
  const comPosicao = ordenadas.filter((rota) => rota.latitude !== null && rota.longitude !== null);
  const marcadores: MarcadorMapa[] = comPosicao.map((rota) => ({
    posicao: { latitude: rota.latitude as number, longitude: rota.longitude as number },
    rotulo: t.popupMotorista(
      rota.motorista ?? "–",
      rota.numero ?? "–",
      rota.destino ?? "–",
      t.situacoesRota[rota.situacao],
      rota.ultimaPosicao ? formatarHora(rota.ultimaPosicao) : "–",
    ),
    tom: TOM[rota.situacao],
    texto: iniciais(rota.motorista),
  }));
  const rotaSelecionada = ordenadas.find((rota) => rota.entregaId === selecionada) ?? null;
  const km = (valor: number | null) => (valor === null ? "–" : formatarNumero(valor, 1));

  return (
    <Painel titulo={t.rotas} descricao={t.rotasDescricao} className="secao-painel">
      {ordenadas.length === 0 ? (
        <p className="texto-apoio">{t.rotasVazio}</p>
      ) : (
        <div className="pilha">
          {marcadores.length > 0 ? (
            <MapaBase
              // Recria ao mudar o conjunto de motoristas: o mapa volta a enquadrar todos.
              key={comPosicao.map((rota) => rota.trajetoId).join()}
              centro={marcadores[0]?.posicao ?? CENTRO_BRASIL}
              marcadores={marcadores}
              zoom={9}
              altura={360}
              descricao={t.mapaMotoristas}
            />
          ) : (
            <p className="texto-apoio">{t.semPosicaoAinda}</p>
          )}
          <div className="tabela-rolavel">
            <table className="tabela">
              <thead>
                <tr>
                  <th scope="col">{t.colBdo}</th>
                  <th scope="col">{t.colMotorista}</th>
                  <th scope="col">{t.colTrajeto}</th>
                  <th scope="col">{t.colKm}</th>
                  <th scope="col">{t.colUltimaPosicao}</th>
                  <th scope="col">{t.colSituacao}</th>
                  <th scope="col">
                    <span className="visualmente-oculto">{t.colMapa}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {ordenadas.map((rota) => (
                  <tr key={rota.trajetoId}>
                    <th scope="row">
                      <Link to={`/admin/entregas?busca=${encodeURIComponent(rota.numero ?? "")}`}>{rota.numero ?? "–"}</Link>
                    </th>
                    <td>{rota.motorista ?? "–"}</td>
                    <td>
                      {[rota.base ?? t.semBase, rota.destino ?? "–"].join(" → ")}
                      {rota.longa && <span className="selo selo-info">{t.rotaLonga}</span>}
                      {rota.pedagio && <span className="selo">{t.comPedagio(rota.pracas)}</span>}
                      {rota.entregue && <span className="selo">{t.entregueVoltando}</span>}
                    </td>
                    <td>
                      {km(rota.kmPrevistos)} / {km(rota.kmPercorridos)}
                    </td>
                    <td>{rota.ultimaPosicao ? formatarHora(rota.ultimaPosicao) : "–"}</td>
                    <td>
                      <span className={`selo ${SELO[rota.situacao]}`}>{t.situacoesRota[rota.situacao]}</span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="botao fantasma compacto"
                        aria-pressed={selecionada === rota.entregaId}
                        onClick={() => setSelecionada(selecionada === rota.entregaId ? null : rota.entregaId)}
                      >
                        {selecionada === rota.entregaId ? t.fecharMapa : t.verViagemNoMapa}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {rotaSelecionada && (
            <DetalheViagem key={rotaSelecionada.entregaId} rota={rotaSelecionada} aoFechar={() => setSelecionada(null)} />
          )}
        </div>
      )}
    </Painel>
  );
}
