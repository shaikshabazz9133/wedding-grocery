"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Lang, WeddingList } from "./types";
import { uid } from "./utils";

interface AppState {
  lists: WeddingList[];
  lang: Lang;
  hydrated: boolean;

  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  setHydrated: () => void;

  saveList: (list: WeddingList) => string;
  getList: (id: string) => WeddingList | undefined;
  deleteList: (id: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      lists: [],
      lang: "te",
      hydrated: false,

      setLang: (lang) => set({ lang }),
      toggleLang: () => set({ lang: get().lang === "te" ? "en" : "te" }),
      setHydrated: () => set({ hydrated: true }),

      saveList: (list) => {
        const now = new Date().toISOString();
        const id = list.id || uid();
        const existing = get().lists.find((l) => l.id === id);
        const record: WeddingList = {
          ...list,
          id,
          createdAt: existing?.createdAt || list.createdAt || now,
          updatedAt: now,
        };
        set((state) => {
          const others = state.lists.filter((l) => l.id !== id);
          return { lists: [record, ...others] };
        });
        return id;
      },

      getList: (id) => get().lists.find((l) => l.id === id),

      deleteList: (id) =>
        set((state) => ({ lists: state.lists.filter((l) => l.id !== id) })),
    }),
    {
      name: "wedding-grocery-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ lists: state.lists, lang: state.lang }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    },
  ),
);
