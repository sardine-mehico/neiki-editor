// @design-ref DesignSystem.md — Page header (title + actions)
"use client";

import { motion } from "framer-motion";
import { fadeUp, fadeUpTransition } from "@/lib/motion";

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      variants={fadeUp}
      transition={fadeUpTransition}
      className="mb-8 flex items-start justify-between gap-6"
    >
      <div>
        <h1 className="text-h1 text-slate-900">{title}</h1>
        {description && (
          <p className="mt-1 text-body text-slate-500 max-w-prose">{description}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </motion.div>
  );
}
