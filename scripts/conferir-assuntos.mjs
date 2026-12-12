/* **************************************************************************
   * Nabla — Guia do aluno POLI/UPE                   conferir-assuntos.mjs *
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
/* Confere o vocabulário de assuntos e o frontmatter das questões.
   Uso: node scripts/conferir-assuntos.mjs [cadeira]   (sem argumento: todas)
   Sai com código 1 se houver erro. */
import { readFileSync, readdirSync, existsSync } from "node:fs";

const RAIZ = "src/content";
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const alvo = process.argv[2];
const cadeiras = readdirSync(`${RAIZ}/questoes`).filter((c) => !alvo || c === alvo);
let erros = 0;
const erro = (m) => (erros++, console.log("  ERRO  " + m));

function frontmatter(txt) {
  const m = txt.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return null;
  const fm = {};
  let chaveMapa = null;
  for (const linha of m[1].split("\n")) {
    const sub = linha.match(/^\s+([a-z0-9-]+):\s*(.*)$/);
    if (sub && chaveMapa) {
      let v = sub[2].trim();
      if (v.startsWith("[")) v = v.slice(1, -1).split(",").map((x) => x.trim().replace(/^"|"$/g, ""));
      else v = v.replace(/^"|"$/g, "");
      fm[chaveMapa][sub[1]] = v;
      continue;
    }
    const kv = linha.match(/^([A-Za-z]+):\s*(.*)$/);
    if (!kv) continue;
    if (kv[2] === "") { chaveMapa = kv[1]; fm[kv[1]] = {}; continue; }
    chaveMapa = null;
    fm[kv[1]] = kv[2].trim().replace(/^"|"$/g, "");
  }
  return fm;
}

for (const c of cadeiras) {
  console.log(`\n== ${c} ==`);
  const vocArq = `${RAIZ}/assuntos/${c}.json`;
  if (!existsSync(vocArq)) { erro(`${vocArq} não existe`); continue; }
  let voc;
  try { voc = JSON.parse(readFileSync(vocArq, "utf8")); } catch (e) { erro(`${vocArq}: JSON inválido (${e.message})`); continue; }
  const teoria = readFileSync(`${RAIZ}/teoria/${c}.mdx`, "utf8");
  const secoes = [...teoria.matchAll(/<Topico id="([^"]+)"[^>]*titulo="([^"]+)"/g)].map((m) => m[1]);
  const porId = new Map();
  for (const a of voc.assuntos ?? []) {
    if (!SLUG.test(a.id)) erro(`assunto "${a.id}": id fora do padrão`);
    if (porId.has(a.id)) erro(`assunto "${a.id}" repetido`);
    if (!a.rotulo || a.rotulo.includes("·") || a.rotulo.length > 40) erro(`assunto "${a.id}": rótulo vazio, com "·" ou com mais de 40 caracteres`);
    if (!secoes.includes(a.secao)) erro(`assunto "${a.id}": seção "${a.secao}" não existe na teoria`);
    porId.set(a.id, a);
  }
  const rotulos = (voc.assuntos ?? []).map((a) => a.rotulo.toLowerCase());
  if (new Set(rotulos).size !== rotulos.length) erro("dois assuntos com o mesmo rótulo");
  const meta = voc.metadados ?? {};
  for (const [k, f] of Object.entries(meta)) {
    if (!SLUG.test(k)) erro(`faceta "${k}": chave fora do padrão`);
    if (!f.rotulo || !Array.isArray(f.valores) || f.valores.length < 2) erro(`faceta "${k}": precisa de rótulo e de 2+ valores`);
  }
  const uso = new Map();
  const usoMeta = {};
  let n = 0;
  for (const prova of ["1ee", "2ee", "final"]) {
    const dir = `${RAIZ}/questoes/${c}/${prova}`;
    if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir).filter((x) => x.endsWith(".mdx")).sort()) {
      n++;
      const arq = `${c}/${prova}/${f}`;
      const fm = frontmatter(readFileSync(`${dir}/${f}`, "utf8"));
      if (!fm) { erro(`${arq}: sem frontmatter`); continue; }
      if ("tema" in fm || "temaId" in fm) erro(`${arq}: ainda tem tema/temaId (legado)`);
      if (!fm.assunto) { erro(`${arq}: sem assunto`); continue; }
      if (!porId.has(fm.assunto)) erro(`${arq}: assunto "${fm.assunto}" não está no vocabulário`);
      uso.set(fm.assunto, (uso.get(fm.assunto) ?? 0) + 1);
      if (fm.resumo && fm.resumo.toLowerCase() === porId.get(fm.assunto)?.rotulo.toLowerCase()) erro(`${arq}: resumo repete o rótulo do assunto`);
      if (fm.metadados) for (const [k, v] of Object.entries(fm.metadados)) {
        if (!meta[k]) { erro(`${arq}: faceta "${k}" não declarada no vocabulário`); continue; }
        for (const x of [v].flat()) {
          if (!meta[k].valores.some((o) => o.id === x)) erro(`${arq}: ${k}="${x}" não é valor permitido`);
          usoMeta[`${k}=${x}`] = (usoMeta[`${k}=${x}`] ?? 0) + 1;
        }
      }
    }
  }
  const sem = [...porId.keys()].filter((id) => !uso.has(id));
  if (sem.length) erro(`assuntos sem nenhuma questão: ${sem.join(", ")}`);
  console.log(`  ${n} questões, ${porId.size} assuntos, ${Object.keys(meta).length} facetas`);
  for (const a of voc.assuntos ?? []) console.log(`    ${String(uso.get(a.id) ?? 0).padStart(3)}  ${a.rotulo}  → ${a.secao}`);
  if (Object.keys(usoMeta).length) console.log("  facetas: " + Object.entries(usoMeta).map(([k, v]) => `${k} ${v}`).join(" · "));
}
console.log(erros ? `\n${erros} erro(s).` : "\ntudo certo.");
process.exit(erros ? 1 : 0);
