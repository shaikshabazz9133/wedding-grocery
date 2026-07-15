"use client";

import { useState } from "react";
import type { SelectedItem, Unit } from "@/lib/types";
import { categories } from "@/lib/groceries";
import { tr, units, unitLabel } from "@/lib/i18n";
import { useAppStore } from "@/lib/store";
import { uid } from "@/lib/utils";
import { Modal } from "@/components/Modal";
import { QuantityControl } from "@/components/QuantityControl";

export function CustomItemModal({
  open,
  onClose,
  onAdd,
}: {
  open: boolean;
  onClose: () => void;
  onAdd: (item: SelectedItem) => void;
}) {
  const lang = useAppStore((s) => s.lang);
  const [name, setName] = useState("");
  const [category, setCategory] = useState(categories[categories.length - 1].id);
  const [quantity, setQuantity] = useState(1);
  const [unit, setUnit] = useState<Unit>("kg");
  const [remarks, setRemarks] = useState("");
  const [err, setErr] = useState(false);

  const reset = () => {
    setName("");
    setCategory(categories[categories.length - 1].id);
    setQuantity(1);
    setUnit("kg");
    setRemarks("");
    setErr(false);
  };

  const submit = () => {
    if (!name.trim()) {
      setErr(true);
      return;
    }
    onAdd({
      id: "custom-" + uid(),
      en: name.trim(),
      te: name.trim(),
      category,
      quantity,
      unit,
      remarks: remarks.trim() || undefined,
      custom: true,
    });
    reset();
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={tr("addCustomItem", lang)}>
      <div className="space-y-4">
        <div>
          <label className="label">{tr("itemName", lang)}</label>
          <input
            autoFocus
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErr(false);
            }}
            className={"input" + (err ? " border-red-400 ring-4 ring-red-400/15" : "")}
          />
          {err && (
            <p className="mt-1 text-xs font-medium text-red-500">
              {tr("requiredField", lang)}
            </p>
          )}
        </div>

        <div>
          <label className="label">{tr("category", lang)}</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.icon} {lang === "te" ? c.te : c.en}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label">
            {tr("quantity", lang)} & {tr("unit", lang)}
          </label>
          <QuantityControl
            quantity={quantity}
            unit={unit}
            onQuantity={setQuantity}
            onUnit={setUnit}
          />
        </div>

        <div>
          <label className="label">{tr("remarks", lang)}</label>
          <input
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            className="input"
          />
        </div>

        <div className="flex gap-3 pt-1">
          <button onClick={onClose} className="btn btn-ghost flex-1">
            {tr("cancel", lang)}
          </button>
          <button onClick={submit} className="btn btn-primary flex-1">
            {tr("addToList", lang)}
          </button>
        </div>
      </div>
    </Modal>
  );
}
