import { useEffect, useSyncExternalStore } from "react";
import { assinarPreferencias, obterPreferencias } from "../../../shared/utils/preferencias";
import { Navigate, useLocation } from "react-router-dom";
import { obterPapel, obterToken, rotaInicialDo, tokenExpirado } from "../../../shared/services/authStorage";
import "../institucional.css";
import "../cartoes-alinhados.css";
import "../tema-claro.css";
import { CabecalhoInstitucional } from "./CabecalhoInstitucional";
import { JornadaDaMala } from "./JornadaDaMala";
import { RodapeInstitucional } from "./RodapeInstitucional";
import { SecaoComoComecar } from "./SecaoComoComecar";
import { SecaoDemonstracao } from "./SecaoDemonstracao";
import { SecaoDiferenciais } from "./SecaoDiferenciais";
import { SecaoPaineis } from "./SecaoPaineis";
import { SecaoProblema } from "./SecaoProblema";
import { SecaoPublicos } from "./SecaoPublicos";
import { SecaoTopo } from "./SecaoTopo";

/**
 * A página nasce escura, nas cores da marca, inclusive no tema "automático" (decisão de 2026-11-30). Fica clara só
 * quando a pessoa escolhe o tema claro ou liga o alto contraste (tema-claro.css).
 */
function classeDoTema(tema: string, contraste: boolean): string {
  if (contraste) {
    return "inst inst-claro inst-contraste";
  }
  return tema === "claro" ? "inst inst-claro" : "inst";
}

/**
 * Página inicial pública (HU38, RF31): apresenta o Milebag a empresas de entrega e companhias aéreas e leva ao pedido
 * de demonstração. Quem já tem sessão válida vai direto para a sua área.
 */
export function PaginaInstitucional() {
  const papel = obterPapel();
  const logado = Boolean(obterToken() && !tokenExpirado() && papel);
  const { hash } = useLocation();
  const { tema, contraste } = useSyncExternalStore(assinarPreferencias, obterPreferencias);

  // A página chega num pedaço carregado depois: um link com âncora (/#demonstracao) só acha a seção agora.
  useEffect(() => {
    if (!logado && hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash, logado]);

  if (logado) {
    return <Navigate to={rotaInicialDo(papel)} replace />;
  }

  return (
    <div className={classeDoTema(tema, contraste)}>
      <CabecalhoInstitucional />
      <main>
        <SecaoTopo />
        <SecaoProblema />
        <JornadaDaMala />
        <SecaoPublicos />
        <SecaoPaineis />
        <SecaoDiferenciais />
        <SecaoComoComecar />
        <SecaoDemonstracao />
      </main>
      <RodapeInstitucional />
    </div>
  );
}
