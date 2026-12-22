// hook personalizados

"use client";

import { useCallback, useSyncExternalStore } from "react";
import type {
  Tribute,
  TributeFormData,
} from "../../domain/tribute/tribute.types";
import { tributeRepository } from "@/infrastructure/repositories/tribute.repository";

// implementa 1 mecanismo de cache em memória
// fora do ciclo de vida do react
// coloco por causa do  useSyncExternalStore
const EMPTY_TRIBUTES: Tribute[] = [];
let cachedRaw: string | null = null;
let cachedSnapshot: Tribute[] = EMPTY_TRIBUTES;
const listeners = new Set<() => void>();

// funções puras
function emitChange() {
  cachedRaw = null;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  const onStorage = (event: StorageEvent) => {
    if (event.key === "@starwars50:tributes") {
      emitChange();
    }
  };

  window.addEventListener("storage", onStorage);
  // função de cleanup
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

// esta é a fn q o useSyncExternalStore chama p ler o estado atual do localStorage
// devolve um array de Tribute como uma referencia ok para o React.
function getSnapshot(): Tribute[] {
  if (typeof window === "undefined") return EMPTY_TRIBUTES;
  const raw = window.localStorage.getItem("@starwars50:tributes");
  if (raw === cachedRaw) return cachedSnapshot;
  cachedRaw = raw;
  cachedSnapshot = raw ? (JSON.parse(raw) as Tribute[]) : EMPTY_TRIBUTES;
  return cachedSnapshot;
}

//fallback
function getServerSnapshot(): Tribute[] {
  return EMPTY_TRIBUTES;
}

export function useTributes() {
  const tributes = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const addTribute = useCallback((data: TributeFormData) => {
    const created = tributeRepository.create(data);
    emitChange();
    return created;
  }, []);

  const removeTribute = useCallback((id: string) => {
    tributeRepository.delete(id);
    emitChange();
  }, []);

  return {
    tributes,
    isLoading: false,
    addTribute,
    removeTribute,
  };
}
