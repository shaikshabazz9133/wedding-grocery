"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Save,
  ClipboardList,
  ShoppingBasket,
  CheckCircle2,
  Package,
} from "lucide-react";
import type { SelectedItem, WeddingList } from "@/lib/types";
import { tr } from "@/lib/i18n";
import { useAppStore } from "@/lib/store";
import { uid } from "@/lib/utils";
import { DetailsForm } from "@/components/DetailsForm";
import { GrocerySelector } from "@/components/GrocerySelector";
import { ReviewList } from "@/components/ReviewList";
import { useToast } from "@/components/Toast";

type Draft = Omit<WeddingList, "items" | "createdAt" | "updatedAt">;

const emptyDraft = (): Draft => ({
  id: "",
  customerName: "",
  brideName: "",
  groomName: "",
  functionName: "",
  eventDate: "",
  place: "",
  mobile: "",
  guests: undefined,
  notes: "",
  preparedBy: "",
  customFields: [],
});

function CreateInner() {
  const router = useRouter();
  const params = useSearchParams();
  const editId = params.get("edit");
  const lang = useAppStore((s) => s.lang);
  const hydrated = useAppStore((s) => s.hydrated);
  const getList = useAppStore((s) => s.getList);
  const saveList = useAppStore((s) => s.saveList);
  const { toast } = useToast();

  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>(emptyDraft());
  const [selected, setSelected] = useState<Record<string, SelectedItem>>({});
  const [loaded, setLoaded] = useState(false);

  // Load existing list for editing
  useEffect(() => {
    if (!hydrated || loaded) return;
    if (editId) {
      const existing = getList(editId);
      if (existing) {
        const { items, createdAt, updatedAt, ...rest } = existing;
        setDraft({ ...emptyDraft(), ...rest });
        const map: Record<string, SelectedItem> = {};
        items.forEach((i) => (map[i.id] = i));
        setSelected(map);
      }
    }
    setLoaded(true);
  }, [hydrated, editId, getList, loaded]);

  const setItem = (item: SelectedItem) =>
    setSelected((prev) => ({ ...prev, [item.id]: item }));
  const removeItem = (id: string) =>
    setSelected((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });

  const items = useMemo(() => Object.values(selected), [selected]);

  const goNext = () => {
    setStep((s) => Math.min(2, s + 1));
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const goBack = () => {
    setStep((s) => Math.max(0, s - 1));
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSave = () => {
    // strip empty custom fields
    const cleaned = {
      ...draft,
      customFields: (draft.customFields ?? []).filter(
        (f) => f.label.trim() || f.value.trim(),
      ),
    };
    const id = saveList({
      ...cleaned,
      id: draft.id || uid(),
      items,
      createdAt: "",
      updatedAt: "",
    });
    toast(tr("listSaved", lang), "success");
    router.push(`/list/${id}`);
  };

  const steps = [
    { key: "step2", icon: <ShoppingBasket className="h-5 w-5" /> },
    { key: "optionalDetails", icon: <ClipboardList className="h-5 w-5" /> },
    { key: "step3", icon: <CheckCircle2 className="h-5 w-5" /> },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/70 text-maroon-700 shadow-sm transition hover:bg-white dark:bg-white/10 dark:text-maroon-100"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-xl font-extrabold text-maroon-900 dark:text-maroon-50">
          {editId ? tr("edit", lang) : tr("createList", lang)}
        </h1>
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-2">
        {steps.map((s, i) => (
          <div key={s.key} className="flex flex-1 items-center gap-2">
            <button
              onClick={() => setStep(i)}
              className={
                "flex flex-1 items-center gap-2 rounded-2xl px-3 py-2.5 text-sm font-bold transition " +
                (i === step
                  ? "bg-gradient-to-br from-maroon-600 to-maroon-800 text-white shadow-soft"
                  : i < step
                    ? "bg-gold-100 text-gold-800 dark:bg-gold-500/20 dark:text-gold-200"
                    : "bg-white/50 text-maroon-400 dark:bg-white/5")
              }
            >
              <span className="shrink-0">{s.icon}</span>
              <span className="hidden truncate sm:inline">{tr(s.key, lang)}</span>
            </button>
          </div>
        ))}
      </div>

      <motion.div
        key={step}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        {step === 0 && (
          <GrocerySelector selected={selected} setItem={setItem} removeItem={removeItem} />
        )}
        {step === 1 && (
          <DetailsForm draft={draft} onChange={(p) => setDraft((d) => ({ ...d, ...p }))} />
        )}
        {step === 2 && <ReviewList draft={draft} items={items} />}
      </motion.div>

      {/* Nav buttons */}
      <div className="sticky bottom-24 z-20 flex gap-3 md:bottom-4">
        {step > 0 && (
          <button onClick={goBack} className="btn btn-ghost flex-1 shadow-soft">
            <ArrowLeft className="h-5 w-5" />
            {tr("back", lang)}
          </button>
        )}
        {step < 2 ? (
          <button onClick={goNext} className="btn btn-primary flex-[2]">
            {step === 0 && (
              <span className="flex items-center gap-1">
                <Package className="h-5 w-5" />
                {items.length}
              </span>
            )}
            {step === 1 ? tr("next", lang) : tr("next", lang)}
            <ArrowRight className="h-5 w-5" />
          </button>
        ) : (
          <button onClick={handleSave} className="btn btn-gold flex-[2]">
            <Save className="h-5 w-5" />
            {tr("save", lang)}
          </button>
        )}
      </div>
    </div>
  );
}

export default function CreatePage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-maroon-400">…</div>}>
      <CreateInner />
    </Suspense>
  );
}
