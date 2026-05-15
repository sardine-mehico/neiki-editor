// @design-ref DesignSystem.md — KPI bento card
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { fadeUp, fadeUpTransition } from "@/lib/motion";

export function KpiCard({
  label,
  value,
  delta,
  trend = "up",
  index = 0,
}: {
  label: string;
  value: string;
  delta?: string;
  trend?: "up" | "down" | "flat";
  index?: number;
}) {
  const Arrow = trend === "down" ? ArrowDownRight : ArrowUpRight;
  return (
    <motion.div
      initial={fadeUp.initial}
      animate={fadeUp.animate}
      transition={{ ...fadeUpTransition, delay: index * 0.04 }}
    >
      <Card className="px-5 py-4">
        <p className="text-caption text-slate-500">{label}</p>
        <p className="mt-2 text-display text-slate-900 tabular">{value}</p>
        {delta && (
          <div
            className={cn(
              "mt-2 inline-flex items-center gap-1 text-caption",
              trend === "down" && "text-red-600",
              trend === "up" && "text-green-600",
              trend === "flat" && "text-slate-500",
            )}
          >
            <Arrow className="h-3.5 w-3.5" />
            {delta}
          </div>
        )}
      </Card>
    </motion.div>
  );
}
