/* **************************************************************************
   * Nabla — Guia do aluno POLI/UPE                        llms-full.txt.ts *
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
import { completo, TXT } from "~/lib/llms";
export async function GET() {
  return new Response(await completo(), TXT);
}
