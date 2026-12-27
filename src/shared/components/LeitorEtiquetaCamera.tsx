import { useEffect, useId, useRef, useState } from "react";
import { useTextos } from "../utils/i18n/idioma";
import { Alerta, Carregando } from "./Alerta";

const INTERVALO_MS = 150;
const LARGURA_MAXIMA = 1280;

/**
 * Câmera que lê o código de barras da etiqueta (HU40). Só aceita um código depois de lê-lo igual duas vezes seguidas, e
 * tenta o quadro em pé e de lado (a etiqueta costuma ficar enrolada na alça). Monte só enquanto estiver aberta.
 */
export function LeitorEtiquetaCamera({
  aceitar,
  aoLer,
  aoFechar,
}: {
  /** Filtra o que não é etiqueta (ex.: QR code de propaganda). */
  aceitar: (codigo: string) => boolean;
  aoLer: (codigo: string) => void;
  aoFechar: () => void;
}) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const uid = useId();
  const textos = useTextos();
  const t = textos.motorista.malas.camera;
  const [estado, setEstado] = useState<"abrindo" | "lendo" | "falhou">("abrindo");
  // O efeito da câmera roda uma vez; as funções de quem usa podem mudar a cada desenho.
  const retornos = useRef({ aceitar, aoLer });
  useEffect(() => {
    retornos.current = { aceitar, aoLer };
  });

  useEffect(() => {
    dialogo.current?.showModal();
    let ativo = true;
    let fluxo: MediaStream | null = null;
    let espera: number | undefined;

    async function iniciar() {
      try {
        const [leitor, camera] = await Promise.all([
          import("../utils/leitorCodigoBarras"),
          navigator.mediaDevices
            .getUserMedia({ audio: false, video: { facingMode: "environment", width: { ideal: 1920 } } })
            .then((obtido) => {
              // Fechou enquanto o navegador pedia permissão: não deixa a câmera ligada.
              if (!ativo) {
                obtido.getTracks().forEach((faixa) => faixa.stop());
              }
              fluxo = obtido;
              return obtido;
            }),
        ]);
        const tela = video.current;
        if (!ativo || !tela) {
          return;
        }
        tela.srcObject = camera;
        await tela.play();
        setEstado("lendo");
        const quadro = document.createElement("canvas");
        const desenho = quadro.getContext("2d", { willReadFrequently: true });
        let anterior: string | null = null;
        let deLado = false;

        const ler = () => {
          if (!ativo || !desenho) {
            return;
          }
          const escala = Math.min(1, LARGURA_MAXIMA / (tela.videoWidth || LARGURA_MAXIMA));
          const largura = Math.round(tela.videoWidth * escala);
          const altura = Math.round(tela.videoHeight * escala);
          if (largura > 0 && altura > 0) {
            quadro.width = deLado ? altura : largura;
            quadro.height = deLado ? largura : altura;
            if (deLado) {
              desenho.translate(altura, 0);
              desenho.rotate(Math.PI / 2);
            }
            desenho.drawImage(tela, 0, 0, largura, altura);
            const codigo = leitor.lerCodigo(desenho.getImageData(0, 0, quadro.width, quadro.height));
            if (codigo && retornos.current.aceitar(codigo)) {
              if (codigo === anterior) {
                navigator.vibrate?.(80);
                retornos.current.aoLer(codigo);
                return;
              }
              // Leu uma vez: confirma no próximo quadro, na mesma posição.
              anterior = codigo;
            } else {
              deLado = !deLado;
            }
          }
          espera = window.setTimeout(ler, INTERVALO_MS);
        };
        ler();
      } catch {
        if (ativo) {
          setEstado("falhou");
        }
      }
    }
    void iniciar();
    return () => {
      ativo = false;
      window.clearTimeout(espera);
      fluxo?.getTracks().forEach((faixa) => faixa.stop());
    };
  }, []);

  return (
    <dialog ref={dialogo} className="confirmacao" aria-labelledby={`${uid}-titulo`} onCancel={aoFechar}>
      <h2 className="mt-0" id={`${uid}-titulo`}>
        {t.titulo}
      </h2>
      {estado === "falhou" ? (
        <Alerta tipo="aviso">{t.falhou}</Alerta>
      ) : (
        <>
          <p>{t.instrucao}</p>
          {estado === "abrindo" && <Carregando texto={t.abrindo} />}
          <video ref={video} className="leitor-etiqueta" muted playsInline aria-label={t.titulo} />
        </>
      )}
      <div className="acoes">
        <button type="button" className="secundario" onClick={aoFechar} autoFocus>
          {textos.comum.voltar}
        </button>
      </div>
    </dialog>
  );
}
