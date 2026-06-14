"use client";

import { motion } from "framer-motion";
import { Bell, Search, Activity } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-40 h-16 flex items-center justify-between px-6 glass-card rounded-none border-x-0 border-t-0"
    >
      <div className="flex items-center gap-4 flex-1">
        <motion.div
          animate={{ width: searchFocused ? 320 : 240 }}
          className="relative"
        >
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            type="text"
            placeholder="Search markets, events..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06] text-sm text-white/80 placeholder:text-white/20 focus:outline-none focus:border-gold/30 focus:bg-white/[0.05] transition-all"
          />
        </motion.div>
      </div>

      <div className="flex items-center gap-3">
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-profit/10 border border-profit/20"
        >
          <Activity className="w-3.5 h-3.5 text-profit" />
          <span className="text-xs font-medium text-profit">Live</span>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] transition-colors border border-white/[0.06]"
        >
          <Bell className="w-4 h-4 text-white/40" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-gold" />
        </motion.button>

        <motion.div
          whileHover={{ scale: 1.03 }}
          className="flex items-center gap-2.5 pl-3 pr-4 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.06] cursor-pointer"
        >
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-xs font-bold text-dark-1">
            P
          </div>
          <div className="text-left">
            <p className="text-xs font-medium text-white/80">Pro Trader</p>
            <p className="text-[10px] text-white/30">$50,000 Bankroll</p>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
}
