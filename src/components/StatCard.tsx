"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import AnimatedNumber from "./AnimatedNumber";

interface StatCardProps {
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  change?: number;
  icon: LucideIcon;
  delay?: number;
  color?: "gold" | "profit" | "loss" | "default";
}

export default function StatCard({ title, value, prefix, suffix, decimals, change, icon: Icon, delay = 0, color = "default" }: StatCardProps) {
  const colorMap = {
    gold: "text-gold bg-gold/10",
    profit: "text-profit bg-profit/10",
    loss: "text-loss bg-loss/10",
    default: "text-white/60 bg-white/[0.04]",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="glass-card p-5 transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2.5 rounded-xl ${colorMap[color]}`}>
          <Icon className="w-5 h-5" />
        </div>
        {change !== undefined && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: delay + 0.3 }}
            className={`text-xs font-medium px-2 py-1 rounded-lg ${
              change >= 0
                ? "text-profit bg-profit/10"
                : "text-loss bg-loss/10"
            }`}
          >
            {change >= 0 ? "+" : ""}{change}%
          </motion.span>
        )}
      </div>
      <div className="text-2xl font-bold mb-1">
        <AnimatedNumber value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
      </div>
      <p className="text-xs text-white/40">{title}</p>
    </motion.div>
  );
}
