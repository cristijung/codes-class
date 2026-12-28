"use client";

import { useCallback, useEffect, useState } from "react";

interface CounterProps {
  initialCount?: number;
  step?: number;
}

export default function Counter({ initialCount = 0, step = 1 }: CounterProps) {
  // 1. useState: guardar o valor atual do counter entre as renders
  const [count, setCount] = useState<number>(initialCount);

  // 2. useEffect: sincronizar com o mundo externo (campo do contador no navegador)
  useEffect(() => {
    document.title = `Saltos: ${count} | Guerra nas Estrelas`;
  }, [count]);

  // 3. useCallBack: memoriza a função p evitar recriação desnecessária
  const increment = useCallback(() => {
    setCount((prev) => Math.max(0, prev + step));
  }, [step]);

  const decrement = useCallback(() => {
    setCount((prev) => Math.max(0, prev - step));
  }, [step]);

  const reset = useCallback(() => {
    setCount(initialCount);
  }, [initialCount]);

  return (
    <>
      <div className="rounded-xl border border-yellow-500/30 bg-zinc-950/85 p-5 text-zinc-100">
        <p className="text-xs font-semibold tracking-[0.2em] text-yellow-400 uppercase">
          Contador de Saltos no Hiperespaço
        </p>

        <p className="mt-2 text-3xl font-extrabold tabular-nums">{count}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={decrement}
            className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-sm hover:border-zinc-500"
          >
            -{step}
          </button>

          <button
            type="button"
            onClick={increment}
            className="rounded-lg bg-yellow-400 px-3 py-1.5 text-sm font-bold text-zinc-950 hover:bg-yellow-300"
          >
            +{step}
          </button>

          <button
            type="button"
            onClick={reset}
            className="rounded-lg border border-zinc-800 px-3 py-1.5 text-sm text-zinc-300 hover:bg-zinc-900"
          >
            Resetar
          </button>
        </div>
      </div>
    </>
  );
}
