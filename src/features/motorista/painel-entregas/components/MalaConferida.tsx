import { useId, useState } from "react";
import type { FormEvent } from "react";
import { useTextos } from "../../../../shared/utils/i18n/idioma";
import { Icone } from "../../../../shared/components/Icone";
import type { MalaEmConferencia, MotivoConferencia } from "../types/conferencia";
import { MOTIVOS_DIVERGENTE, MOTIVOS_SEM_LEITURA, normalizarEtiqueta, situacaoDaMala } from "../utils/conferenciaEtiqueta";

const TAMANHO_MAXIMO_ETIQUETA = 20;
const TAMANHO_MAXIMO_COMPLEMENTO = 200;

/** Uma mala do quadro de conferência (HU40): ler, digitar ou dizer por que não foi possível. */
export function MalaConferida({
  mala,
  posicao,
  aoAbrirCamera,
  aoDigitar,
  aoMudar,
}: {
  mala: MalaEmConferencia;
  posicao: number;
  aoAbrirCamera: () => void;
  aoDigitar: (numero: string) => void;
  aoMudar: (mudanca: Partial<MalaEmConferencia>) => void;
}) {
  const t = useTextos().motorista.malas;
  const uid = useId();
  const [digitado, setDigitado] = useState("");
  const situacao = situacaoDaMala(mala);
  const motivos = situacao === "DIVERGENTE" ? MOTIVOS_DIVERGENTE : situacao === "SEM_LEITURA" ? MOTIVOS_SEM_LEITURA : null;
  const recomecar = {
    numeroLido: null,
    origem: "SEM_LEITURA",
    semLeitura: false,
    companhiaConfirmada: false,
    motivo: null,
    complemento: null,
  } as const;

  function conferirDigitado(evento: FormEvent) {
    evento.preventDefault();
    if (normalizarEtiqueta(digitado)) {
      aoDigitar(digitado);
      setDigitado("");
    }
  }

  return (
    <li className="mala-conferencia" aria-label={t.mala(posicao)}>
      <div>
        <strong>{t.mala(posicao)}</strong> · <span className="codigo">{mala.bdoNumero ?? "-"}</span>
        {mala.carona && <span className="texto-apoio"> ({t.carona})</span>}
        <div className="texto-apoio">
          {t.etiqueta}: <span className="codigo">{mala.numeroEsperado ?? t.etiquetaNaoInformada}</span>
        </div>
      </div>

      <div role="status">
        {situacao === "CONFERE" && (
          <span className="selo selo-sucesso">
            <Icone nome="checkCirculo" /> {t.confere}
          </span>
        )}
        {situacao === "BDO_SEM_ETIQUETA" && <span className="selo selo-info">{t.numeroGuardado(mala.numeroLido ?? "")}</span>}
        {situacao === "DIVERGENTE" && (
          <p className="texto-erro mb-0">
            <strong>{t.diferente}</strong> {t.lida}: <span className="codigo">{mala.numeroLido}</span>
          </p>
        )}
        {situacao === "SERIE_IGUAL" && (
          <p className="mb-0">
            {t.serieIgual} <span className="codigo">{mala.numeroLido}</span>
          </p>
        )}
      </div>

      {situacao === "PENDENTE" && (
        <>
          <button type="button" className="bloco" onClick={aoAbrirCamera}>
            <Icone nome="camera" /> {t.lerCodigo}
          </button>
          <form className="mala-digitar" onSubmit={conferirDigitado}>
            <label htmlFor={`${uid}-numero`}>{t.digitarNumero}</label>
            <div className="linha-acoes">
              <input
                id={`${uid}-numero`}
                type="text"
                autoComplete="off"
                autoCapitalize="characters"
                maxLength={TAMANHO_MAXIMO_ETIQUETA}
                value={digitado}
                onChange={(evento) => setDigitado(evento.target.value)}
              />
              <button type="submit" className="secundario" disabled={!normalizarEtiqueta(digitado)}>
                {t.conferir}
              </button>
            </div>
          </form>
          <button type="button" className="fantasma" onClick={() => aoMudar({ ...recomecar, semLeitura: true })}>
            {t.naoConsigoLer}
          </button>
        </>
      )}

      {situacao === "SERIE_IGUAL" && (
        <div className="linha-acoes">
          <button type="button" onClick={() => aoMudar({ companhiaConfirmada: true })}>
            {t.companhiaIgual}
          </button>
          <button type="button" className="secundario" onClick={() => aoMudar({ motivo: "BDO_COM_NUMERO_ERRADO" })}>
            {t.companhiaDiferente}
          </button>
        </div>
      )}

      {motivos && (
        <>
          <div>
            <label htmlFor={`${uid}-motivo`}>{t.motivo}</label>
            <select
              id={`${uid}-motivo`}
              required
              value={mala.motivo ?? ""}
              onChange={(evento) => aoMudar({ motivo: evento.target.value as MotivoConferencia })}
            >
              <option value="" disabled>
                {t.escolhaMotivo}
              </option>
              {motivos.map((motivo) => (
                <option key={motivo} value={motivo}>
                  {t.motivos[motivo]}
                </option>
              ))}
            </select>
          </div>
          {mala.motivo === "OUTRO" && (
            <div>
              <label htmlFor={`${uid}-complemento`}>{t.descrevaMotivo}</label>
              <input
                id={`${uid}-complemento`}
                type="text"
                required
                maxLength={TAMANHO_MAXIMO_COMPLEMENTO}
                value={mala.complemento ?? ""}
                onChange={(evento) => aoMudar({ complemento: evento.target.value })}
              />
            </div>
          )}
          {situacao === "DIVERGENTE" && <p className="texto-apoio mb-0">{t.empresaAvisada}</p>}
        </>
      )}

      {situacao !== "PENDENTE" && (
        <button type="button" className="fantasma" onClick={() => aoMudar(recomecar)}>
          {t.lerDeNovo}
        </button>
      )}
    </li>
  );
}
