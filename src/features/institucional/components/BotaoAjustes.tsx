import { useEffect, useRef, useState } from "react";
import { Icone } from "../../../shared/components/Icone";
import { PreferenciasAcessibilidade } from "../../../shared/components/PreferenciasAcessibilidade";
import { useTextos } from "../../../shared/utils/i18n/idioma";

/**
 * Ajustes de leitura no cabeçalho da página institucional: um ícone que abre o mesmo painel do sistema (tamanho do
 * texto, alto contraste e tema). Fecha com Esc, com um clique fora ou tocando no ícone de novo.
 */
export function BotaoAjustes() {
  const t = useTextos().preferencias;
  const [aberto, setAberto] = useState(false);
  const area = useRef<HTMLDivElement>(null);
  const botao = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!aberto) {
      return;
    }
    function aoClicar(evento: PointerEvent) {
      if (area.current && !area.current.contains(evento.target as Node)) {
        setAberto(false);
      }
    }
    function aoTeclar(evento: KeyboardEvent) {
      if (evento.key === "Escape") {
        setAberto(false);
        botao.current?.focus();
      }
    }
    document.addEventListener("pointerdown", aoClicar);
    document.addEventListener("keydown", aoTeclar);
    return () => {
      document.removeEventListener("pointerdown", aoClicar);
      document.removeEventListener("keydown", aoTeclar);
    };
  }, [aberto]);

  return (
    <div className="inst-ajustes" ref={area}>
      <button
        ref={botao}
        type="button"
        className="inst-ajustes-botao"
        aria-expanded={aberto}
        aria-controls="inst-ajustes-painel"
        aria-label={t.titulo}
        title={t.titulo}
        onClick={() => setAberto((valor) => !valor)}
      >
        <Icone nome="contraste" />
      </button>
      {aberto && (
        <div id="inst-ajustes-painel" className="inst-ajustes-painel">
          <PreferenciasAcessibilidade aberto />
        </div>
      )}
    </div>
  );
}
