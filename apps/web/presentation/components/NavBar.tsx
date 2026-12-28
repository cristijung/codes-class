import Image from "next/image";
import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-yellow-500/20 bg-zinc-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/sw.png"
            alt="Logo Star Wars 50 Anos"
            width={64}
            height={64}
            priority
            className="h-11 w-11 rounded-lg object-contain"
          />

          <div className="flex flex-col leading-tight">
            <span className="text-xs font-semibold tracking-[0.25em] text-yellow-400 uppercase">
              1977 – 2027
            </span>
            <span className="text-lg font-bold text-zinc-100">
              Guerra das Estrelas • 50 Anos
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-3 text-sm">
          <Link
            href="/"
            className="rounded-lg px-3 py-2 text-zinc-300 transition hover:bg-zinc-900 hover:text-white"
          >
            Arquivo
          </Link>
          <Link
            href="/homenagem"
            className="rounded-lg bg-yellow-400 px-4 py-2 font-semibold text-zinc-950 transition hover:bg-yellow-300"
          >
            Registrar memória
          </Link>
        </nav>
      </div>
    </header>
  );
}
