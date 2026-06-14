"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  PieChart as PieIcon,
  Shield,
  TrendingDown,
  DollarSign,
  Calculator,
  AlertTriangle,
  Target,
  Percent,
} from "lucide-react";
import GlassCard from "@/components/GlassCard";
import StatCard from "@/components/StatCard";
import AnimatedNumber from "@/components/AnimatedNumber";
import { portfolioStats, categoryBreakdown } from "@/lib/mock-data";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const COLORS = ["#D4AF37", "#00E676", "#448AFF", "#FF5252", "#B388FF"];

export default function MoneyManagementPage() {
  const [kellyEdge, setKellyEdge] = useState(8);
  const [kellyOdds, setKellyOdds] = useState(1.5);
  const [bankroll, setBankroll] = useState(portfolioStats.bankroll);
  const [maxRiskPct, setMaxRiskPct] = useState(5);
  const [stopLossPct, setStopLossPct] = useState(15);
  const [drawdownLimit, setDrawdownLimit] = useState(20);

  const kellyFraction = Math.max(0, (kellyEdge / 100) / (kellyOdds - 1) - (1 - kellyEdge / 100) / (kellyOdds - 1));
  const kellyBet = kellyFraction * bankroll;
  const halfKelly = kellyBet / 2;
  const maxRiskAmount = bankroll * (maxRiskPct / 100);
  const stopLossAmount = bankroll * (stopLossPct / 100);
  const drawdownLimitAmount = bankroll * (drawdownLimit / 100);
  const currentDrawdown = portfolioStats.maxDrawdown;
  const drawdownRemaining = drawdownLimit - currentDrawdown;
  const riskScore = Math.min(100, Math.max(0, 100 - currentDrawdown * 5 - (maxRiskPct > 10 ? 20 : 0)));

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <h1 className="text-3xl font-bold font-[family-name:var(--font-playfair)]">
          <span className="gold-text">Money</span> Management
        </h1>
        <p className="text-white/30 text-sm mt-1">Kelly criterion, position sizing, loss stabilization & risk controls</p>
      </motion.div>

      {/* Top Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Bankroll" value={bankroll} prefix="$" icon={DollarSign} delay={0} color="gold" />
        <StatCard title="Max Risk / Trade" value={maxRiskAmount} prefix="$" icon={Shield} delay={0.05} color="default" />
        <StatCard title="Current Drawdown" value={currentDrawdown} suffix="%" decimals={1} icon={TrendingDown} delay={0.1} color="loss" />
        <StatCard title="Risk Score" value={riskScore} suffix="/100" icon={Target} delay={0.15} color={riskScore > 70 ? "profit" : riskScore > 40 ? "gold" : "loss"} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Kelly Criterion Calculator */}
        <GlassCard delay={0.2}>
          <div className="flex items-center gap-2 mb-5">
            <Calculator className="w-5 h-5 text-gold" />
            <h3 className="text-sm font-semibold text-white/70">Kelly Criterion Calculator</h3>
          </div>

          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-white/40">Win Probability (Edge)</span>
                <span className="text-gold font-medium">{kellyEdge}%</span>
              </div>
              <input
                type="range" min="1" max="50" value={kellyEdge}
                onChange={(e) => setKellyEdge(Number(e.target.value))}
                className="w-full h-1.5 rounded-full appearance-none bg-white/[0.06] accent-gold"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-white/40">Decimal Odds</span>
                <span className="text-gold font-medium">{kellyOdds.toFixed(2)}x</span>
              </div>
              <input
                type="range" min="1.1" max="5" step="0.1" value={kellyOdds}
                onChange={(e) => setKellyOdds(Number(e.target.value))}
                className="w-full h-1.5 rounded-full appearance-none bg-white/[0.06] accent-gold"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-white/40">Bankroll</span>
                <span className="text-gold font-medium">${bankroll.toLocaleString()}</span>
              </div>
              <input
                type="range" min="1000" max="200000" step="1000" value={bankroll}
                onChange={(e) => setBankroll(Number(e.target.value))}
                className="w-full h-1.5 rounded-full appearance-none bg-white/[0.06] accent-gold"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/[0.06]">
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                <p className="text-[10px] text-white/30 uppercase tracking-wider mb-1">Full Kelly</p>
                <p className="text-lg font-bold text-gold">${kellyBet.toFixed(0)}</p>
                <p className="text-[10px] text-white/30">{(kellyFraction * 100).toFixed(1)}% of bankroll</p>
              </div>
              <div className="p-3 rounded-xl bg-profit/[0.04] border border-profit/10">
                <p className="text-[10px] text-white/30 uppercase tracking-wider mb-1">Half Kelly (Safer)</p>
                <p className="text-lg font-bold text-profit">${halfKelly.toFixed(0)}</p>
                <p className="text-[10px] text-white/30">{(kellyFraction * 50).toFixed(1)}% of bankroll</p>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Portfolio Allocation */}
        <GlassCard delay={0.25}>
          <div className="flex items-center gap-2 mb-5">
            <PieIcon className="w-5 h-5 text-gold" />
            <h3 className="text-sm font-semibold text-white/70">Portfolio Allocation</h3>
          </div>

          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {categoryBreakdown.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} opacity={0.8} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: "rgba(10,10,18,0.95)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, fontSize: 12 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-2">
            {categoryBreakdown.map((cat, i) => (
              <div key={cat.name} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                <span className="text-xs text-white/50">{cat.name}</span>
                <span className="text-xs text-white/70 font-medium ml-auto">{cat.value}%</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Risk Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Loss Stabilizer */}
        <GlassCard delay={0.3}>
          <div className="flex items-center gap-2 mb-5">
            <Shield className="w-5 h-5 text-gold" />
            <h3 className="text-sm font-semibold text-white/70">Loss Stabilizer</h3>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-white/40">Max Risk Per Trade</span>
                <span className="text-white/70">{maxRiskPct}%</span>
              </div>
              <input
                type="range" min="1" max="25" value={maxRiskPct}
                onChange={(e) => setMaxRiskPct(Number(e.target.value))}
                className="w-full h-1.5 rounded-full appearance-none bg-white/[0.06] accent-gold"
              />
              <p className="text-[10px] text-white/30 mt-1">Max ${maxRiskAmount.toLocaleString()} per position</p>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-white/40">Daily Stop Loss</span>
                <span className="text-loss">{stopLossPct}%</span>
              </div>
              <input
                type="range" min="5" max="50" value={stopLossPct}
                onChange={(e) => setStopLossPct(Number(e.target.value))}
                className="w-full h-1.5 rounded-full appearance-none bg-white/[0.06] accent-loss"
              />
              <p className="text-[10px] text-white/30 mt-1">Stop at -${stopLossAmount.toLocaleString()}</p>
            </div>
          </div>
        </GlassCard>

        {/* Drawdown Protection */}
        <GlassCard delay={0.35}>
          <div className="flex items-center gap-2 mb-5">
            <AlertTriangle className="w-5 h-5 text-warn" />
            <h3 className="text-sm font-semibold text-white/70">Drawdown Protection</h3>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-white/40">Max Drawdown Limit</span>
                <span className="text-warn">{drawdownLimit}%</span>
              </div>
              <input
                type="range" min="5" max="50" value={drawdownLimit}
                onChange={(e) => setDrawdownLimit(Number(e.target.value))}
                className="w-full h-1.5 rounded-full appearance-none bg-white/[0.06] accent-warn"
              />
            </div>

            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
              <div className="flex justify-between mb-2">
                <span className="text-[10px] text-white/30 uppercase">Current</span>
                <span className="text-xs text-loss font-medium">{currentDrawdown}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentDrawdown / drawdownLimit) * 100}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-profit via-warn to-loss"
                />
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-[10px] text-white/30">Remaining: {drawdownRemaining.toFixed(1)}%</span>
                <span className="text-[10px] text-white/30">${drawdownLimitAmount.toLocaleString()} limit</span>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Profit Maximizer */}
        <GlassCard delay={0.4}>
          <div className="flex items-center gap-2 mb-5">
            <Percent className="w-5 h-5 text-profit" />
            <h3 className="text-sm font-semibold text-white/70">Profit Maximizer</h3>
          </div>

          <div className="space-y-3">
            {[
              { label: "Compound Profits", desc: "Reinvest gains automatically", enabled: true },
              { label: "Scale Winners", desc: "Increase size on winning streaks", enabled: true },
              { label: "Reduce Losers", desc: "Cut position on 3 consecutive losses", enabled: true },
              { label: "Auto-Rebalance", desc: "Rebalance portfolio weekly", enabled: false },
            ].map((rule, i) => (
              <motion.div
                key={rule.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.05 }}
                className="flex items-center justify-between p-3 rounded-xl border border-white/[0.04]"
              >
                <div>
                  <p className="text-sm text-white/80">{rule.label}</p>
                  <p className="text-[10px] text-white/30">{rule.desc}</p>
                </div>
                <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${rule.enabled ? "bg-gold/30" : "bg-white/[0.06]"}`}>
                  <motion.div
                    animate={{ x: rule.enabled ? 20 : 2 }}
                    className={`absolute top-0.5 w-4 h-4 rounded-full ${rule.enabled ? "bg-gold" : "bg-white/20"}`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
