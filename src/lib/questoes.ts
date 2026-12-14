/* **************************************************************************
   * Nabla — Guia do aluno POLI/UPE                             questoes.ts *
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
   questoes.ts — o que as páginas precisam saber de uma questão, DERIVADO.

   O frontmatter guarda o mínimo (assunto, origem, pontos, metadados); o
   resto — rótulo do assunto, seção do "Ver material", semestres, rótulo de
   pontos, facetas do filtro — sai daqui, num lugar só. As três rotas que
   listam questões (prova, praticar-seção, llms.txt) usam estas funções, e
   por isso não há como uma delas mostrar o assunto de um jeito e outra de
   outro.
   ========================================================================== */
import { getCollection, type CollectionEntry } from "astro:content";

export type EntradaQuestao = CollectionEntry<"questoes">;
export type Vocabulario = CollectionEntry<"assuntos">["data"];

export const PROVAS = ["1ee", "2ee", "final"] as const;
export type Prova = (typeof PROVAS)[number];
export const ROTULO_PROVA: Record<Prova, string> = {
  "1ee": "1º EE",
  "2ee": "2º EE",
  final: "Prova Final",
};

export interface Assunto {
  id: string;
  rotulo: string;
  secao: string;
}

export interface InfoQuestao {
  entry: EntradaQuestao;
  cadeira: string;
  prova: Prova;
  /** número do ARQUIVO (qNN). Fixa o id — e o progresso salvo no navegador. */
  numero: number;
  /** número EXIBIDO: a posição na avaliação, 1..N. Quando uma questão repetida
      é fundida noutra, o arquivo some e a numeração na tela não fica com
      buraco — sem mexer no id das outras, que guardam o progresso do aluno. */
  ordem: number;
  /** âncora e chave do progresso: <cadeira>-<prova>-<NN> */
  id: string;
  assunto: Assunto;
  /** semestres citados na origem, do mais novo ao mais velho */
  periodos: string[];
  pontos?: string;
  /** faceta -> valores, só as declaradas no vocabulário */
  metadados: Record<string, string[]>;
}

/* "2.5" -> "2,5 pts"; "1" -> "1 pt". Singular abaixo de 2, como na língua. */
export function rotuloPontos(n: number | undefined): string | undefined {
  if (n === undefined) return undefined;
  const v = n.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
  return `${v} ${n < 2 ? "pt" : "pts"}`;
}

/* Todo semestre que a origem cita: "2024.2 · 2025.2" -> 2025.2, 2024.2;
   "Final 2023.1" -> 2023.1. Origem sem ano ("Banco", "2ª chamada") -> []. */
export function periodos(origem: string | undefined): string[] {
  if (!origem) return [];
  const achados = [...origem.matchAll(/\b(20\d\d)\.([12])\b/g)].map((m) => `${m[1]}.${m[2]}`);
  return [...new Set(achados)].sort().reverse();
}

let cache: { questoes: EntradaQuestao[]; vocab: Map<string, Vocabulario> } | null = null;
async function carregar() {
  if (!cache) {
    const [questoes, assuntos] = await Promise.all([
      getCollection("questoes"),
      getCollection("assuntos"),
    ]);
    cache = { questoes, vocab: new Map(assuntos.map((a) => [a.id, a.data])) };
  }
  return cache;
}

export async function vocabulario(cadeira: string): Promise<Vocabulario | undefined> {
  return (await carregar()).vocab.get(cadeira);
}

/* Todas as questões da cadeira, já resolvidas e em ordem: prova, número. */
export async function questoesDa(cadeira: string): Promise<InfoQuestao[]> {
  const { questoes, vocab } = await carregar();
  const voc = vocab.get(cadeira);
  const porId = new Map((voc?.assuntos ?? []).map((a) => [a.id, a]));
  const facetas = voc?.metadados ?? {};

  return questoes
    .filter((q) => q.id.startsWith(`${cadeira}/`))
    .map((q) => {
      const [, prova, arq] = q.id.split("/") as [string, Prova, string];
      const numero = Number(arq.replace(/\D/g, ""));
      const d = q.data;
      const assunto = porId.get(d.assunto);
      if (!assunto) throw new Error(`${q.id}: assunto "${d.assunto}" não está em assuntos/${cadeira}.json`);
      const metadados: Record<string, string[]> = {};
      for (const [k, v] of Object.entries(d.metadados ?? {})) {
        const f = facetas[k];
        if (!f) throw new Error(`${q.id}: faceta "${k}" não declarada em assuntos/${cadeira}.json`);
        const vals = [v].flat();
        for (const x of vals)
          if (!f.valores.some((o) => o.id === x))
            throw new Error(`${q.id}: ${k}="${x}" não é valor permitido`);
        metadados[k] = vals;
      }
      return {
        entry: q,
        cadeira,
        prova,
        numero,
        ordem: 0,
        id: `${cadeira}-${prova}-${String(numero).padStart(2, "0")}`,
        assunto,
        periodos: periodos(d.origem),
        pontos: rotuloPontos(d.pontos),
        metadados,
      };
    })
    .sort((a, b) => PROVAS.indexOf(a.prova) - PROVAS.indexOf(b.prova) || a.numero - b.numero)
    .map((q, i, todas) => ({ ...q, ordem: todas.slice(0, i + 1).filter((x) => x.prova === q.prova).length }));
}

/* Questão sem semestre na origem ("Banco", "2ª chamada", "sem data") ganha
   este valor no filtro de período, para não sumir de todo filtro. */
export const SEM_DATA = "sem-data";

/* As opções dos filtros, montadas só com o que aparece na lista dada — chip
   que filtraria para zero questões não é mostrado. */
export interface Faceta {
  chave: string;
  rotulo: string;
  opcoes: { id: string; rotulo: string; n: number }[];
}
export function facetasDe(lista: InfoQuestao[], voc: Vocabulario | undefined): Faceta[] {
  const conta = (f: (q: InfoQuestao) => string[]) => {
    const m = new Map<string, number>();
    for (const q of lista) for (const v of f(q)) m.set(v, (m.get(v) ?? 0) + 1);
    return m;
  };
  const out: Faceta[] = [];

  const nAss = conta((q) => (q.assunto ? [q.assunto.id] : []));
  const ordemAss = voc?.assuntos ?? [];
  const rotAss = new Map(lista.filter((q) => q.assunto).map((q) => [q.assunto!.id, q.assunto!.rotulo]));
  const idsAss = [
    ...ordemAss.map((a) => a.id).filter((id) => nAss.has(id)),
    ...[...nAss.keys()].filter((id) => !ordemAss.some((a) => a.id === id)),
  ];
  if (idsAss.length > 1)
    out.push({
      chave: "assunto",
      rotulo: "Assunto",
      opcoes: idsAss.map((id) => ({ id, rotulo: rotAss.get(id) ?? id, n: nAss.get(id)! })),
    });

  const nPer = conta((q) => (q.periodos.length ? q.periodos : [SEM_DATA]));
  if (nPer.size > 1)
    out.push({
      chave: "periodo",
      rotulo: "Período",
      opcoes: [...nPer.keys()]
        .filter((p) => p !== SEM_DATA)
        .sort()
        .reverse()
        .map((p) => ({ id: p, rotulo: p, n: nPer.get(p)! }))
        .concat(nPer.has(SEM_DATA) ? [{ id: SEM_DATA, rotulo: "Sem data", n: nPer.get(SEM_DATA)! }] : []),
    });

  /* Os METADADOS (amortecimento, coordenadas…) NÃO viram filtro, de
     propósito: cada um vale para uma fatia das questões, e um seletor de
     "amortecimento" na página inteira do 2º EE de Circuitos só polui. Eles
     continuam no frontmatter e no data-f-* do <article>, para um uso futuro. */
  return out;
}

/* Atributos data-* que o filtro do painel lê no <article>. */
export function atributosFiltro(q: InfoQuestao): Record<string, string> {
  const a: Record<string, string> = {
    "data-f-assunto": q.assunto?.id ?? "",
    "data-f-periodo": q.periodos.length ? q.periodos.join(" ") : SEM_DATA,
  };
  for (const [k, v] of Object.entries(q.metadados)) a[`data-f-${k}`] = v.join(" ");
  return a;
}

/* Seções da teoria, lidas do próprio MDX (<Topico id num titulo>): é a
   mesma fonte que desenha a página, então o título não tem como divergir. */
export interface Secao {
  id: string;
  num: string;
  titulo: string;
}
export async function secoesDa(cadeira: string): Promise<Secao[]> {
  const t = (await getCollection("teoria")).find((x) => x.id === cadeira);
  if (!t?.body) return [];
  return [...t.body.matchAll(/<Topico\s+([^>]*)>/g)].map((m) => {
    const at = (k: string) => m[1]!.match(new RegExp(`${k}="([^"]*)"`))?.[1] ?? "";
    return { id: at("id"), num: at("num"), titulo: at("titulo") };
  });
}

/* Questões agrupadas pela seção da teoria do seu assunto. */
export function porSecao(lista: InfoQuestao[]): Map<string, InfoQuestao[]> {
  const m = new Map<string, InfoQuestao[]>();
  for (const q of lista) {
    const s = q.assunto?.secao;
    if (!s) continue;
    if (!m.has(s)) m.set(s, []);
    m.get(s)!.push(q);
  }
  return m;
}
