/* **************************************************************************
   * Nabla — Guia do aluno POLI/UPE                                 llms.ts *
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
   llms.ts — o texto das rotas /llms.txt, /llms-full.txt e /llms/<cadeira>.txt.

   O padrão llms.txt (llmstxt.org): um índice em Markdown na raiz, com links
   para versões em texto puro do conteúdo. Serve para quem quer usar o Nabla
   como FONTE — o NotebookLM aceita a URL de um .txt; um modelo de linguagem
   lê Markdown melhor que o HTML com KaTeX renderizado.

   Um arquivo por cadeira, além do completo: o NotebookLM tem limite de
   tamanho por fonte, e o aluno normalmente quer só a cadeira dele.
   ========================================================================== */
import { getCollection } from "astro:content";
import { mdxParaTexto } from "./texto-llm";
import { PROVAS, ROTULO_PROVA, questoesDa, rotuloPontos } from "./questoes";

export const SITE = "https://nabla-poli.pages.dev";

async function cadeirasOrdenadas() {
  return (await getCollection("cadeiras")).sort((a, b) => a.data.nome.localeCompare(b.data.nome, "pt-BR"));
}

export async function textoCadeira(id: string): Promise<string> {
  const c = (await getCollection("cadeiras")).find((x) => x.data.id === id)!;
  const teoria = (await getCollection("teoria")).find((t) => t.id === id);
  const qs = await questoesDa(id);
  const partes: string[] = [];
  partes.push(`# ${c.data.nome} (${c.data.codigo})`);
  partes.push(`> ${c.data.descricao}`);
  partes.push(
    `Fonte: Nabla — guia do aluno da POLI/UPE. Conteúdo: ${SITE}/cadeiras/${id}/\n` +
      `Teoria na ordem da ementa, seguida de ${qs.length} questões de provas reais com gabarito e resolução.`,
  );
  if (teoria?.body) partes.push(`# Teoria\n\n${mdxParaTexto(teoria.body)}`);
  for (const p of PROVAS) {
    const daProva = qs.filter((q) => q.prova === p);
    if (!daProva.length) continue;
    partes.push(`# Questões — ${ROTULO_PROVA[p]}\n\nPágina: ${SITE}/cadeiras/${id}/${p}/`);
    for (const q of daProva) {
      const d = q.entry.data;
      const meta = [
        q.assunto && `Assunto: ${q.assunto.rotulo}`,
        d.resumo,
        d.origem && `Origem: ${d.origem}`,
        rotuloPontos(d.pontos),
        d.estiloDeProva && "questão no estilo da prova (sem prova antiga confirmada)",
      ].filter(Boolean);
      partes.push(
        `## ${ROTULO_PROVA[p]} · Questão ${String(q.numero).padStart(2, "0")}\n\n` +
          `${meta.join(" · ")}\n\n${mdxParaTexto(q.entry.body ?? "")}`,
      );
    }
  }
  return partes.join("\n\n") + "\n";
}

export async function indice(): Promise<string> {
  const cads = await cadeirasOrdenadas();
  const linhas = [
    "# Nabla — guia do aluno da POLI/UPE",
    "",
    "> Teoria na ordem da ementa e banco de questões de provas reais (1º EE, 2º EE e final), com gabarito e resolução passo a passo, das cadeiras da Escola Politécnica de Pernambuco (POLI/UPE). Em português. As fórmulas estão em LaTeX.",
    "",
    "Cada cadeira tem um arquivo de texto com a teoria inteira e todas as questões; é o formato indicado para usar o Nabla como fonte (NotebookLM, assistentes). O arquivo completo junta todas as cadeiras.",
    "",
    "## Cadeiras (texto completo)",
    "",
  ];
  for (const c of cads) {
    const n = (await questoesDa(c.data.id)).length;
    linhas.push(`- [${c.data.nome}](${SITE}/llms/${c.data.id}.txt): teoria e ${n} questões. ${c.data.descricao}`);
  }
  linhas.push("", "## Páginas do site", "");
  for (const c of cads) {
    linhas.push(
      `- [${c.data.nome} — conteúdo](${SITE}/cadeiras/${c.data.id}/)` +
        PROVAS.map((p) => `, [${ROTULO_PROVA[p]}](${SITE}/cadeiras/${c.data.id}/${p}/)`).join(""),
    );
  }
  linhas.push("", "## Optional", "", `- [Tudo num arquivo só](${SITE}/llms-full.txt): todas as cadeiras, teoria e questões.`, `- [Grade curricular](${SITE}/grade/): mapas de pré-requisitos dos cursos.`);
  return linhas.join("\n") + "\n";
}

export async function completo(): Promise<string> {
  const cads = await cadeirasOrdenadas();
  const textos = await Promise.all(cads.map((c) => textoCadeira(c.data.id)));
  return `# Nabla — guia do aluno da POLI/UPE (texto completo)\n\n${textos.join("\n\n---\n\n")}`;
}

export const TXT = { headers: { "Content-Type": "text/plain; charset=utf-8" } };
