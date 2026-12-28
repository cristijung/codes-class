import type { Tribute } from "@/domain/tribute/tribute.types";

interface TributeCardProps {
  tribute: Tribute;
  onDelete: (id: string) => void;
}

const forceBadgeStyles: Record<Tribute["forceSide"], string> = {
  Luz: "border-sky-500/40 bg-sky-950/20 text-sky-300",
  Sombrio: "border-red-500/40 bg-red-950/20 text-red-300",
  Cinza: "border-yellow-400/40 bg-yellow-950/20 text-yellow-300",
};

export function TributeCard({ tribute, onDelete }: TributeCardProps) {
  const formattedDate = new Date(tribute.createdAt).toLocaleDateString("pt-BR");

  return (
    <article className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-950/85 p-5 shadow-md shadow-black/40 backdrop-blur-sm">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-zinc-100">
              {tribute.authorName}
            </h3>
            <p className="text-xs text-zinc-400">
              {tribute.favoriteEra} • Memória de {tribute.releaseYearMemory}
            </p>
          </div>

          <span
            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${forceBadgeStyles[tribute.forceSide]}`}
          >
            {tribute.forceSide}
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-zinc-200">
          {tribute.message}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-zinc-800/80 pt-3 text-xs text-zinc-400">
        <span>
          Personagem:{" "}
          <strong className="font-medium text-zinc-200">
            {tribute.favoriteCharacter}
          </strong>{" "}
          • {formattedDate}
        </span>

        <button
          type="button"
          onClick={() => onDelete(tribute.id)}
          className="rounded-md px-2 py-1 text-red-400 transition hover:bg-red-950/40 hover:text-red-300"
        >
          Remover
        </button>
      </div>
    </article>
  );
}
