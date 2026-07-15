"use client";

import {
  User,
  Heart,
  PartyPopper,
  Calendar,
  MapPin,
  Phone,
  Users,
  StickyNote,
  ChefHat,
  Plus,
  X,
  SlidersHorizontal,
} from "lucide-react";
import type { CustomField, WeddingList } from "@/lib/types";
import { tr } from "@/lib/i18n";
import { useAppStore } from "@/lib/store";
import { uid } from "@/lib/utils";

type Draft = Omit<WeddingList, "items" | "createdAt" | "updatedAt">;

export function DetailsForm({
  draft,
  onChange,
}: {
  draft: Draft;
  onChange: (patch: Partial<Draft>) => void;
}) {
  const lang = useAppStore((s) => s.lang);
  const customFields = draft.customFields ?? [];

  const field = (
    key: keyof Draft,
    labelKey: string,
    icon: React.ReactNode,
    opts?: {
      type?: string;
      placeholder?: string;
      inputMode?: "text" | "numeric" | "tel";
    },
  ) => (
    <div>
      <label className="label flex items-center gap-1.5">
        <span className="text-maroon-500">{icon}</span>
        {tr(labelKey, lang)}
      </label>
      <input
        type={opts?.type ?? "text"}
        inputMode={opts?.inputMode}
        value={(draft[key] as string | number) ?? ""}
        onChange={(e) =>
          onChange({
            [key]:
              opts?.type === "number"
                ? e.target.value === ""
                  ? undefined
                  : Number(e.target.value)
                : e.target.value,
          } as Partial<Draft>)
        }
        placeholder={opts?.placeholder}
        className="input"
      />
    </div>
  );

  const updateCustom = (id: string, patch: Partial<CustomField>) =>
    onChange({
      customFields: customFields.map((f) =>
        f.id === id ? { ...f, ...patch } : f,
      ),
    });
  const addCustom = () =>
    onChange({
      customFields: [...customFields, { id: uid(), label: "", value: "" }],
    });
  const removeCustom = (id: string) =>
    onChange({ customFields: customFields.filter((f) => f.id !== id) });

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2 rounded-3xl bg-gold-100/70 px-4 py-3 text-sm font-medium text-gold-800 dark:bg-gold-500/15 dark:text-gold-200">
        <SlidersHorizontal className="mt-0.5 h-4 w-4 shrink-0" />
        {tr("detailsHint", lang)}
      </div>

      <div className="glass rounded-4xl p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {field("customerName", "customerName", <User className="h-4 w-4" />)}
          {field("functionName", "functionName", <PartyPopper className="h-4 w-4" />)}
          {field("brideName", "brideName", <Heart className="h-4 w-4" />)}
          {field("groomName", "groomName", <Heart className="h-4 w-4" />)}
          {field("eventDate", "eventDate", <Calendar className="h-4 w-4" />, {
            type: "date",
          })}
          {field("place", "place", <MapPin className="h-4 w-4" />)}
          {field("mobile", "mobile", <Phone className="h-4 w-4" />, {
            type: "tel",
            inputMode: "tel",
            placeholder: "9XXXXXXXXX",
          })}
          {field("guests", "guests", <Users className="h-4 w-4" />, {
            type: "number",
            inputMode: "numeric",
          })}
          {field("preparedBy", "preparedBy", <ChefHat className="h-4 w-4" />)}
        </div>

        <div className="mt-4">
          <label className="label flex items-center gap-1.5">
            <span className="text-maroon-500">
              <StickyNote className="h-4 w-4" />
            </span>
            {tr("notes", lang)}
          </label>
          <textarea
            value={draft.notes ?? ""}
            onChange={(e) => onChange({ notes: e.target.value })}
            rows={3}
            className="input resize-none"
          />
        </div>
      </div>

      {/* Custom user-defined fields */}
      <div className="glass rounded-4xl p-5">
        <p className="mb-3 flex items-center gap-2 text-sm font-bold text-maroon-800 dark:text-maroon-100">
          <Plus className="h-4 w-4 text-gold-600" />
          {tr("extraDetails", lang)}
        </p>

        {customFields.length > 0 && (
          <div className="mb-3 space-y-2">
            {customFields.map((f) => (
              <div key={f.id} className="flex items-center gap-2">
                <input
                  value={f.label}
                  onChange={(e) => updateCustom(f.id, { label: e.target.value })}
                  placeholder={tr("fieldLabel", lang)}
                  className="input flex-1"
                />
                <input
                  value={f.value}
                  onChange={(e) => updateCustom(f.id, { value: e.target.value })}
                  placeholder={tr("fieldValue", lang)}
                  className="input flex-1"
                />
                <button
                  onClick={() => removeCustom(f.id)}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-500 transition hover:bg-red-100 dark:bg-red-500/10"
                  aria-label={tr("delete", lang)}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            ))}
          </div>
        )}

        <button onClick={addCustom} className="btn btn-ghost w-full border border-dashed border-maroon-200 dark:border-white/10">
          <Plus className="h-5 w-5" />
          {tr("addField", lang)}
        </button>
      </div>
    </div>
  );
}
