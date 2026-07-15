"use client";

import { Minus, Plus } from "lucide-react";
import type { Unit } from "@/lib/types";
import { units, unitLabel } from "@/lib/i18n";
import { useAppStore } from "@/lib/store";

export function QuantityControl({
  quantity,
  unit,
  step = 1,
  onQuantity,
  onUnit,
}: {
  quantity: number;
  unit: Unit;
  step?: number;
  onQuantity: (q: number) => void;
  onUnit: (u: Unit) => void;
}) {
  const lang = useAppStore((s) => s.lang);
  const dec = () => onQuantity(Math.max(0, +(quantity - step).toFixed(2)));
  const inc = () => onQuantity(+(quantity + step).toFixed(2));

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center rounded-2xl border border-maroon-200 bg-white/70 dark:border-white/10 dark:bg-white/5">
        <button
          onClick={dec}
          className="flex h-11 w-11 items-center justify-center rounded-l-2xl text-maroon-600 transition hover:bg-maroon-50 active:scale-90 dark:text-maroon-200 dark:hover:bg-white/10"
          aria-label="decrease"
        >
          <Minus className="h-5 w-5" strokeWidth={2.5} />
        </button>
        <input
          type="number"
          inputMode="decimal"
          value={quantity}
          onChange={(e) => onQuantity(Math.max(0, Number(e.target.value)))}
          className="h-11 w-14 border-x border-maroon-200 bg-transparent text-center text-base font-bold text-maroon-900 outline-none dark:border-white/10 dark:text-maroon-50"
        />
        <button
          onClick={inc}
          className="flex h-11 w-11 items-center justify-center rounded-r-2xl text-maroon-600 transition hover:bg-maroon-50 active:scale-90 dark:text-maroon-200 dark:hover:bg-white/10"
          aria-label="increase"
        >
          <Plus className="h-5 w-5" strokeWidth={2.5} />
        </button>
      </div>
      <select
        value={unit}
        onChange={(e) => onUnit(e.target.value as Unit)}
        className="h-11 rounded-2xl border border-maroon-200 bg-white/70 px-2 text-sm font-semibold text-maroon-800 outline-none focus:border-gold-400 dark:border-white/10 dark:bg-white/5 dark:text-maroon-50"
      >
        {units.map((u) => (
          <option key={u} value={u}>
            {unitLabel(u, lang)}
          </option>
        ))}
      </select>
    </div>
  );
}
