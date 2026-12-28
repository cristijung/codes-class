"use client";

import Link from "next/link";
import { useTributes } from "@/application/hooks/useTributes";
import { TributeCard } from "@/presentation/components/TributeCard";

const milestones = [
  { year: "1977", title: "Episódio IV — Uma Nova Esperança" },
  { year: "1999", title: "Início da Trilogia Prelúdio" },
  { year: "2019", title: "Série The Mandalorian & nova era no streaming" },
  { year: "2027", title: "50 anos de Guerra das Estrelas" },
];

export default function HomePage() {
  const { tributes, isLoading, removeTribute } = useTributes();

  return (
    <>
    <div className="space-y-12">
      <section className="rounded-2xl border border-yellow-500/25 bg-linear-to-b from-zinc-900 to-zinc-950 p-8">
        <p className="text-xs font-semibold tracking-[0.25em] text-yellow-400 uppercase">
          Há muito tempo, numa galáxia muito distante...
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
          50 Anos de Guerra das Estrelas
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-zinc-300 sm:text-base">
          Celebre meio século de *Star Wars* explorando os marcos da saga e
          registrando memórias no arquivo local.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {milestones.map((item) => (
            <div
              key={item.year}
              className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-4"
            >
              <span className="text-sm font-bold text-yellow-400">
                {item.year}
              </span>
              <p className="mt-1 text-xs text-zinc-300">{item.title}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Registros da Comunidade</h2>
          <Link
            href="/homenagem"
            className="text-sm font-semibold text-yellow-400 hover:underline"
          >
            + Nova homenagem
          </Link>
        </div>

        {isLoading ? (
          <p className="text-sm text-zinc-400">Carregando arquivo...</p>
        ) : tributes.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-800 p-10 text-center">
            <p className="text-sm text-zinc-400">
              Nenhuma homenagem registrada ainda.
            </p>
            <Link
              href="/homenagem"
              className="mt-4 inline-block rounded-lg bg-yellow-400 px-4 py-2 text-sm font-semibold text-zinc-950"
            >
              Criar o primeiro registro
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {tributes.map((tribute) => (
              <TributeCard
                key={tribute.id}
                tribute={tribute}
                onDelete={removeTribute}
              />
            ))}
          </div>
        
        )}
      </section>
    </div> 
    
     </>
  );
}
