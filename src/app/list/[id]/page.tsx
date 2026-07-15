"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Printer,
  Share2,
  FileDown,
  Pencil,
  Trash2,
  MessageCircle,
  Link2,
  Loader2,
} from "lucide-react";
import type { ExportScope, WeddingList } from "@/lib/types";
import { tr } from "@/lib/i18n";
import { filterByScope } from "@/lib/groceries";
import { useAppStore } from "@/lib/store";
import { buildShareText, exportElementToPdf } from "@/lib/pdf";
import { ReviewList } from "@/components/ReviewList";
import { PrintableList } from "@/components/PrintableList";
import { Modal } from "@/components/Modal";
import { EmptyState, FadeIn, Skeleton } from "@/components/ui";
import { useToast } from "@/components/Toast";

export default function ViewListPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const lang = useAppStore((s) => s.lang);
  const hydrated = useAppStore((s) => s.hydrated);
  const getList = useAppStore((s) => s.getList);
  const lists = useAppStore((s) => s.lists);
  const deleteList = useAppStore((s) => s.deleteList);
  const { toast } = useToast();

  const [list, setList] = useState<WeddingList | undefined>();
  const [shareOpen, setShareOpen] = useState(false);
  const [confirmDel, setConfirmDel] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scope, setScope] = useState<ExportScope>("all");
  const printRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (hydrated) setList(getList(params.id));
  }, [hydrated, params.id, getList, lists]);

  const fileName = () => {
    const t = list?.functionName || list?.customerName || "grocery-list";
    const suffix =
      scope === "vegetables" ? "-vegetables" : scope === "groceries" ? "-groceries" : "";
    return `${t.replace(/\s+/g, "-")}${suffix}.pdf`;
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") window.print();
  };

  const handlePdf = async () => {
    if (!printRef.current) return;
    setPdfLoading(true);
    try {
      await exportElementToPdf(printRef.current, fileName());
      toast(tr("downloadPdf", lang), "success");
    } catch {
      toast("PDF error", "error");
    } finally {
      setPdfLoading(false);
    }
  };

  const handleWhatsapp = () => {
    if (!list) return;
    const text = encodeURIComponent(buildShareText(list, lang, scope));
    window.open(`https://wa.me/?text=${text}`, "_blank");
    setShareOpen(false);
  };

  const handleShareLink = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: list?.functionName, url });
      } else {
        await navigator.clipboard.writeText(url);
        toast(tr("copiedLink", lang), "success");
      }
    } catch {
      /* user cancelled */
    }
    setShareOpen(false);
  };

  const handleDelete = () => {
    if (!list) return;
    deleteList(list.id);
    toast(tr("listDeleted", lang), "info");
    router.push("/");
  };

  if (!hydrated) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-40" />
        <Skeleton className="h-44 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!list) {
    return (
      <div className="space-y-5">
        <EmptyState emoji="🤔" title={tr("noResults", lang)} />
        <Link href="/" className="btn btn-primary w-full">
          <ArrowLeft className="h-5 w-5" />
          {tr("dashboard", lang)}
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="no-print flex items-center gap-3">
        <button
          onClick={() => router.back()}
          className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/70 text-maroon-700 shadow-sm transition hover:bg-white dark:bg-white/10 dark:text-maroon-100"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="flex-1 truncate text-xl font-extrabold text-maroon-900 dark:text-maroon-50">
          {tr("view", lang)}
        </h1>
        <Link
          href={`/create?edit=${list.id}`}
          className="btn btn-ghost h-10 px-3"
        >
          <Pencil className="h-4 w-4" />
          <span className="hidden sm:inline">{tr("edit", lang)}</span>
        </Link>
      </div>

      <FadeIn>
        <ReviewList
          draft={{ ...list }}
          items={list.items}
        />
      </FadeIn>

      {/* Export scope selector */}
      <div className="no-print">
        <p className="mb-2 flex items-center gap-1.5 text-sm font-bold text-maroon-700 dark:text-maroon-200">
          {tr("exportAs", lang)}
        </p>
        <div className="grid grid-cols-3 gap-2">
          <ScopeBtn active={scope === "all"} onClick={() => setScope("all")}>
            📋 {tr("scopeAll", lang)}
          </ScopeBtn>
          <ScopeBtn
            active={scope === "vegetables"}
            onClick={() => setScope("vegetables")}
            count={filterByScope(list.items, "vegetables").length}
          >
            🥬 {tr("scopeVegetables", lang)}
          </ScopeBtn>
          <ScopeBtn
            active={scope === "groceries"}
            onClick={() => setScope("groceries")}
            count={filterByScope(list.items, "groceries").length}
          >
            🛒 {tr("scopeGroceries", lang)}
          </ScopeBtn>
        </div>
      </div>

      {/* Action bar */}
      <div className="no-print sticky bottom-24 z-20 grid grid-cols-4 gap-2 rounded-4xl border border-white/50 bg-white/80 p-2 shadow-glow backdrop-blur-xl dark:border-white/10 dark:bg-maroon-950/80 md:bottom-4">
        <ActionBtn onClick={handlePrint} icon={<Printer className="h-5 w-5" />}>
          {tr("print", lang)}
        </ActionBtn>
        <ActionBtn
          onClick={handlePdf}
          icon={
            pdfLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <FileDown className="h-5 w-5" />
            )
          }
        >
          {tr("pdf", lang)}
        </ActionBtn>
        <ActionBtn
          onClick={() => setShareOpen(true)}
          icon={<Share2 className="h-5 w-5" />}
        >
          {tr("share", lang)}
        </ActionBtn>
        <ActionBtn
          onClick={() => setConfirmDel(true)}
          icon={<Trash2 className="h-5 w-5" />}
          danger
        >
          {tr("delete", lang)}
        </ActionBtn>
      </div>

      {/* Share modal */}
      <Modal open={shareOpen} onClose={() => setShareOpen(false)} title={tr("share", lang)}>
        <div className="space-y-3">
          <button
            onClick={handleWhatsapp}
            className="btn w-full justify-start bg-emerald-500 text-white hover:bg-emerald-600"
          >
            <MessageCircle className="h-5 w-5" />
            {tr("shareWhatsapp", lang)}
          </button>
          <button onClick={handlePdf} className="btn btn-primary w-full justify-start">
            <FileDown className="h-5 w-5" />
            {tr("downloadPdf", lang)}
          </button>
          <button onClick={handleShareLink} className="btn btn-ghost w-full justify-start">
            <Link2 className="h-5 w-5" />
            {tr("shareLink", lang)}
          </button>
        </div>
      </Modal>

      {/* Delete confirm */}
      <Modal open={confirmDel} onClose={() => setConfirmDel(false)} title={tr("confirmDelete", lang)}>
        <div className="flex gap-3">
          <button onClick={() => setConfirmDel(false)} className="btn btn-ghost flex-1">
            {tr("cancel", lang)}
          </button>
          <button
            onClick={handleDelete}
            className="btn flex-1 bg-red-500 text-white hover:bg-red-600"
          >
            <Trash2 className="h-5 w-5" />
            {tr("delete", lang)}
          </button>
        </div>
      </Modal>

      {/* Off-screen printable layout (portaled to body for clean print + PDF) */}
      {mounted &&
        createPortal(
          <div id="print-root">
            <PrintableList ref={printRef} list={list} lang={lang} scope={scope} />
          </div>,
          document.body,
        )}
    </div>
  );
}

function ScopeBtn({
  active,
  onClick,
  count,
  children,
}: {
  active: boolean;
  onClick: () => void;
  count?: number;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={
        "relative flex items-center justify-center gap-1 rounded-2xl px-2 py-2.5 text-xs font-bold transition active:scale-95 " +
        (active
          ? "bg-gradient-to-br from-maroon-600 to-maroon-800 text-white shadow-soft"
          : "bg-white/60 text-maroon-700 hover:bg-white dark:bg-white/10 dark:text-maroon-100")
      }
    >
      <span className="truncate">{children}</span>
      {typeof count === "number" && (
        <span
          className={
            "flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] " +
            (active ? "bg-white/25" : "bg-maroon-100 text-maroon-700 dark:bg-white/15 dark:text-maroon-100")
          }
        >
          {count}
        </span>
      )}
    </button>
  );
}

function ActionBtn({
  onClick,
  icon,
  children,
  danger,
}: {
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={
        "flex flex-col items-center gap-1 rounded-3xl py-2.5 text-xs font-bold transition active:scale-95 " +
        (danger
          ? "text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
          : "text-maroon-700 hover:bg-maroon-50 dark:text-maroon-100 dark:hover:bg-white/10")
      }
    >
      {icon}
      {children}
    </button>
  );
}
