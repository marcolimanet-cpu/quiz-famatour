import { cache } from "react";
import { connection } from "next/server";
import { supabaseServidor } from "@/lib/supabase/server";
import { CONTEUDO_INICIAL, type ConteudoEquipa } from "./conteudo";
import { montarConteudo } from "./montar";

/**
 * Devolve o conteúdo da plataforma da equipa.
 *
 * Por defeito vem do ficheiro src/lib/equipa/conteudo.ts: não precisa de
 * configuração nenhuma. Se um dia quiseres guardar o conteúdo no Supabase,
 * define EQUIPA_FONTE=base-de-dados (ver README) e ele passa a ser lido da
 * versão ativa da base de dados.
 *
 * Se a base de dados não estiver configurada, ainda não tiver as tabelas
 * equipa_* ou tiver conteúdo inválido, devolve o conteúdo de arranque e
 * regista o motivo no log. O rodapé avisa quando isto acontece, para ninguém
 * pensar que está a ver dados editados quando não está.
 *
 * `cache` evita repetir a leitura dentro do mesmo pedido (layout + página).
 */
export const obterConteudo = cache(async (): Promise<ConteudoEquipa> => {
  if (
    process.env.EQUIPA_FONTE !== "base-de-dados" ||
    !process.env.SUPABASE_URL ||
    !process.env.SUPABASE_SERVICE_ROLE_KEY
  ) {
    return CONTEUDO_INICIAL;
  }

  // Sem isto o Next pré-renderiza a página no build e o conteúdo ficaria
  // congelado até ao próximo deploy.
  await connection();

  try {
    const sb = supabaseServidor();

    const { data: versao, error: eVersao } = await sb
      .from("equipa_versoes")
      .select("id, rotulo, data_rotulo")
      .eq("ativa", true)
      .maybeSingle();
    if (eVersao) throw eVersao;
    if (!versao) throw new Error("Não há nenhuma versão ativa em equipa_versoes.");

    const [seccoes, blocos] = await Promise.all([
      sb
        .from("equipa_seccoes")
        .select("slug, ordem, titulo, curto, descricao, icone, estado, estado_em")
        .eq("versao_id", versao.id),
      sb.from("equipa_blocos").select("chave, conteudo").eq("versao_id", versao.id),
    ]);
    if (seccoes.error) throw seccoes.error;
    if (blocos.error) throw blocos.error;

    return montarConteudo(versao, seccoes.data, blocos.data);
  } catch (e) {
    console.error(
      "[equipa] A usar o conteúdo de arranque em vez da base de dados:",
      e instanceof Error ? e.message : e
    );
    return CONTEUDO_INICIAL;
  }
});
