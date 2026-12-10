import { Navegacao } from "@/components/equipa/Navegacao";
import { obterConteudo } from "@/lib/equipa/dados";
import { obterRegisto } from "@/lib/equipa/registo";
import { exigirMembro } from "@/lib/equipa/sessao";

/**
 * Moldura da área protegida. Atenção: um layout não volta a correr a cada
 * navegação, por isso a proteção a sério está em obterConteudo() e nas ações.
 */
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const eu = await exigirMembro();
  const [c, registo] = await Promise.all([obterConteudo(), obterRegisto()]);

  return (
    <div className="min-h-screen bg-azul-50 lg:pl-72">
      <Navegacao
        seccoes={c.seccoes}
        versao={c.versao}
        utilizador={{ nome: eu.nome, admin: eu.admin }}
        lidas={registo.lidas}
      />
      <main id="conteudo">{children}</main>
      <footer className="border-t border-azul-100 bg-white px-5 py-6 text-center text-xs text-slate-600">
        Famatour · Documento interno · Não partilhar fora da equipa
        {c.origem === "ficheiro" ? (
          <span className="mt-1 block text-slate-500">
            A mostrar o conteúdo de arranque. A base de dados ainda não está ligada.
          </span>
        ) : null}
      </footer>
    </div>
  );
}
