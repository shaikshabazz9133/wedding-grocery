"use client";

import { Calendar, MapPin, Phone, Users, User, StickyNote, Tag } from "lucide-react";
import type { SelectedItem, WeddingList } from "@/lib/types";
import { categories, itemName } from "@/lib/groceries";
import { tr, unitLabel, currency } from "@/lib/i18n";
import { useAppStore } from "@/lib/store";
import { formatDate } from "@/lib/utils";

type Draft = Omit<WeddingList, "items" | "createdAt" | "updatedAt">;

export function sumPrices(items: SelectedItem[]): number {
  return items.reduce((acc, i) => acc + (i.price || 0), 0);
}
export function hasPrices(items: SelectedItem[]): boolean {
  return items.some((i) => typeof i.price === "number" && i.price > 0);
}

export function GroupedItems({ items }: { items: SelectedItem[] }) {
  const lang = useAppStore((s) => s.lang);
  const showPrice = hasPrices(items);
  const grouped = categories
    .map((cat) => ({
      cat,
      items: items.filter((i) => i.category === cat.id),
    }))
    .filter((g) => g.items.length > 0);

  if (items.length === 0) {
    return (
      <p className="rounded-3xl bg-white/50 py-8 text-center text-maroon-400 dark:bg-white/5">
        {tr("noItems", lang)}
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {grouped.map(({ cat, items: catItems }) => (
        <div key={cat.id} className="glass overflow-hidden rounded-4xl">
          <div className="flex items-center gap-2 border-b border-white/40 bg-white/40 px-4 py-2.5 dark:border-white/10 dark:bg-white/5">
            <span className="text-xl">{cat.icon}</span>
            <span className="font-extrabold text-maroon-900 dark:text-maroon-50">
              {lang === "te" ? cat.te : cat.en}
            </span>
            <span className="ml-auto chip">{catItems.length}</span>
          </div>
          <ul className="divide-y divide-white/40 dark:divide-white/10">
            {catItems.map((it) => (
              <li
                key={it.id}
                className="flex items-center justify-between gap-3 px-4 py-2.5"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold text-maroon-900 dark:text-maroon-50">
                    {itemName(it, lang)}
                  </p>
                  {it.remarks && (
                    <p className="truncate text-xs text-maroon-400">{it.remarks}</p>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="rounded-xl bg-maroon-100 px-3 py-1 text-sm font-bold text-maroon-800 dark:bg-white/10 dark:text-maroon-100">
                    {it.quantity} {unitLabel(it.unit, lang)}
                  </span>
                  {showPrice && (
                    <span className="min-w-16 rounded-xl bg-gold-100 px-2.5 py-1 text-right text-sm font-bold text-gold-800 dark:bg-gold-500/20 dark:text-gold-200">
                      {it.price ? `${currency}${it.price}` : "—"}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function ReviewList({
  draft,
  items,
}: {
  draft: Draft;
  items: SelectedItem[];
}) {
  const lang = useAppStore((s) => s.lang);
  const showPrice = hasPrices(items);
  const total = sumPrices(items);
  const custom = (draft.customFields ?? []).filter((f) => f.label || f.value);

  const title =
    draft.functionName ||
    [draft.brideName, draft.groomName].filter(Boolean).join(" & ") ||
    draft.customerName ||
    tr("groceryListTitle", lang);

  const hasAnyDetail =
    draft.customerName ||
    draft.eventDate ||
    draft.place ||
    draft.mobile ||
    draft.guests ||
    draft.brideName ||
    draft.groomName ||
    custom.length > 0;

  const detail = (icon: React.ReactNode, label: string, value?: string | number) =>
    value ? (
      <div className="flex items-center gap-2 text-sm">
        <span className="text-white/70">{icon}</span>
        <span className="text-white/70">{label}:</span>
        <span className="font-semibold text-white">{value}</span>
      </div>
    ) : null;

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-maroon-700 to-maroon-900 p-5 text-white shadow-soft">
        <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gold-400/25 blur-2xl" />
        <p className="text-xs font-semibold uppercase tracking-wide text-gold-300">
          {tr("groceryListTitle", lang)}
        </p>
        <h2 className="mt-1 text-2xl font-extrabold">{title}</h2>
        {(draft.brideName || draft.groomName) && (
          <p className="mt-1 text-gold-200">
            💑 {[draft.brideName, draft.groomName].filter(Boolean).join(" & ")}
          </p>
        )}
        {hasAnyDetail && (
          <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
            {detail(<User className="h-4 w-4" />, tr("customerName", lang), draft.customerName)}
            {detail(<Calendar className="h-4 w-4" />, tr("eventDate", lang), draft.eventDate && formatDate(draft.eventDate, lang))}
            {detail(<MapPin className="h-4 w-4" />, tr("place", lang), draft.place)}
            {detail(<Phone className="h-4 w-4" />, tr("mobile", lang), draft.mobile)}
            {detail(<Users className="h-4 w-4" />, tr("guests", lang), draft.guests)}
            {custom.map((f) =>
              f.value ? (
                <div key={f.id} className="flex items-center gap-2 text-sm">
                  <span className="text-white/70">{f.label || "•"}:</span>
                  <span className="font-semibold text-white">{f.value}</span>
                </div>
              ) : null,
            )}
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        <div className="flex flex-1 items-center justify-between rounded-2xl bg-gold-100 px-4 py-3 font-bold text-gold-800 dark:bg-gold-500/20 dark:text-gold-200">
          <span>{tr("totalItems", lang)}</span>
          <span className="text-lg">{items.length}</span>
        </div>
        {showPrice && (
          <div className="flex flex-1 items-center justify-between rounded-2xl bg-maroon-700 px-4 py-3 font-bold text-white">
            <span className="flex items-center gap-1.5">
              <Tag className="h-4 w-4" />
              {tr("grandTotal", lang)}
            </span>
            <span className="text-lg">
              {currency}
              {total}
            </span>
          </div>
        )}
      </div>

      <GroupedItems items={items} />

      {draft.notes && (
        <div className="glass flex gap-2 rounded-4xl p-4">
          <StickyNote className="h-5 w-5 shrink-0 text-gold-600" />
          <div>
            <p className="text-sm font-bold text-maroon-800 dark:text-maroon-100">
              {tr("notes", lang)}
            </p>
            <p className="text-sm text-maroon-600 dark:text-maroon-300">
              {draft.notes}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
