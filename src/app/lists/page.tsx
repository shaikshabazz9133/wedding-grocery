"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, ListChecks } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { tr } from "@/lib/i18n";
import { ListCard } from "@/components/ListCard";
import { FadeIn, Skeleton, EmptyState } from "@/components/ui";
import { useToast } from "@/components/Toast";

export default function ListsPage() {
  const lang = useAppStore((s) => s.lang);
  const lists = useAppStore((s) => s.lists);
  const hydrated = useAppStore((s) => s.hydrated);
  const deleteList = useAppStore((s) => s.deleteList);
  const { toast } = useToast();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return lists;
    return lists.filter((l) =>
      [l.functionName, l.customerName, l.brideName, l.groomName, l.place, l.mobile]
        .filter(Boolean)
        .some((v) => v!.toLowerCase().includes(q)),
    );
  }, [lists, query]);

  const handleDelete = (id: string) => {
    deleteList(id);
    toast(tr("listDeleted", lang), "info");
  };

  return (
    <div className="space-y-5">
      <FadeIn>
        <h1 className="flex items-center gap-2 text-2xl font-extrabold text-maroon-900 dark:text-maroon-50">
          <ListChecks className="h-7 w-7 text-maroon-600" />
          {tr("previousLists", lang)}
        </h1>
      </FadeIn>

      <FadeIn delay={0.05}>
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-maroon-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tr("search", lang)}
            className="input pl-12"
          />
        </div>
      </FadeIn>

      {!hydrated ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-40 w-full" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        query ? (
          <EmptyState emoji="🔍" title={tr("noResults", lang)} />
        ) : (
          <EmptyState
            emoji="🍲"
            title={tr("noLists", lang)}
            subtitle={tr("noListsSub", lang)}
          />
        )
      ) : (
        <motion.div layout className="grid gap-4 sm:grid-cols-2">
          {filtered.map((list, i) => (
            <ListCard key={list.id} list={list} onDelete={handleDelete} index={i} />
          ))}
        </motion.div>
      )}
    </div>
  );
}
