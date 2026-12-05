// Aplica o tema antes da primeira pintura (sem piscar o claro para quem usa escuro). Carregado sem defer no <head>
// do index.html; fica num arquivo (e nao inline) para a Content-Security-Policy aceitar so scripts do proprio site.
// Mesma regra e mesma chave de src/shared/utils/preferencias.ts, que assume depois do carregamento.
try {
  var tema = localStorage.getItem("milebag_tema");
  var escuro = tema === "escuro" || (tema !== "claro" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.tema = escuro ? "escuro" : "claro";
} catch {
  // Sem localStorage (modo privado restrito): fica o tema padrao do CSS.
}
