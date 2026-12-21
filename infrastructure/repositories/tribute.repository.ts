// repository
// é a camada de persistencia local do domínio
// a função é centralizar um 'crud' básico 

import type {
  Tribute,
  TributeFormData,
} from "../../domain/tribute/tribute.types";

const STORAGE_KEY = "@starwars50:tributes";

export const tributeRepository = {
  getAll(): Tribute[] {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? (JSON.parse(data) as Tribute[]) : [];
  },

  create(data: TributeFormData): Tribute {
    const tributes = this.getAll();
    const newTribute: Tribute = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([newTribute, ...tributes]),
    );
    return newTribute;
  },

  delete(id: string): void {
    const tributes = this.getAll().filter((intem) => intem.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tributes));
  },
};
