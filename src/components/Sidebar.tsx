"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  LayoutDashboard,
  ScanSearch,
  Wallet,
  PieChart,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Gem,
  Zap,
} from "lucide-react";

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/scanner", icon: ScanSearch, label: "Arb Scanner" },
  { href: "/portfolio", icon: Wallet, label: "Portfolio" },
  { href: "/money-management", icon: PieChart, label: "Money Mgmt" },
  { href: "/market-analysis", icon: BarChart3, label: "Markets" },
  { href: "/settings", icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="fixed left-0 top-0 h-screen z-50 flex flex-col glass-card rounded-none border-r border-t-0 border-b-0 border-l-0 border-white/[0.06]"
    >
      <div className="flex items-center gap-3 p-4 h-16 border-b border-white/[0.06]">
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex-shrink-0"
        >
          <Gem className="w-7 h-7 text-gold" />
        </motion.div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="overflow-hidden whitespace-nowrap"
            >
              <span className="text-lg font-bold gold-text tracking-wider">POLYARB</span>
              <span className="text-[10px] text-white/30 block -mt-1 tracking-widest">PRO SUITE</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <nav className="flex-1 py-4 px-2 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ x: 4, backgroundColor: "rgba(255,255,255,0.05)" }}
                whileTap={{ scale: 0.97 }}
                className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-colors duration-200 ${
                  isActive
                    ? "bg-white/[0.06]"
                    : "hover:bg-white/[0.03]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 bg-gold rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <item.icon
                  className={`w-5 h-5 flex-shrink-0 ${
                    isActive ? "text-gold" : "text-white/40"
                  }`}
                />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className={`text-sm whitespace-nowrap ${
                        isActive ? "text-white font-medium" : "text-white/50"
                      }`}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/[0.06]">
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mb-3 p-3 rounded-xl bg-gradient-to-br from-gold/10 to-gold/5 border border-gold/20"
            >
              <div className="flex items-center gap-2 mb-1">
                <Zap className="w-4 h-4 text-gold" />
                <span className="text-xs font-semibold text-gold">BOT ACTIVE</span>
              </div>
              <p className="text-[11px] text-white/40">
                Scanning 2,400+ markets
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center p-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] transition-colors"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4 text-white/40" />
          ) : (
            <ChevronLeft className="w-4 h-4 text-white/40" />
          )}
        </motion.button>
      </div>
    </motion.aside>
  );
}
