"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";

interface AnimatedNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
  duration?: number;
}

export default function AnimatedNumber({ value, prefix = "", suffix = "", decimals = 0, className = "", duration = 1.5 }: AnimatedNumberProps) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => {
    const n = v.toFixed(decimals);
    if (decimals === 0 && Math.abs(v) >= 1000) {
      return Number(n).toLocaleString();
    }
    return n;
  });

  useEffect(() => {
    const controls = animate(count, value, {
      duration,
      ease: [0.4, 0, 0.2, 1],
    });
    return controls.stop;
  }, [value, count, duration]);

  return (
    <span className={className}>
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}
