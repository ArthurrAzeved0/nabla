/* **************************************************************************
   * Nabla — Guia do aluno POLI/UPE                        [cadeira].txt.ts *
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
import { getCollection } from "astro:content";
import { textoCadeira, TXT } from "~/lib/llms";
export async function getStaticPaths() {
  return (await getCollection("cadeiras")).map((c) => ({ params: { cadeira: c.data.id } }));
}
export async function GET({ params }: { params: { cadeira: string } }) {
  return new Response(await textoCadeira(params.cadeira), TXT);
}
