import type { ExportScope, Lang, WeddingList } from "./types";
import { categories, itemName, filterByScope } from "./groceries";
import { tr, unitLabel, currency } from "./i18n";
import { formatDate } from "./utils";

/** Capture a DOM node and export as a multi-page A4 PDF. Preserves Telugu
 *  because we rasterize the browser-rendered node. */
export async function exportElementToPdf(el: HTMLElement, filename: string) {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import("html2canvas"),
    import("jspdf"),
  ]);

  const canvas = await html2canvas(el, {
    scale: 2,
    backgroundColor: "#ffffff",
    useCORS: true,
    logging: false,
  });

  const pdf = new jsPDF("p", "mm", "a4");
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();
  const imgW = pageW;
  const imgH = (canvas.height * imgW) / canvas.width;

  let heightLeft = imgH;
  let position = 0;
  const imgData = canvas.toDataURL("image/jpeg", 0.92);

  pdf.addImage(imgData, "JPEG", 0, position, imgW, imgH);
  heightLeft -= pageH;

  while (heightLeft > 0) {
    position -= pageH;
    pdf.addPage();
    pdf.addImage(imgData, "JPEG", 0, position, imgW, imgH);
    heightLeft -= pageH;
  }

  pdf.save(filename);
}

/** Plain-text summary for WhatsApp / clipboard share (scope-aware). */
export function buildShareText(
  list: WeddingList,
  lang: Lang,
  scope: ExportScope = "all",
): string {
  const lines: string[] = [];
  const items = filterByScope(list.items, scope);
  const scopeTitle =
    scope === "vegetables"
      ? tr("vegetablesList", lang)
      : scope === "groceries"
        ? tr("groceriesList", lang)
        : tr("groceryListTitle", lang);
  const title =
    list.functionName ||
    [list.brideName, list.groomName].filter(Boolean).join(" & ") ||
    list.customerName ||
    scopeTitle;
  const showPrice = items.some((i) => i.price && i.price > 0);

  lines.push(`🍲 ${tr("appName", lang)}`);
  lines.push(`*${title}* — ${scopeTitle}`);
  if (list.brideName || list.groomName)
    lines.push(`💑 ${[list.brideName, list.groomName].filter(Boolean).join(" & ")}`);
  if (list.customerName) lines.push(`👤 ${list.customerName}`);
  if (list.eventDate) lines.push(`📅 ${formatDate(list.eventDate, lang)}`);
  if (list.place) lines.push(`📍 ${list.place}`);
  if (list.guests) lines.push(`👥 ${list.guests}`);
  (list.customFields ?? []).forEach((f) => {
    if (f.label || f.value) lines.push(`▪️ ${f.label}: ${f.value}`);
  });
  lines.push("");

  categories.forEach((cat) => {
    const catItems = items.filter((i) => i.category === cat.id);
    if (catItems.length === 0) return;
    lines.push(`${cat.icon} *${lang === "te" ? cat.te : cat.en}*`);
    catItems.forEach((it) => {
      const price = it.price ? `  (${currency}${it.price})` : "";
      lines.push(
        `  • ${itemName(it, lang)} — ${it.quantity} ${unitLabel(it.unit, lang)}${price}`,
      );
    });
    lines.push("");
  });

  lines.push(`${tr("totalItems", lang)}: ${items.length}`);
  if (showPrice) {
    const total = items.reduce((a, i) => a + (i.price || 0), 0);
    lines.push(`${tr("grandTotal", lang)}: ${currency}${total}`);
  }
  if (list.notes) lines.push(`📝 ${list.notes}`);
  if (list.preparedBy) lines.push(`👨‍🍳 ${list.preparedBy}`);

  return lines.join("\n");
}
