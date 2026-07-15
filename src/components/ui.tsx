"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
  onClick,
}: {
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={cn("glass rounded-4xl p-5", onClick && "cursor-pointer", className)}
    >
      {children}
    </div>
  );
}

export function SectionTitle({
  icon,
  children,
  action,
}: {
  icon?: React.ReactNode;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="flex items-center gap-2 text-lg font-bold text-maroon-900 dark:text-maroon-50">
        {icon}
        {children}
      </h2>
      {action}
    </div>
  );
}

export function FadeIn({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("skeleton rounded-2xl", className)} />;
}

export function EmptyState({
  emoji,
  title,
  subtitle,
}: {
  emoji: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-4xl border border-dashed border-maroon-200 bg-white/40 px-6 py-14 text-center dark:border-white/10 dark:bg-white/5">
      <div className="mb-3 text-5xl">{emoji}</div>
      <p className="text-lg font-bold text-maroon-800 dark:text-maroon-100">
        {title}
      </p>
      {subtitle && (
        <p className="mt-1 max-w-xs text-sm text-maroon-500 dark:text-maroon-300">
          {subtitle}
        </p>
      )}
    </div>
  );
}
