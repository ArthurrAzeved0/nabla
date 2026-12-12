/* **************************************************************************
   * Nabla — Guia do aluno POLI/UPE                       content.config.ts *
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
   content.config.ts — os schemas do conteúdo.

   Aqui está o ganho central da migração: o que antes era convenção
   combinada em comentário (e quebrava calada) agora é CONTRATO verificado
   no build. Questão sem gabarito, assunto fora do vocabulário da cadeira ou
   prova fora de {1ee,2ee,final} viram ERRO DE BUILD, não bug silencioso.
   ========================================================================== */
/* `z` vem de "astro/zod", não de "astro:content": a reexportação dali está
   depreciada e sai no Astro 7. */
import { defineCollection, reference } from "astro:content";
import { z } from "astro/zod";
import { glob, file } from "astro/loaders";

const PROVAS = ["1ee", "2ee", "final"] as const;

/* ---------------------------------------------------------------- cadeiras
   Substitui o window.CURSOS de js/cursos.js. */
const cadeiras = defineCollection({
  loader: file("src/content/cadeiras/cadeiras.json"),
  schema: z.object({
    /* usado na URL e no nome das pastas: sem espaço, sem acento */
    id: z.string().regex(/^[a-z0-9]+$/, "só minúsculas e dígitos"),
    nome: z.string(),
    codigo: z.string(),
    descricao: z.string(),
    /* A ordem de exibição NÃO é um campo: é alfabética pelo nome, em toda
       lista de cadeiras do site. Um número escrito à mão precisaria ser
       renumerado a cada cadeira nova, e era uma decisão a tomar sem critério
       — "por que Cálculo 3 antes de Eletromagnetismo?". Alfabético não tem
       essa dúvida e não tem manutenção. */
    /* O mapa assunto -> seção da teoria NÃO mora aqui: está no vocabulário
       da cadeira, em src/content/assuntos/<id>.json. */
  }),
});

/* ------------------------------------------------------------------ teoria
   Um arquivo MDX por cadeira. As seções são <section class="topico"> com id
   — o mesmo id que a `secao` dos assuntos da cadeira aponta. */
const teoria = defineCollection({
  loader: glob({ base: "src/content/teoria", pattern: "**/*.mdx" }),
  schema: z.object({
    cadeira: reference("cadeiras"),
    titulo: z.string(),
    /* Unidades da ementa, para montar o sumário sem duplicar a informação. */
    unidades: z
      .array(
        z.object({
          nome: z.string(),
          /* Em que avaliação a unidade cai. Não é palpite: sai do que os
             quesitos das provas do acervo cobram. Ausente quando a divisão
             já está no nome da unidade ("1ª Unidade"). */
          prova: z.enum(["1ee", "2ee", "nao-caiu"]).optional(),
          secoes: z.array(z.object({ id: z.string(), titulo: z.string() })),
        }),
      )
      .optional(),
  }),
});

/* ---------------------------------------------------------------- questões
   Um arquivo por questão, em questoes/<cadeira>/<prova>/qNN.mdx.
   cadeira, prova e número são DERIVADOS do caminho — não se digita de novo,
   então não há como divergir do lugar onde o arquivo está. */
const questoes = defineCollection({
  loader: glob({ base: "src/content/questoes", pattern: "**/*.mdx" }),
  schema: z
    .object({
    /* Procedência da questão, PADRONIZADA. O rótulo da prova (1º EE / 2º EE /
       Final) NÃO vem daqui: é derivado da pasta, para não haver como digitar
       "1ª Avaliação" num arquivo e "1º EE" noutro. Aqui fica só a origem:

         "2023.2"                 prova real
         "2024.1 · 2ª chamada"    segunda chamada
         "Banco" / "Banco · 2026.1"   lista ou banco de questões
         "Revisão · Prof. César"  lista de revisão
         "Baseada em 2024.1"      derivada de uma prova real
         "Final 2022.2"           veio de outra prova (6 casos: a pasta diz
                                  que unidade treina, isto diz de onde veio)

       Ausente só nas questões inventadas, que se declaram por estiloDeProva. */
    origem: z.string().optional(),
    /* ASSUNTO: chave do vocabulário da cadeira (src/content/assuntos/<cadeira>.json).
       É a etiqueta que aparece, o filtro "por assunto" e o "Ver material" —
       uma coisa só, escrita uma vez no vocabulário. Por isso a questão não
       digita rótulo: "Teorema de Green" não tem como virar "Green · integral
       no triângulo" num arquivo e "Teorema de Green" noutro. Validado contra
       o vocabulário em tempo de build (verificar-conteudo + página da prova). */
    assunto: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    /* Descrição curta do problema ("Pneu rolando rampa abaixo"). Não é
       etiqueta: fica como dica no assunto e alimenta o llms.txt. */
    resumo: z.string().optional(),
    /* Facetas extras para filtro, declaradas no vocabulário da cadeira com
       valores fechados (ex.: amortecimento: subamortecido). Só onde fazem
       sentido — a questão que não se encaixa simplesmente não tem a chave. */
    metadados: z.record(z.string(), z.union([z.string(), z.array(z.string())])).optional(),
    /* Valor da questão na prova, como NÚMERO (2.5). O rótulo "2,5 pts" é
       formatado na exibição, então não existe mais "1,50 pt" ao lado de
       "1,5 pts". */
    pontos: z.number().positive().optional(),
    /* Questão inventada/prevista, sem prova antiga confirmada. */
    estiloDeProva: z.boolean().default(false),
    })
    /* Toda questão tem de dizer de onde veio: ou traz procedência, ou se
       declara inventada. Sem isso, o leitor não sabe o que está estudando. */
    .refine((q) => q.origem !== undefined || q.estiloDeProva, {
      message:
        "questão sem procedência: informe `origem` ou marque `estiloDeProva: true`",
      path: ["origem"],
    }),
});

/* ---------------------------------------------------------------- assuntos
   O vocabulário de assuntos de cada cadeira: um JSON por cadeira, com o
   mesmo nome da cadeira. Cada assunto pertence a UMA seção da teoria (é para
   lá que o "Ver material" aponta), e uma seção pode ter vários assuntos.
   `metadados` declara as facetas extras com os valores permitidos. */
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
const assuntos = defineCollection({
  loader: glob({ base: "src/content/assuntos", pattern: "*.json" }),
  schema: z.object({
    assuntos: z
      .array(
        z.object({
          id: slug,
          /* Curto e sem "·": é etiqueta e é chip de filtro. */
          rotulo: z.string().max(40).refine((r) => !r.includes("·"), "rótulo sem ·"),
          secao: z.string(),
        }),
      )
      .min(1),
    metadados: z
      .record(
        slug,
        z.object({
          rotulo: z.string(),
          valores: z.array(z.object({ id: slug, rotulo: z.string() })).min(2),
        }),
      )
      .default({}),
  }),
});

/* -------------------------------------------------------------------- grade
   O fluxograma da matriz. Nasce PLURAL: um arquivo por curso, mesma engine.
   No site 1.x era um `const COURSES = [...]` cravado num HTML de 416 KB, só
   de Engenharia Civil.

   O ganho de virar dado validado: pré-requisito apontando para código
   inexistente passa a ser ERRO DE BUILD. Antes era uma seta que simplesmente
   não aparecia, sem ninguém notar. */
const grade = defineCollection({
  loader: glob({ base: "src/content/grade", pattern: "**/*.yaml" }),
  schema: z
    .object({
      curso: z.string(),
      /* Vira a URL. Aceita hífen porque um curso pode ter mais de uma matriz
         no ar ao mesmo tempo — /grade/automacao/ é a de 2021, e
         /grade/automacao-2010/ é o perfil antigo, que ainda vale para quem
         entrou até 2020. */
      sigla: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
      matriz: z.string(),
      /* Uma linha sobre a matriz, mostrada abaixo do título: a quem ela se
         aplica, ou o que o PPC deixa em aberto. Só onde há o que dizer. */
      observacao: z.string().optional(),
      /* CH total do curso, incluindo o que não é disciplina da matriz. */
      chTotalCurso: z.number().int().positive(),
      /* Fração da CH do curso exigida para o estágio (0.6 = 60%). OPCIONAL:
         nem todo PPC publica a regra. O de Mecânica Industrial, por exemplo,
         não põe piso de carga horária — o estágio é liberado por
         pré-requisito, e nesses casos o mapa não mostra a régua dos %. Pôr
         0.6 "por analogia" ali inventaria uma exigência que não existe. */
      estagioFracao: z.number().min(0).max(1).optional(),
      disciplinas: z
        .array(
          z.object({
            id: z.string(),
            codigo: z.string(),
            nome: z.string(),
            periodo: z.number().int().min(1).max(12),
            teorica: z.number().int().min(0),
            pratica: z.number().int().min(0),
            categoria: z.enum(["basico", "prof", "espec", "eletiva", "compl"]),
            /* pré-requisito: seta contínua. correquisito: tracejada. */
            pre: z.array(z.string()).default([]),
            co: z.array(z.string()).default([]),
            /* disciplina de curricularização da extensão */
            dcext: z.boolean().default(false),
            /* sujeita à regra de CH mínima do estágio */
            estagio: z.boolean().default(false),
            nota: z.string().optional(),
            /* liga o nó à página da cadeira no site, quando ela existe */
            cadeira: reference("cadeiras").optional(),
          }),
        )
        .min(1),
    })
    /* O grafo tem de fechar: no site 1.x, um pré-requisito com código errado
       virava uma seta que não aparecia, e ninguém notava. Agora para o build. */
    .superRefine((g, ctx) => {
      const ids = new Set(g.disciplinas.map((d) => d.id));
      for (const d of g.disciplinas) {
        for (const [campo, lista] of [
          ["pre", d.pre],
          ["co", d.co],
        ] as const) {
          for (const alvo of lista) {
            if (!ids.has(alvo)) {
              ctx.addIssue({
                code: "custom",
                message: `${d.id}: ${campo} aponta para "${alvo}", que não existe nesta grade`,
                path: ["disciplinas"],
              });
            }
          }
        }
        if (d.pre.includes(d.id) || d.co.includes(d.id)) {
          ctx.addIssue({
            code: "custom",
            message: `${d.id} é requisito de si mesma`,
            path: ["disciplinas"],
          });
        }
      }
    }),
});

export const collections = { cadeiras, teoria, questoes, assuntos, grade };
export { PROVAS };
export type Prova = (typeof PROVAS)[number];
