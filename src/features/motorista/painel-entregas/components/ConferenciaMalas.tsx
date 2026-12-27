import { useEffect, useState } from "react";
import { useTextos } from "../../../../shared/utils/i18n/idioma";
import { Alerta } from "../../../../shared/components/Alerta";
import { Icone } from "../../../../shared/components/Icone";
import { LeitorEtiquetaCamera } from "../../../../shared/components/LeitorEtiquetaCamera";
import { consultarDetalhe } from "../services/painelService";
import type { ConferenciaInformada, MalaEmConferencia } from "../types/conferencia";
import { aplicarLeitura, malaResolvida, malasEmConferencia, paraEnviar, pareceEtiqueta } from "../utils/conferenciaEtiqueta";
import { malasParaConferir, totalDeMalas, type MalasDoBdo } from "../utils/malas";
import { guardarMalas, malasGuardadas } from "../utils/malasGuardadas";
import { MalaConferida } from "./MalaConferida";

const ESPERA_MAXIMA_MS = 5000;

/**
 * Item 8 e HU40: as malas da entrega e das caronas, com a conferência da etiqueta de cada uma - na retirada no aeroporto
 * e na entrega. Etiqueta diferente ou sem leitura não bloqueia: pede o motivo. Sem internet usa a cópia guardada no
 * aparelho; sem cópia (ou com sinal tão fraco que o detalhe não chega em {@link ESPERA_MAXIMA_MS}) o quadro não aparece e
 * não bloqueia a etapa: {@code aoMudar(true, [])}.
 */
export function ConferenciaMalas({
  entregaId,
  momento,
  aoMudar,
}: {
  entregaId: string;
  momento: "retirada" | "entrega";
  aoMudar: (liberado: boolean, conferencias: ConferenciaInformada[]) => void;
}) {
  const t = useTextos().motorista.malas;
  const [linhas, setLinhas] = useState<MalasDoBdo[] | null>(null);
  const [malas, setMalas] = useState<MalaEmConferencia[]>([]);
  const [quantidadeConferida, setQuantidadeConferida] = useState(false);
  const [lendo, setLendo] = useState<string | null>(null);
  const [repetida, setRepetida] = useState(false);

  useEffect(() => {
    let ativo = true;
    function mostrar(quadro: MalasDoBdo[] | null) {
      if (!ativo) {
        return;
      }
      // Só a primeira resposta vale: a tardia não pode apagar o que o motorista já conferiu.
      ativo = false;
      if (!quadro) {
        aoMudar(true, []);
        return;
      }
      setLinhas(quadro);
      setMalas(malasEmConferencia(quadro));
      aoMudar(false, []);
    }
    // Rede pendurada não pode travar a retirada nem a entrega.
    const prazo = window.setTimeout(() => mostrar(malasGuardadas(entregaId)), ESPERA_MAXIMA_MS);
    consultarDetalhe(entregaId)
      .then((detalhe) => {
        const quadro = malasParaConferir(detalhe);
        guardarMalas(entregaId, quadro);
        mostrar(quadro);
      })
      .catch(() => mostrar(malasGuardadas(entregaId)))
      .finally(() => window.clearTimeout(prazo));
    return () => {
      ativo = false;
      window.clearTimeout(prazo);
    };
    // Só a entrega define o quadro; aoMudar é o setState de quem usa.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entregaId]);

  if (!linhas) {
    return null;
  }

  const total = totalDeMalas(linhas);
  const titulo = total == null ? t.tituloSemTotal : momento === "retirada" ? t.tituloRetirada(total) : t.tituloEntrega(total);
  const rotulo = momento === "retirada" ? t.conferiRetirada(total) : t.conferiEntrega(total);

  function atualizar(novas: MalaEmConferencia[], conferida: boolean) {
    setMalas(novas);
    setQuantidadeConferida(conferida);
    setRepetida(false);
    // Sem o total no BDO, só o motorista sabe se faltou alguma mala: a confirmação continua.
    aoMudar(novas.every(malaResolvida) && (total != null || conferida), paraEnviar(novas));
  }

  function ler(chave: string, numero: string, origem: "CODIGO_BARRAS" | "DIGITADO") {
    const novas = aplicarLeitura(malas, chave, numero, origem);
    if (novas) {
      atualizar(novas, quantidadeConferida);
    } else {
      setRepetida(true);
    }
  }

  return (
    <div className="cartao" role="group" aria-label={titulo}>
      <p className="destaque mb-0">
        <Icone nome="mala" /> {titulo}
      </p>
      <p className="texto-apoio">{t.explicacaoEtiqueta}</p>
      {repetida && <Alerta tipo="aviso">{t.repetida}</Alerta>}
      <ul className="lista">
        {malas.map((mala, indice) => (
          <MalaConferida
            key={mala.chave}
            mala={mala}
            posicao={indice + 1}
            aoAbrirCamera={() => setLendo(mala.chave)}
            aoDigitar={(numero) => ler(mala.chave, numero, "DIGITADO")}
            aoMudar={(mudanca) =>
              atualizar(
                malas.map((atual) => (atual.chave === mala.chave ? { ...atual, ...mudanca } : atual)),
                quantidadeConferida,
              )
            }
          />
        ))}
      </ul>
      {total == null && (
        <>
          <p className="texto-apoio mb-0">{t.semQuantidade}</p>
          <label className="interruptor">
            <input type="checkbox" checked={quantidadeConferida} onChange={(evento) => atualizar(malas, evento.target.checked)} />
            <span>{rotulo}</span>
          </label>
        </>
      )}
      {lendo && (
        <LeitorEtiquetaCamera
          aceitar={pareceEtiqueta}
          aoLer={(codigo) => {
            setLendo(null);
            ler(lendo, codigo, "CODIGO_BARRAS");
          }}
          aoFechar={() => setLendo(null)}
        />
      )}
    </div>
  );
}
