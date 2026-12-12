/* **************************************************************************
   * Nabla — Guia do aluno POLI/UPE                            texto-llm.ts *
   *------------------------------------------------------------------------*
   * Copyright © 2026  Arthur Epifanio De Azevedo                           *
   * Todos os direitos reservados.                                          *
   *                                                                        *
   * Software proprietário — ver arquivo LICENSE.                           *
   *                                                                        *
   * Autor:   Arthur Epifanio De Azevedo                                    *
   * Página:  https://github.com/ArthurrAzeved0                             *
   * Contato: arthur_azevedo05@hotmail.com                                  *
   ************************************************************************** */
/* ==========================================================================
   texto-llm.ts — MDX do site -> Markdown puro, para o /llms.txt.

   O alvo é quem lê texto: um modelo de linguagem, o NotebookLM, um leitor de
   tela. Sai o que é desenho (SVG, circuito, diagrama), fica o que é conteúdo
   (texto, fórmulas em LaTeX, legendas das figuras, gabarito e passos).
   ========================================================================== */

const ROTULO_CAIXA: Record<string, string> = {
  exemplo: "Exemplo",
  simbolos: "Símbolos",
  atencao: "Atenção",
  dica: "Dica",
  macete: "Macete",
};

export function mdxParaTexto(body: string): string {
  let t = body;
  t = t.replace(/\{\/\*[\s\S]*?\*\/\}/g, ""); // comentários JSX (inclui o cabeçalho)
  t = t.replace(/^import .*$/gm, "");
  t = t.replace(/<svg\b[\s\S]*?<\/svg>/g, "");
  t = t.replace(/<(Circuito|DiagramaMoody)\b[\s\S]*?\/>/g, "[figura]");
  t = t.replace(/<(Circuito|DiagramaMoody)\b[\s\S]*?<\/\1>/g, "[figura]");
  // seção da teoria -> título Markdown
  t = t.replace(/<Topico((?:\s+[a-zA-Z-]+="[^"]*")*)\s*>/g, (_, at: string) => {
    const num = at.match(/num="([^"]*)"/)?.[1] ?? "";
    const tit = at.match(/titulo="([^"]*)"/)?.[1] ?? "";
    return `\n## ${num} ${tit}\n`;
  });
  t = t.replace(/<Caixa((?:\s+[a-zA-Z-]+="[^"]*")*)\s*>/g, (_, at: string) => {
    const rot = at.match(/rotulo="([^"]*)"/)?.[1] ?? ROTULO_CAIXA[at.match(/tipo="([^"]*)"/)?.[1] ?? ""] ?? "";
    return rot ? `\n**${rot}.**\n` : "\n";
  });
  t = t.replace(/<Formula((?:\s+[a-zA-Z-]+="[^"]*")*)\s*>/g, (_, at: string) => {
    const rot = at.match(/rotulo="([^"]*)"/)?.[1];
    return rot ? `\n**${rot}:**\n` : "\n";
  });
  t = t.replace(/<Gabarito>/g, "\n**Gabarito:**\n");
  t = t.replace(/<Passos>/g, "\n**Resolução:**\n");
  t = t.replace(/<figcaption>/g, "\n*Figura:* ");
  /* o resto das tags (abrir/fechar) some e o conteúdo fica. Só nomes
     CONHECIDOS: um "<" genérico apagaria trechos de LaTeX como $x<y$ … $z>w$. */
  t = t.replace(
    /<\/?(Topico|Caixa|Formula|FigPar|Figura|Gabarito|Passos|R|figcaption|figure|div|span|p|br|b|i|em|strong|small|sup|sub|ul|ol|li|table|thead|tbody|tr|td|th)\b(?:\s+[a-zA-Z-]+(?:="[^"]*"|=\{[^}]*\})?)*\s*\/?>/g,
    "",
  );
  t = t.replace(/^[ \t]+/gm, "");
  t = t.replace(/\n{3,}/g, "\n\n");
  return t.trim();
}
