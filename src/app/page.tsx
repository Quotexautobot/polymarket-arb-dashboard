"use client";

import { motion } from "framer-motion";
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Target,
  Zap,
  Shield,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
} from "lucide-react";
import StatCard from "@/components/StatCard";
import GlassCard from "@/components/GlassCard";
import AnimatedNumber from "@/components/AnimatedNumber";
import {
  portfolioStats,
  equityCurve,
  dailyPnl,
  arbitrageOpportunities,
  recentTrades,
} from "@/lib/mock-data";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-end justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold font-[family-name:var(--font-playfair)]">
            <span className="gold-text">Arbitrage</span> Command Center
          </h1>
          <p className="text-white/30 text-sm mt-1">
            Real-time profit opportunities across prediction markets
          </p>
        </div>
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-xs text-white/20"
        >
          Last updated: just now
        </motion.div>
      </motion.div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Portfolio Value"
          value={portfolioStats.totalValue}
          prefix="$"
          icon={DollarSign}
          change={portfolioStats.dayPnlPercent}
          delay={0}
          color="gold"
        />
        <StatCard
          title="Total P&L"
          value={portfolioStats.totalPnl}
          prefix="$"
          suffix=""
          icon={TrendingUp}
          change={portfolioStats.totalPnlPercent}
          delay={0.1}
          color="profit"
        />
        <StatCard
          title="Active Arbitrages"
          value={portfolioStats.activeArbitrages}
          icon={Target}
          delay={0.2}
          color="gold"
        />
        <StatCard
          title="Win Rate"
          value={portfolioStats.winRate}
          suffix="%"
          decimals={1}
          icon={Shield}
          delay={0.3}
          color="profit"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Equity Curve */}
        <GlassCard className="lg:col-span-2" delay={0.2}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-white/70">Equity Curve</h3>
              <p className="text-2xl font-bold mt-1">
                $<AnimatedNumber value={28450} />
              </p>
            </div>
            <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-profit/10">
              <ArrowUpRight className="w-3.5 h-3.5 text-profit" />
              <span className="text-xs font-medium text-profit">+13.8%</span>
            </div>
          </div>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={equityCurve}>
                <defs>
                  <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D4AF37" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#D4AF37" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.03)" strokeDasharray="3 3" />
                <XAxis dataKey="date" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} domain={["dataMin - 500", "dataMax + 500"]} />
                <Tooltip
                  contentStyle={{ background: "rgba(10,10,18,0.95)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, fontSize: 12 }}
                  labelStyle={{ color: "rgba(255,255,255,0.5)" }}
                  itemStyle={{ color: "#D4AF37" }}
                />
                <Area type="monotone" dataKey="value" stroke="#D4AF37" strokeWidth={2} fill="url(#goldGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Daily P&L */}
        <GlassCard delay={0.3}>
          <h3 className="text-sm font-semibold text-white/70 mb-4">Daily P&L</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyPnl}>
                <CartesianGrid stroke="rgba(255,255,255,0.03)" strokeDasharray="3 3" />
                <XAxis dataKey="date" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "rgba(10,10,18,0.95)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, fontSize: 12 }}
                  labelStyle={{ color: "rgba(255,255,255,0.5)" }}
                />
                <Bar dataKey="pnl" radius={[4, 4, 0, 0]} fill="#D4AF37">
                  {dailyPnl.map((entry, index) => (
                    <motion.rect
                      key={index}
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ delay: 0.5 + index * 0.05 }}
                      fill={entry.pnl >= 0 ? "#00E676" : "#FF5252"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Bottom Section: Top Opportunities + Recent Trades */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top Arbitrage Opportunities */}
        <GlassCard delay={0.4}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white/70 flex items-center gap-2">
              <Zap className="w-4 h-4 text-gold" />
              Top Arbitrage Opportunities
            </h3>
            <motion.a
              href="/scanner"
              whileHover={{ x: 3 }}
              className="text-xs text-gold/60 hover:text-gold transition-colors"
            >
              View All →
            </motion.a>
          </div>
          <div className="space-y-3">
            {arbitrageOpportunities.slice(0, 5).map((arb, i) => (
              <motion.div
                key={arb.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.08 }}
                whileHover={{ x: 4, backgroundColor: "rgba(255,255,255,0.03)" }}
                className="flex items-center justify-between p-3 rounded-xl border border-white/[0.04] hover:border-gold/10 transition-all cursor-pointer"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white/80 truncate">{arb.market}</p>
                  <p className="text-xs text-white/30 mt-0.5">{arb.event} · Cost: ${arb.totalCost.toFixed(2)}</p>
                </div>
                <div className="text-right ml-4">
                  <span className="text-sm font-bold text-profit">+{arb.profitPercent}%</span>
                  <p className="text-[10px] text-white/30">guaranteed</p>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Recent Trades */}
        <GlassCard delay={0.5}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white/70 flex items-center gap-2">
              <Clock className="w-4 h-4 text-gold" />
              Recent Trades
            </h3>
            <motion.a
              href="/portfolio"
              whileHover={{ x: 3 }}
              className="text-xs text-gold/60 hover:text-gold transition-colors"
            >
              View All →
            </motion.a>
          </div>
          <div className="space-y-3">
            {recentTrades.slice(0, 5).map((trade, i) => (
              <motion.div
                key={trade.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.08 }}
                className="flex items-center justify-between p-3 rounded-xl border border-white/[0.04] hover:border-gold/10 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${trade.side === "BUY" ? "bg-profit/10" : "bg-loss/10"}`}>
                    {trade.side === "BUY" ? (
                      <ArrowUpRight className="w-4 h-4 text-profit" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-loss" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm text-white/80">{trade.outcome}</p>
                    <p className="text-[10px] text-white/30">{trade.market}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">${trade.total.toFixed(0)}</p>
                  <p className={`text-[10px] ${trade.pnl >= 0 ? "text-profit" : "text-loss"}`}>
                    {trade.pnl >= 0 ? "+" : ""}{trade.pnl.toFixed(0)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Performance Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Sharpe Ratio" value={portfolioStats.sharpeRatio} decimals={2} icon={BarChart3} delay={0.6} color="gold" />
        <StatCard title="Max Drawdown" value={portfolioStats.maxDrawdown} suffix="%" decimals={1} icon={TrendingDown} delay={0.7} color="loss" />
        <StatCard title="Avg Profit/Trade" value={portfolioStats.avgProfit} suffix="%" decimals={1} icon={TrendingUp} delay={0.8} color="profit" />
        <StatCard title="Total Trades" value={portfolioStats.totalTrades} icon={Target} delay={0.9} />
      </div>
    </div>
  );
}
