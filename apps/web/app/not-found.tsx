import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl rounded-2xl border border-red-500/35 bg-zinc-950/85 p-10 text-center shadow-lg shadow-black/50 backdrop-blur-sm">
      <p className="text-xs font-semibold tracking-[0.25em] text-red-400 uppercase">
        Erro 404 • Setor Desconhecido
      </p>

      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-100">
        Esse planeta não consta nos arquivos Jedi
      </h1>

      <p className="mt-3 text-sm leading-relaxed text-zinc-300">
        A rota que você tentou acessar não existe ou foi movida para outro
        sistema estelar da galáxia.
      </p>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-lg bg-yellow-400 px-5 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-yellow-300"
        >
          Voltar ao Arquivo
        </Link>

        <Link
          href="/homenagem"
          className="rounded-lg border border-zinc-700 bg-zinc-900/80 px-5 py-2.5 text-sm font-medium text-zinc-100 transition hover:border-yellow-400/50 hover:bg-zinc-800"
        >
          Registrar memória
        </Link>
      </div>
    </section>
  );
}
