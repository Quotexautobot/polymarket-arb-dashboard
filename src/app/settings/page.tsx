"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  Settings,
  Bell,
  Shield,
  Zap,
  Globe,
  Palette,
  Key,
  ToggleLeft,
} from "lucide-react";
import GlassCard from "@/components/GlassCard";

interface SettingToggleProps {
  label: string;
  description: string;
  defaultOn?: boolean;
  delay?: number;
}

function SettingToggle({ label, description, defaultOn = false, delay = 0 }: SettingToggleProps) {
  const [on, setOn] = useState(defaultOn);
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className="flex items-center justify-between p-4 rounded-xl border border-white/[0.04] hover:border-gold/10 transition-all"
    >
      <div>
        <p className="text-sm text-white/80 font-medium">{label}</p>
        <p className="text-[10px] text-white/30 mt-0.5">{description}</p>
      </div>
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => setOn(!on)}
        className={`w-11 h-6 rounded-full relative transition-colors ${on ? "bg-gold/30" : "bg-white/[0.06]"}`}
      >
        <motion.div
          animate={{ x: on ? 22 : 3 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className={`absolute top-1 w-4 h-4 rounded-full transition-colors ${on ? "bg-gold" : "bg-white/20"}`}
        />
      </motion.button>
    </motion.div>
  );
}

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <h1 className="text-3xl font-bold font-[family-name:var(--font-playfair)]">
          <span className="gold-text">Settings</span>
        </h1>
        <p className="text-white/30 text-sm mt-1">Configure your arbitrage bot and preferences</p>
      </motion.div>

      {/* Bot Configuration */}
      <GlassCard delay={0.1}>
        <div className="flex items-center gap-2 mb-5">
          <Zap className="w-5 h-5 text-gold" />
          <h3 className="text-sm font-semibold text-white/70">Bot Configuration</h3>
        </div>
        <div className="space-y-2">
          <SettingToggle label="Auto-Execute Arbitrage" description="Automatically execute when spread exceeds threshold" defaultOn={true} delay={0.15} />
          <SettingToggle label="Multi-Market Scanning" description="Scan across all prediction market platforms" defaultOn={true} delay={0.2} />
          <SettingToggle label="Smart Order Routing" description="Split orders across multiple liquidity pools" defaultOn={false} delay={0.25} />
          <SettingToggle label="Slippage Protection" description="Cancel trade if slippage exceeds 2%" defaultOn={true} delay={0.3} />
        </div>
      </GlassCard>

      {/* Risk Settings */}
      <GlassCard delay={0.2}>
        <div className="flex items-center gap-2 mb-5">
          <Shield className="w-5 h-5 text-gold" />
          <h3 className="text-sm font-semibold text-white/70">Risk Management</h3>
        </div>
        <div className="space-y-2">
          <SettingToggle label="Auto Stop-Loss" description="Automatically close positions at loss threshold" defaultOn={true} delay={0.35} />
          <SettingToggle label="Drawdown Circuit Breaker" description="Halt all trading if drawdown exceeds limit" defaultOn={true} delay={0.4} />
          <SettingToggle label="Position Size Limiter" description="Enforce max position size per market" defaultOn={true} delay={0.45} />
          <SettingToggle label="Correlation Check" description="Warn on correlated positions exceeding 30%" defaultOn={false} delay={0.5} />
        </div>
      </GlassCard>

      {/* Notifications */}
      <GlassCard delay={0.3}>
        <div className="flex items-center gap-2 mb-5">
          <Bell className="w-5 h-5 text-gold" />
          <h3 className="text-sm font-semibold text-white/70">Notifications</h3>
        </div>
        <div className="space-y-2">
          <SettingToggle label="New Arbitrage Alerts" description="Push notification when new opportunity found" defaultOn={true} delay={0.55} />
          <SettingToggle label="Trade Execution Alerts" description="Notify on every executed trade" defaultOn={true} delay={0.6} />
          <SettingToggle label="P&L Daily Summary" description="Daily email with portfolio performance" defaultOn={false} delay={0.65} />
          <SettingToggle label="Risk Warnings" description="Alert when approaching risk limits" defaultOn={true} delay={0.7} />
        </div>
      </GlassCard>

      {/* API & Connectivity */}
      <GlassCard delay={0.4}>
        <div className="flex items-center gap-2 mb-5">
          <Key className="w-5 h-5 text-gold" />
          <h3 className="text-sm font-semibold text-white/70">API & Connectivity</h3>
        </div>
        <div className="space-y-3">
          {[
            { name: "Polymarket API", status: "connected", key: "pk_live_...x8f2" },
            { name: "Wallet (MetaMask)", status: "connected", key: "0x7a3...9d1e" },
            { name: "Telegram Bot", status: "disconnected", key: "—" },
          ].map((api, i) => (
            <motion.div
              key={api.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.75 + i * 0.05 }}
              className="flex items-center justify-between p-4 rounded-xl border border-white/[0.04]"
            >
              <div className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-white/30" />
                <div>
                  <p className="text-sm text-white/80">{api.name}</p>
                  <p className="text-[10px] text-white/30 font-mono">{api.key}</p>
                </div>
              </div>
              <span className={`text-xs px-2 py-1 rounded-lg font-medium ${
                api.status === "connected" ? "bg-profit/10 text-profit" : "bg-white/[0.04] text-white/30"
              }`}>
                {api.status}
              </span>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      {/* Theme */}
      <GlassCard delay={0.5}>
        <div className="flex items-center gap-2 mb-5">
          <Palette className="w-5 h-5 text-gold" />
          <h3 className="text-sm font-semibold text-white/70">Appearance</h3>
        </div>
        <div className="space-y-2">
          <SettingToggle label="Particle Background" description="Animated particle system in background" defaultOn={true} delay={0.85} />
          <SettingToggle label="Glassmorphism Effects" description="Frosted glass card backgrounds" defaultOn={true} delay={0.9} />
          <SettingToggle label="Reduced Motion" description="Disable animations for accessibility" defaultOn={false} delay={0.95} />
        </div>
      </GlassCard>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-center py-6"
      >
        <p className="text-xs text-white/20">PolyArb Pro Suite v1.0.0 — Built with precision</p>
      </motion.div>
    </div>
  );
}
