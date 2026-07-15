"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Users, Package, Trash2, ChevronRight } from "lucide-react";
import type { WeddingList } from "@/lib/types";
import { tr } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";
import { useAppStore } from "@/lib/store";

export function ListCard({
  list,
  onDelete,
  index = 0,
}: {
  list: WeddingList;
  onDelete?: (id: string) => void;
  index?: number;
}) {
  const lang = useAppStore((s) => s.lang);
  const title =
    list.functionName ||
    [list.brideName, list.groomName].filter(Boolean).join(" & ") ||
    list.customerName ||
    tr("newList", lang);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link href={`/list/${list.id}`}>
        <div className="group glass relative overflow-hidden rounded-4xl p-5 transition hover:shadow-glow">
          <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-gold-300/30 to-maroon-400/20 blur-2xl" />
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-lg font-extrabold text-maroon-900 dark:text-maroon-50">
                {title}
              </h3>
              {list.customerName && list.customerName !== title && (
                <p className="truncate text-sm text-maroon-500 dark:text-maroon-300">
                  {list.customerName}
                </p>
              )}
              {(list.brideName || list.groomName) && (
                <p className="mt-0.5 truncate text-sm font-medium text-gold-700 dark:text-gold-300">
                  💑 {[list.brideName, list.groomName].filter(Boolean).join(" & ")}
                </p>
              )}
            </div>
            {onDelete && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  onDelete(list.id);
                }}
                className="rounded-xl p-2 text-maroon-300 opacity-0 transition hover:bg-red-50 hover:text-red-500 group-hover:opacity-100 dark:hover:bg-red-500/10"
                aria-label={tr("delete", lang)}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {list.eventDate && (
              <span className="chip">
                <Calendar className="h-3.5 w-3.5" />
                {formatDate(list.eventDate, lang)}
              </span>
            )}
            {!!list.guests && list.guests > 0 && (
              <span className="chip">
                <Users className="h-3.5 w-3.5" />
                {list.guests}
              </span>
            )}
            <span className="chip">
              <Package className="h-3.5 w-3.5" />
              {list.items.length} {tr("totalItems", lang)}
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-maroon-400 dark:text-maroon-400">
              {tr("createdOn", lang)}: {formatDate(list.createdAt, lang)}
            </span>
            <ChevronRight className="h-5 w-5 text-maroon-300 transition group-hover:translate-x-1 group-hover:text-maroon-600" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
