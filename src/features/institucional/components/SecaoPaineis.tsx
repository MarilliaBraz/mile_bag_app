import { useTextos } from "../../../shared/utils/i18n/idioma";
import "../paineis.css";
import { Revelar } from "./Revelar";

/** Perfis com painel de gestão; cada um tem a tela real em public/institucional/painel-<id>.webp. */
const PAINEIS = ["empresa", "companhia"] as const;

/**
 * Painéis de gestão (HU38): o início da empresa de entrega e o da companhia aérea, cada um com a tela real ao lado
 * do que ele mostra. Só o que o sistema já entrega.
 */
export function SecaoPaineis() {
  const t = useTextos().institucional.paineis;
  return (
    <section className="inst-secao" aria-labelledby="inst-paineis">
      <div className="inst-largura">
        <Revelar>
          <h2 id="inst-paineis">{t.titulo}</h2>
          <p className="inst-secao-subtitulo">{t.subtitulo}</p>
        </Revelar>
        <div className="inst-paineis">
          {PAINEIS.map((id, indice) => {
            const painel = t[id];
            return (
              <Revelar key={id} atraso={indice * 0.1} className="inst-painel">
                <div className="inst-painel-tela">
                  <img
                    src={`/institucional/painel-${id}.webp`}
                    alt={painel.alt}
                    width={1600}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h3>{painel.titulo}</h3>
                <p>{painel.texto}</p>
              </Revelar>
            );
          })}
        </div>
      </div>
    </section>
  );
}
