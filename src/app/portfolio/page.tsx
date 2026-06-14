"use client";

import { motion } from "framer-motion";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  BarChart3,
} from "lucide-react";
import GlassCard from "@/components/GlassCard";
import StatCard from "@/components/StatCard";
import AnimatedNumber from "@/components/AnimatedNumber";
import { positions, recentTrades, portfolioStats, equityCurve } from "@/lib/mock-data";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function PortfolioPage() {
  const totalPnl = positions.reduce((s, p) => s + p.pnl, 0);
  const totalValue = positions.reduce((s, p) => s + p.currentValue, 0);
  const totalInvested = positions.reduce((s, p) => s + p.invested, 0);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <h1 className="text-3xl font-bold font-[family-name:var(--font-playfair)]">
          <span className="gold-text">Portfolio</span> Overview
        </h1>
        <p className="text-white/30 text-sm mt-1">Your positions, trades, and performance</p>
      </motion.div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Portfolio Value" value={totalValue} prefix="$" icon={Wallet} delay={0} color="gold" change={1.23} />
        <StatCard title="Total Invested" value={totalInvested} prefix="$" icon={DollarSign} delay={0.05} />
        <StatCard title="Unrealized P&L" value={totalPnl} prefix="$" icon={totalPnl >= 0 ? TrendingUp : TrendingDown} delay={0.1} color={totalPnl >= 0 ? "profit" : "loss"} />
        <StatCard title="Win Rate" value={portfolioStats.winRate} suffix="%" decimals={1} icon={BarChart3} delay={0.15} color="profit" />
      </div>

      {/* Portfolio Chart */}
      <GlassCard delay={0.2}>
        <h3 className="text-sm font-semibold text-white/70 mb-4">Portfolio Growth</h3>
        <div className="h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={equityCurve}>
              <defs>
                <linearGradient id="goldGradPortfolio" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#D4AF37" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#D4AF37" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.03)" strokeDasharray="3 3" />
              <XAxis dataKey="date" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "rgba(10,10,18,0.95)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, fontSize: 12 }} />
              <Area type="monotone" dataKey="value" stroke="#D4AF37" strokeWidth={2} fill="url(#goldGradPortfolio)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* Open Positions */}
      <GlassCard delay={0.3} hover={false}>
        <h3 className="text-sm font-semibold text-white/70 mb-4">Open Positions</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-white/30 text-xs uppercase tracking-wider border-b border-white/[0.06]">
                <th className="text-left pb-3 font-medium">Market</th>
                <th className="text-left pb-3 font-medium">Side</th>
                <th className="text-right pb-3 font-medium">Shares</th>
                <th className="text-right pb-3 font-medium">Avg Price</th>
                <th className="text-right pb-3 font-medium">Current</th>
                <th className="text-right pb-3 font-medium">Value</th>
                <th className="text-right pb-3 font-medium">P&L</th>
              </tr>
            </thead>
            <tbody>
              {positions.map((pos, i) => (
                <motion.tr
                  key={pos.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.05 }}
                  className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors"
                >
                  <td className="py-3">
                    <p className="text-white/80 font-medium">{pos.outcome}</p>
                    <p className="text-[10px] text-white/30">{pos.market}</p>
                  </td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${pos.side === "YES" ? "bg-profit/10 text-profit" : "bg-loss/10 text-loss"}`}>
                      {pos.side}
                    </span>
                  </td>
                  <td className="text-right py-3 text-white/60">{pos.shares.toLocaleString()}</td>
                  <td className="text-right py-3 text-white/60">{(pos.avgPrice * 100).toFixed(0)}¢</td>
                  <td className="text-right py-3 text-white/80 font-medium">{(pos.currentPrice * 100).toFixed(0)}¢</td>
                  <td className="text-right py-3 text-white/80">${pos.currentValue.toLocaleString()}</td>
                  <td className="text-right py-3">
                    <span className={pos.pnl >= 0 ? "text-profit" : "text-loss"}>
                      {pos.pnl >= 0 ? "+" : ""}${pos.pnl} ({pos.pnlPercent >= 0 ? "+" : ""}{pos.pnlPercent}%)
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Recent Trades */}
      <GlassCard delay={0.4} hover={false}>
        <h3 className="text-sm font-semibold text-white/70 mb-4">Trade History</h3>
        <div className="space-y-2">
          {recentTrades.map((trade, i) => (
            <motion.div
              key={trade.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.05 }}
              className="flex items-center justify-between p-3 rounded-xl border border-white/[0.04] hover:border-gold/10 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${trade.side === "BUY" ? "bg-profit/10" : "bg-loss/10"}`}>
                  {trade.side === "BUY" ? <ArrowUpRight className="w-4 h-4 text-profit" /> : <ArrowDownRight className="w-4 h-4 text-loss" />}
                </div>
                <div>
                  <p className="text-sm text-white/80">{trade.side} {trade.outcome}</p>
                  <p className="text-[10px] text-white/30">{trade.market} · {new Date(trade.timestamp).toLocaleString()}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-xs text-white/40">{trade.shares} shares @ {(trade.price * 100).toFixed(0)}¢</p>
                </div>
                <div className="text-right min-w-[70px]">
                  <p className="text-sm font-medium">${trade.total}</p>
                  <p className={`text-[10px] ${trade.pnl >= 0 ? "text-profit" : "text-loss"}`}>{trade.pnl >= 0 ? "+" : ""}${trade.pnl}</p>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full capitalize ${
                  trade.type === "arbitrage" ? "bg-gold/10 text-gold" : trade.type === "hedge" ? "bg-blue-500/10 text-blue-400" : "bg-white/[0.04] text-white/40"
                }`}>
                  {trade.type}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
