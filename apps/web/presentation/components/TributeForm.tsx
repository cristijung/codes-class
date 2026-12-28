"use client";

import { useTributeForm } from "@/application/hooks/useTributeForm";
import { TributeFormData } from "@/domain/tribute/tribute.schema";

interface TributeFormProps {
  onSave: (data: TributeFormData) => void;
}

export function TributeForm({ onSave }: TributeFormProps) {
  const { register, errors, watch, handleSubmit } = useTributeForm({
    onSuccess: onSave,
  });

  const messageLength = watch("message")?.length ?? 0;

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-yellow-500/30 bg-zinc-900/70 p-6 shadow-lg shadow-black/40"
    >
      <div>
        <label className="block text-sm font-medium text-zinc-200">
          Seu nome de piloto
        </label>
        <input
          {...register("authorName")}
          placeholder="Ex.: Luke Skywalker"
          className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 focus:border-yellow-400 focus:outline-none"
        />
        {errors.authorName && (
          <p className="mt-1 text-xs text-red-400">{errors.authorName.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-zinc-200">
            Era favorita
          </label>
          <select
            {...register("favoriteEra")}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 focus:border-yellow-400 focus:outline-none"
          >
            <option value="Trilogia Original (1977-1983)">
              Trilogia Original (1977-1983)
            </option>
            <option value="Prelúdios (1999-2005)">Prelúdios (1999-2005)</option>
            <option value="Sequências (2015-2019)">Sequências (2015-2019)</option>
            <option value="Séries & Derivados">Séries & Derivados</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-200">
            Ano da memória
          </label>
          <input
            type="number"
            {...register("releaseYearMemory", { valueAsNumber: true })}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 focus:border-yellow-400 focus:outline-none"
          />
          {errors.releaseYearMemory && (
            <p className="mt-1 text-xs text-red-400">
              {errors.releaseYearMemory.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-zinc-200">
            Personagem favorito
          </label>
          <input
            {...register("favoriteCharacter")}
            placeholder="Ex.: Leia Organa, Darth Vader..."
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 focus:border-yellow-400 focus:outline-none"
          />
          {errors.favoriteCharacter && (
            <p className="mt-1 text-xs text-red-400">
              {errors.favoriteCharacter.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-200">
            Lado da Força
          </label>
          <select
            {...register("forceSide")}
            className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 focus:border-yellow-400 focus:outline-none"
          >
            <option value="Luz">Luz</option>
            <option value="Sombrio">Sombrio</option>
            <option value="Cinza">Cinza</option>
          </select>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label className="block text-sm font-medium text-zinc-200">
            Sua homenagem
          </label>
          <span className="text-xs text-zinc-400">{messageLength}/280</span>
        </div>
        <textarea
          {...register("message")}
          rows={4}
          placeholder="O que Guerra das Estrelas significa para você?"
          className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 focus:border-yellow-400 focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-yellow-400 py-3 text-sm font-bold text-zinc-950 transition hover:bg-yellow-300"
      >
        Salvar no Arquivo Galáctico
      </button>
    </form>
  );
}
