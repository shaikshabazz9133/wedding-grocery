"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Plus, Check, ChevronDown, PlusCircle, Trash2 } from "lucide-react";
import type { SelectedItem, Unit } from "@/lib/types";
import {
  categories,
  groceryItems,
  itemsByCategory,
  itemName,
  categoryName,
} from "@/lib/groceries";
import { tr } from "@/lib/i18n";
import { useAppStore } from "@/lib/store";
import { CustomItemModal } from "@/components/CustomItemModal";
import { QuantityControl } from "@/components/QuantityControl";
import { PriceInput } from "@/components/PriceInput";
import { useToast } from "@/components/Toast";

interface Props {
  selected: Record<string, SelectedItem>;
  setItem: (item: SelectedItem) => void;
  removeItem: (id: string) => void;
}

export function GrocerySelector({ selected, setItem, removeItem }: Props) {
  const lang = useAppStore((s) => s.lang);
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [openCat, setOpenCat] = useState<string | null>(categories[0].id);
  const [customOpen, setCustomOpen] = useState(false);

  const q = query.trim().toLowerCase();

  // Search matches Telugu + English (bi-directional)
  const searchResults = useMemo(() => {
    if (!q) return null;
    return groceryItems.filter(
      (i) =>
        i.en.toLowerCase().includes(q) ||
        i.te.toLowerCase().includes(q) ||
        i.te.includes(query.trim()),
    );
  }, [q, query]);

  const selectedCount = Object.keys(selected).length;

  const countInCategory = (catId: string) =>
    Object.values(selected).filter((s) => s.category === catId).length;

  const customInCategory = (catId: string) =>
    Object.values(selected).filter((s) => s.custom && s.category === catId);

  // Renders an always-selected custom item (with a delete button, since it
  // can't be re-added from the catalog).
  const renderCustomRow = (sel: SelectedItem) => (
    <div
      key={sel.id}
      className="flex flex-col gap-3 rounded-3xl border border-gold-300 bg-gold-50/70 p-3 transition dark:border-gold-500/30 dark:bg-gold-500/10 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <span className="chip shrink-0">✏️</span>
        <div className="min-w-0">
          <p className="truncate text-base font-bold text-maroon-900 dark:text-maroon-50">
            {itemName(sel, lang)}
          </p>
          {sel.remarks && (
            <p className="truncate text-xs text-maroon-400">{sel.remarks}</p>
          )}
        </div>
      </div>
      <div className="flex w-full items-end gap-2 sm:w-auto">
        <div className="flex flex-1 flex-col gap-2 sm:flex-initial sm:items-end">
          <QuantityControl
            quantity={sel.quantity}
            unit={sel.unit}
            onQuantity={(quantity) => setItem({ ...sel, quantity })}
            onUnit={(unit) => setItem({ ...sel, unit })}
          />
          <div className="w-full sm:w-44">
            <PriceInput
              price={sel.price}
              onChange={(price) => setItem({ ...sel, price })}
            />
          </div>
        </div>
        <button
          onClick={() => removeItem(sel.id)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-500 transition hover:bg-red-100 dark:bg-red-500/10"
          aria-label={tr("delete", lang)}
        >
          <Trash2 className="h-5 w-5" />
        </button>
      </div>
    </div>
  );

  const handleAddCustom = (item: SelectedItem) => {
    setItem(item);
    setQuery(""); // clear search so the item is visible in its category
    setOpenCat(item.category); // reveal the category it was added to
    toast(`${itemName(item, lang)} — ${tr("added", lang)}`, "success");
  };

  const renderItemRow = (def: {
    id: string;
    en: string;
    te: string;
    category: string;
    defaultUnit: Unit;
    step: number;
  }) => {
    const sel = selected[def.id];
    const isSelected = Boolean(sel);
    return (
      <div
        key={def.id}
        className={
          "flex flex-col gap-3 rounded-3xl border p-3 transition sm:flex-row sm:items-center sm:justify-between " +
          (isSelected
            ? "border-gold-300 bg-gold-50/70 dark:border-gold-500/30 dark:bg-gold-500/10"
            : "border-transparent bg-white/50 dark:bg-white/5")
        }
      >
        <div className="min-w-0 flex-1">
          <p className="truncate text-base font-bold text-maroon-900 dark:text-maroon-50">
            {itemName(def, lang)}
          </p>
          <p className="truncate text-xs text-maroon-400 dark:text-maroon-300">
            {lang === "te" ? def.en : def.te}
          </p>
        </div>

        {isSelected ? (
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:items-end">
            <QuantityControl
              quantity={sel.quantity}
              unit={sel.unit}
              step={def.step}
              onQuantity={(quantity) =>
                quantity <= 0
                  ? removeItem(def.id)
                  : setItem({ ...sel, quantity })
              }
              onUnit={(unit) => setItem({ ...sel, unit })}
            />
            <div className="w-full sm:w-44">
              <PriceInput
                price={sel.price}
                onChange={(price) => setItem({ ...sel, price })}
              />
            </div>
          </div>
        ) : (
          <button
            onClick={() =>
              setItem({
                id: def.id,
                en: def.en,
                te: def.te,
                category: def.category,
                quantity: def.step,
                unit: def.defaultUnit,
              })
            }
            className="btn btn-ghost h-11 shrink-0 px-4"
          >
            <Plus className="h-5 w-5" strokeWidth={2.5} />
            {tr("addToList", lang)}
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Search + custom */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-maroon-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tr("searchItems", lang)}
            className="input pl-12"
          />
        </div>
        <button
          onClick={() => setCustomOpen(true)}
          className="btn btn-gold shrink-0 px-4"
        >
          <PlusCircle className="h-5 w-5" />
          <span className="hidden sm:inline">{tr("addCustomItem", lang)}</span>
        </button>
      </div>

      {selectedCount > 0 && (
        <div className="flex items-center gap-2 rounded-2xl bg-maroon-100/70 px-4 py-2 text-sm font-semibold text-maroon-800 dark:bg-white/10 dark:text-maroon-100">
          <Check className="h-4 w-4 text-emerald-600" />
          {selectedCount} {tr("selectedItems", lang)}
        </div>
      )}

      {/* Search results (flat) — catalog matches + custom item matches */}
      {searchResults ? (
        (() => {
          const customMatches = Object.values(selected).filter(
            (s) =>
              s.custom &&
              (s.en.toLowerCase().includes(q) || s.te.includes(query.trim())),
          );
          if (searchResults.length === 0 && customMatches.length === 0) {
            return (
              <p className="rounded-3xl bg-white/50 py-8 text-center text-maroon-400 dark:bg-white/5">
                {tr("noResults", lang)}
              </p>
            );
          }
          return (
            <div className="space-y-2">
              {searchResults.map(renderItemRow)}
              {customMatches.map(renderCustomRow)}
            </div>
          );
        })()
      ) : (
        /* Category accordions */
        <div className="space-y-3">
          {categories.map((cat) => {
            const open = openCat === cat.id;
            const count = countInCategory(cat.id);
            return (
              <div
                key={cat.id}
                className="glass overflow-hidden rounded-4xl"
              >
                <button
                  onClick={() => setOpenCat(open ? null : cat.id)}
                  className="flex w-full items-center justify-between gap-3 p-4 text-left"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/70 text-2xl shadow-sm dark:bg-white/10">
                      {cat.icon}
                    </span>
                    <span>
                      <span className="block text-base font-extrabold text-maroon-900 dark:text-maroon-50">
                        {categoryName(cat, lang)}
                      </span>
                      <span className="block text-xs text-maroon-400 dark:text-maroon-300">
                        {itemsByCategory(cat.id).length} {tr("groceries", lang)}
                      </span>
                    </span>
                  </span>
                  <span className="flex items-center gap-2">
                    {count > 0 && (
                      <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-gold-500 px-1.5 text-xs font-bold text-white">
                        {count}
                      </span>
                    )}
                    <ChevronDown
                      className={
                        "h-5 w-5 text-maroon-400 transition " +
                        (open ? "rotate-180" : "")
                      }
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-2 border-t border-white/40 p-3 dark:border-white/10">
                        {itemsByCategory(cat.id).map(renderItemRow)}
                        {customInCategory(cat.id).map(renderCustomRow)}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}

      <CustomItemModal
        open={customOpen}
        onClose={() => setCustomOpen(false)}
        onAdd={handleAddCustom}
      />
    </div>
  );
}
