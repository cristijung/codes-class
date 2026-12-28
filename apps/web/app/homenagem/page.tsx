"use client";

import { useState } from "react";
import Link from "next/link";
import { useTributes } from "@/application/hooks/useTributes";
import { TributeForm } from "@/presentation/components/TributeForm";
import type { TributeFormData } from "@/domain/tribute/tribute.types";

export default function HomenagemPage() {
  const { addTribute } = useTributes();
  const [savedName, setSavedName] = useState<string | null>(null);

  function handleSave(data: TributeFormData) {
    addTribute(data);
    setSavedName(data.authorName);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-yellow-400">
            Registrar Homenagem
          </h1>
          <p className="text-sm text-zinc-400">
            Validação com Zod + React Hook Form em camadas.
          </p>
        </div>
        <Link
          href="/"
          className="text-sm text-zinc-300 underline hover:text-white"
        >
          Voltar ao arquivo
        </Link>
      </div>

      {savedName && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-4 text-sm text-emerald-200">
          Memória de <strong>{savedName}</strong> salva!{" "}
          <Link href="/" className="underline">
            Ver no arquivo
          </Link>
          .
        </div>
      )}

      <TributeForm onSave={handleSave} />
    </div>
  );
}
