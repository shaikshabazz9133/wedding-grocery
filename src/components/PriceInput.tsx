"use client";

import { currency, tr } from "@/lib/i18n";
import { useAppStore } from "@/lib/store";

export function PriceInput({
  price,
  onChange,
}: {
  price?: number;
  onChange: (price: number | undefined) => void;
}) {
  const lang = useAppStore((s) => s.lang);
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-maroon-400">
        {currency}
      </span>
      <input
        type="number"
        inputMode="decimal"
        value={price ?? ""}
        onChange={(e) =>
          onChange(e.target.value === "" ? undefined : Number(e.target.value))
        }
        placeholder={tr("addPrice", lang)}
        className="h-11 w-full rounded-2xl border border-maroon-200 bg-white/70 pl-7 pr-3 text-sm font-semibold text-maroon-900 outline-none transition placeholder:font-normal placeholder:text-maroon-300 focus:border-gold-400 focus:ring-4 focus:ring-gold-400/20 dark:border-white/10 dark:bg-white/5 dark:text-maroon-50"
      />
    </div>
  );
}
