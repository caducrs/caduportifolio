import React from 'react';
import { motion } from 'framer-motion';

interface MetricCardProps {
  value: string;
  label: string;
  delay?: number;
}

export function MetricCard({ value, label, delay = 0 }: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="flex flex-col items-center justify-center gap-1 px-5 py-4 rounded-xl border border-border/60 bg-card/60 backdrop-blur-sm min-w-[90px]"
    >
      <span className="text-2xl font-bold text-primary font-mono leading-none">{value}</span>
      <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider text-center whitespace-pre-line leading-tight">
        {label}
      </span>
    </motion.div>
  );
}
