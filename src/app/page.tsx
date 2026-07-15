"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Plus,
  Search,
  Sparkles,
  ListChecks,
  CalendarClock,
  CalendarDays,
  ArrowRight,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import { tr } from "@/lib/i18n";
import { isToday, isUpcoming } from "@/lib/utils";
import { ListCard } from "@/components/ListCard";
import { FadeIn, Skeleton, EmptyState, SectionTitle } from "@/components/ui";
import { useToast } from "@/components/Toast";

export default function DashboardPage() {
  const lang = useAppStore((s) => s.lang);
  const lists = useAppStore((s) => s.lists);
  const hydrated = useAppStore((s) => s.hydrated);
  const deleteList = useAppStore((s) => s.deleteList);
  const { toast } = useToast();
  const [query, setQuery] = useState("");

  const stats = useMemo(
    () => ({
      total: lists.length,
      today: lists.filter((l) => isToday(l.createdAt)).length,
      upcoming: lists.filter((l) => isUpcoming(l.eventDate)).length,
    }),
    [lists],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return lists;
    return lists.filter((l) =>
      [
        l.functionName,
        l.customerName,
        l.brideName,
        l.groomName,
        l.place,
        l.mobile,
      ]
        .filter(Boolean)
        .some((v) => v!.toLowerCase().includes(q)),
    );
  }, [lists, query]);

  const handleDelete = (id: string) => {
    deleteList(id);
    toast(tr("listDeleted", lang), "info");
  };

  return (
    <div className="space-y-7">
      {/* Hero */}
      <FadeIn>
        <div className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-maroon-700 via-maroon-800 to-maroon-950 p-6 text-white shadow-glow sm:p-8">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold-400/30 blur-3xl" />
          <div className="absolute -bottom-12 -left-8 h-40 w-40 rounded-full bg-maroon-400/30 blur-3xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-gold-300" />
              {tr("appName", lang)}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
              {tr("welcome", lang)}
            </h1>
            <p className="mt-2 max-w-md text-sm text-white/80 sm:text-base">
              {tr("welcomeSub", lang)}
            </p>
            <Link
              href="/create"
              className="btn btn-gold mt-5 w-full text-lg sm:w-auto"
            >
              <Plus className="h-6 w-6" strokeWidth={2.5} />
              {tr("createList", lang)}
            </Link>
          </div>
        </div>
      </FadeIn>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <StatCard
          icon={<ListChecks className="h-5 w-5" />}
          value={stats.total}
          label={tr("totalLists", lang)}
          loading={!hydrated}
          delay={0.05}
        />
        <StatCard
          icon={<CalendarDays className="h-5 w-5" />}
          value={stats.today}
          label={tr("todaysLists", lang)}
          loading={!hydrated}
          delay={0.1}
          accent="gold"
        />
        <StatCard
          icon={<CalendarClock className="h-5 w-5" />}
          value={stats.upcoming}
          label={tr("upcomingEvents", lang)}
          loading={!hydrated}
          delay={0.15}
        />
      </div>

      {/* Search */}
      <FadeIn delay={0.1}>
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-maroon-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tr("search", lang)}
            className="input pl-12"
          />
        </div>
      </FadeIn>

      {/* Lists */}
      <div>
        <SectionTitle
          icon={<ListChecks className="h-5 w-5 text-maroon-600" />}
          action={
            lists.length > 0 ? (
              <Link
                href="/lists"
                className="inline-flex items-center gap-1 text-sm font-semibold text-maroon-600 hover:text-maroon-800 dark:text-gold-300"
              >
                {tr("previousLists", lang)}
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : null
          }
        >
          {query ? tr("search", lang) : tr("recentLists", lang)}
        </SectionTitle>

        {!hydrated ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {[0, 1].map((i) => (
              <Skeleton key={i} className="h-40 w-full" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          query ? (
            <EmptyState emoji="🔍" title={tr("noResults", lang)} />
          ) : (
            <EmptyState
              emoji="🍲"
              title={tr("noLists", lang)}
              subtitle={tr("noListsSub", lang)}
            />
          )
        ) : (
          <motion.div layout className="grid gap-4 sm:grid-cols-2">
            {filtered.slice(0, 6).map((list, i) => (
              <ListCard
                key={list.id}
                list={list}
                onDelete={handleDelete}
                index={i}
              />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}

function StatCard({
  icon,
  value,
  label,
  loading,
  delay,
  accent,
}: {
  icon: React.ReactNode;
  value: number;
  label: string;
  loading?: boolean;
  delay?: number;
  accent?: "gold";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      className="glass flex flex-col items-center rounded-4xl px-2 py-4 text-center"
    >
      <span
        className={
          accent === "gold"
            ? "flex h-10 w-10 items-center justify-center rounded-2xl bg-gold-100 text-gold-700 dark:bg-gold-500/20 dark:text-gold-300"
            : "flex h-10 w-10 items-center justify-center rounded-2xl bg-maroon-100 text-maroon-700 dark:bg-maroon-500/20 dark:text-maroon-200"
        }
      >
        {icon}
      </span>
      {loading ? (
        <Skeleton className="mt-2 h-7 w-8" />
      ) : (
        <span className="mt-2 text-2xl font-extrabold text-maroon-900 dark:text-maroon-50">
          {value}
        </span>
      )}
      <span className="mt-0.5 text-[11px] font-semibold leading-tight text-maroon-500 dark:text-maroon-300">
        {label}
      </span>
    </motion.div>
  );
}
