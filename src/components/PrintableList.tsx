"use client";

import { forwardRef } from "react";
import type { ExportScope, Lang, WeddingList } from "@/lib/types";
import { categories, itemName, filterByScope } from "@/lib/groceries";
import { tr, unitLabel, currency } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";

const M = "#7c2d3a"; // maroon
const G = "#b07e28"; // gold

/** Clean white, print-friendly A4 layout. Rendered off-screen and used both
 *  for window.print() and html2canvas PDF capture. Supports scoped exports
 *  (full list / vegetables only / groceries only) and optional prices. */
export const PrintableList = forwardRef<
  HTMLDivElement,
  { list: WeddingList; lang: Lang; scope?: ExportScope }
>(function PrintableList({ list, lang, scope = "all" }, ref) {
  const items = filterByScope(list.items, scope);

  const scopeTitle =
    scope === "vegetables"
      ? tr("vegetablesList", lang)
      : scope === "groceries"
        ? tr("groceriesList", lang)
        : tr("groceryListTitle", lang);

  const heading =
    list.functionName ||
    [list.brideName, list.groomName].filter(Boolean).join(" & ") ||
    list.customerName ||
    scopeTitle;

  const grouped = categories
    .map((cat) => ({ cat, items: items.filter((i) => i.category === cat.id) }))
    .filter((g) => g.items.length > 0);

  const showPrice = items.some((i) => i.price && i.price > 0);
  const grandTotal = items.reduce((a, i) => a + (i.price || 0), 0);
  const custom = (list.customFields ?? []).filter((f) => f.label || f.value);

  const detail = (label: string, value?: string | number) =>
    value ? (
      <div style={{ display: "flex", gap: 6, fontSize: 13, padding: "2px 0" }}>
        <span style={{ color: M, fontWeight: 700, minWidth: 95 }}>{label}</span>
        <span style={{ color: "#222" }}>{value}</span>
      </div>
    ) : null;

  const hasDetails =
    list.customerName ||
    list.functionName ||
    list.eventDate ||
    list.place ||
    list.mobile ||
    list.guests ||
    custom.length > 0;

  return (
    <div
      ref={ref}
      style={{
        width: 760,
        margin: "0 auto",
        background: "#ffffff",
        color: "#111",
        padding: 34,
        fontFamily: "'Noto Sans Telugu','Telugu Sangam MN','Poppins',sans-serif",
      }}
    >
      {/* Decorative header */}
      <div
        style={{
          border: `2px solid ${M}`,
          borderRadius: 16,
          padding: "18px 20px",
          textAlign: "center",
          background: "linear-gradient(135deg,#fdf2f4,#fdf9ed)",
          position: "relative",
        }}
      >
        <div style={{ fontSize: 12, color: G, fontWeight: 700, letterSpacing: 2 }}>
          ❁ {tr("appName", lang)} ❁
        </div>
        <div style={{ fontSize: 27, fontWeight: 800, color: M, marginTop: 4 }}>
          {heading}
        </div>
        {(list.brideName || list.groomName) && (
          <div style={{ fontSize: 15, color: G, marginTop: 2, fontWeight: 600 }}>
            💑 {[list.brideName, list.groomName].filter(Boolean).join(" & ")}
          </div>
        )}
        <div
          style={{
            display: "inline-block",
            marginTop: 8,
            padding: "3px 14px",
            borderRadius: 999,
            background: M,
            color: "#fff",
            fontSize: 12,
            fontWeight: 700,
          }}
        >
          {scope === "vegetables" ? "🥬 " : scope === "groceries" ? "🛒 " : "📋 "}
          {scopeTitle}
        </div>
      </div>

      {/* Details */}
      {hasDetails && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "0 24px",
            margin: "16px 0",
            padding: "12px 16px",
            background: "#fbe3e8",
            borderRadius: 12,
          }}
        >
          {detail(tr("customerName", lang), list.customerName)}
          {detail(tr("functionName", lang), list.functionName)}
          {detail(tr("eventDate", lang), list.eventDate && formatDate(list.eventDate, lang))}
          {detail(tr("place", lang), list.place)}
          {detail(tr("mobile", lang), list.mobile)}
          {detail(tr("guests", lang), list.guests)}
          {custom.map((f) => detail(f.label || "•", f.value))}
        </div>
      )}

      {/* Category tables */}
      {grouped.length === 0 ? (
        <p style={{ textAlign: "center", color: "#999", padding: "30px 0" }}>
          {tr("noItemsScope", lang)}
        </p>
      ) : (
        grouped.map(({ cat, items: catItems }) => {
          const catTotal = catItems.reduce((a, i) => a + (i.price || 0), 0);
          return (
            <div key={cat.id} style={{ marginTop: 14, breakInside: "avoid" }}>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 800,
                  color: "#fff",
                  padding: "6px 12px",
                  background: M,
                  borderRadius: "8px 8px 0 0",
                }}
              >
                {cat.icon} {lang === "te" ? cat.te : cat.en}
                <span style={{ float: "right", fontWeight: 600 }}>
                  {catItems.length}
                </span>
              </div>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: 13,
                  border: "1px solid #f0dce1",
                }}
              >
                <thead>
                  <tr style={{ background: "#faf0cf", color: M, textAlign: "left" }}>
                    <th style={{ padding: "5px 10px", width: 34 }}>#</th>
                    <th style={{ padding: "5px 10px" }}>{tr("itemName", lang)}</th>
                    <th style={{ padding: "5px 10px", textAlign: "right", width: 120 }}>
                      {tr("quantity", lang)}
                    </th>
                    {showPrice && (
                      <th style={{ padding: "5px 10px", textAlign: "right", width: 90 }}>
                        {currency} {tr("price", lang)}
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {catItems.map((it, idx) => (
                    <tr
                      key={it.id}
                      style={{
                        borderTop: "1px solid #f0dce1",
                        background: idx % 2 ? "#fff" : "#fdf7f8",
                      }}
                    >
                      <td style={{ padding: "6px 10px", color: "#aaa" }}>{idx + 1}</td>
                      <td style={{ padding: "6px 10px", fontWeight: 600 }}>
                        {itemName(it, lang)}
                        {it.remarks && (
                          <span style={{ color: "#999", fontWeight: 400 }}>
                            {" — "}
                            {it.remarks}
                          </span>
                        )}
                      </td>
                      <td style={{ padding: "6px 10px", textAlign: "right", fontWeight: 700 }}>
                        {it.quantity} {unitLabel(it.unit, lang)}
                      </td>
                      {showPrice && (
                        <td style={{ padding: "6px 10px", textAlign: "right", fontWeight: 700, color: G }}>
                          {it.price ? `${currency}${it.price}` : "—"}
                        </td>
                      )}
                    </tr>
                  ))}
                  {showPrice && catTotal > 0 && (
                    <tr style={{ background: "#fdf9ed" }}>
                      <td colSpan={3} style={{ padding: "5px 10px", textAlign: "right", fontWeight: 700, color: M }}>
                        {tr("amount", lang)}
                      </td>
                      <td style={{ padding: "5px 10px", textAlign: "right", fontWeight: 800, color: M }}>
                        {currency}
                        {catTotal}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          );
        })
      )}

      {/* Totals */}
      <div
        style={{
          marginTop: 18,
          padding: "12px 16px",
          borderRadius: 12,
          background: M,
          color: "#fff",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 15,
          fontWeight: 700,
        }}
      >
        <span>
          {tr("totalItems", lang)}: {items.length}
        </span>
        {showPrice && (
          <span style={{ fontSize: 17 }}>
            {tr("grandTotal", lang)}: {currency}
            {grandTotal}
          </span>
        )}
      </div>

      {list.notes && (
        <div
          style={{
            marginTop: 12,
            padding: 12,
            background: "#fdf9ed",
            borderRadius: 10,
            fontSize: 13,
            border: "1px solid #faf0cf",
          }}
        >
          <b style={{ color: M }}>{tr("notes", lang)}:</b> {list.notes}
        </div>
      )}

      {/* Signatures */}
      <div
        style={{
          marginTop: 28,
          display: "flex",
          justifyContent: "space-between",
          fontSize: 13,
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ borderTop: `1.5px solid ${M}`, width: 170, paddingTop: 4 }}>
            {tr("preparedBy", lang)}
            {list.preparedBy ? `: ${list.preparedBy}` : ""}
          </div>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ borderTop: `1.5px solid ${M}`, width: 170, paddingTop: 4 }}>
            {tr("receivedBy", lang)}
          </div>
        </div>
      </div>
    </div>
  );
});
