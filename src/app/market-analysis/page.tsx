"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Activity,
  Globe,
  Search,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import GlassCard from "@/components/GlassCard";
import AnimatedNumber from "@/components/AnimatedNumber";
import { markets } from "@/lib/mock-data";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const categories = ["All", "Crypto", "Politics", "Economics", "Sports", "Commodities"];

const volumeData = [
  { hour: "00:00", volume: 120000 },
  { hour: "02:00", volume: 85000 },
  { hour: "04:00", volume: 65000 },
  { hour: "06:00", volume: 95000 },
  { hour: "08:00", volume: 180000 },
  { hour: "10:00", volume: 340000 },
  { hour: "12:00", volume: 420000 },
  { hour: "14:00", volume: 380000 },
  { hour: "16:00", volume: 520000 },
  { hour: "18:00", volume: 450000 },
  { hour: "20:00", volume: 310000 },
  { hour: "22:00", volume: 190000 },
];

export default function MarketAnalysisPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = markets.filter((m) => {
    const matchesCat = activeCategory === "All" || m.category === activeCategory;
    const matchesSearch = m.question.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const totalVolume = markets.reduce((s, m) => s + m.volume24h, 0);
  const totalLiquidity = markets.reduce((s, m) => s + m.liquidity, 0);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <h1 className="text-3xl font-bold font-[family-name:var(--font-playfair)]">
          <span className="gold-text">Market</span> Analysis
        </h1>
        <p className="text-white/30 text-sm mt-1">Deep market intelligence and trend analysis</p>
      </motion.div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard delay={0} className="flex items-center gap-4">
          <div className="p-2.5 rounded-xl bg-gold/10"><Globe className="w-5 h-5 text-gold" /></div>
          <div>
            <p className="text-2xl font-bold"><AnimatedNumber value={markets.length} /></p>
            <p className="text-xs text-white/40">Active Markets</p>
          </div>
        </GlassCard>
        <GlassCard delay={0.05} className="flex items-center gap-4">
          <div className="p-2.5 rounded-xl bg-profit/10"><Activity className="w-5 h-5 text-profit" /></div>
          <div>
            <p className="text-2xl font-bold"><AnimatedNumber value={totalVolume / 1e6} decimals={1} prefix="$" suffix="M" /></p>
            <p className="text-xs text-white/40">24h Volume</p>
          </div>
        </GlassCard>
        <GlassCard delay={0.1} className="flex items-center gap-4">
          <div className="p-2.5 rounded-xl bg-gold/10"><BarChart3 className="w-5 h-5 text-gold" /></div>
          <div>
            <p className="text-2xl font-bold"><AnimatedNumber value={totalLiquidity / 1e6} decimals={1} prefix="$" suffix="M" /></p>
            <p className="text-xs text-white/40">Total Liquidity</p>
          </div>
        </GlassCard>
        <GlassCard delay={0.15} className="flex items-center gap-4">
          <div className="p-2.5 rounded-xl bg-profit/10"><TrendingUp className="w-5 h-5 text-profit" /></div>
          <div>
            <p className="text-2xl font-bold text-profit">+12.4%</p>
            <p className="text-xs text-white/40">Volume Growth</p>
          </div>
        </GlassCard>
      </div>

      {/* Volume Chart */}
      <GlassCard delay={0.2}>
        <h3 className="text-sm font-semibold text-white/70 mb-4">24h Volume Distribution</h3>
        <div className="h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={volumeData}>
              <CartesianGrid stroke="rgba(255,255,255,0.03)" strokeDasharray="3 3" />
              <XAxis dataKey="hour" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}K`} />
              <Tooltip
                contentStyle={{ background: "rgba(10,10,18,0.95)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, fontSize: 12 }}
                formatter={(value) => [`$${(Number(value) / 1000).toFixed(0)}K`, "Volume"]}
              />
              <Bar dataKey="volume" radius={[4, 4, 0, 0]} fill="#D4AF37" opacity={0.7} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search markets..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06] text-sm text-white/80 placeholder:text-white/20 focus:outline-none focus:border-gold/30 transition-all"
          />
        </div>
        <div className="flex gap-2">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeCategory === cat
                  ? "bg-gold/20 text-gold border border-gold/30"
                  : "bg-white/[0.03] text-white/40 border border-white/[0.06] hover:bg-white/[0.06]"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Market Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((market, i) => (
          <motion.div
            key={market.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.05 }}
            whileHover={{ y: -2 }}
            className="glass-card p-5 cursor-pointer transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <span className="text-[10px] text-gold uppercase tracking-widest font-medium">{market.category}</span>
                <h3 className="text-sm font-semibold text-white/90 mt-1">{market.question}</h3>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              {market.outcomes.map((o, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <span className="text-xs text-white/50 min-w-[80px]">{o.name}</span>
                  <div className="flex-1 h-2 rounded-full bg-white/[0.04] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${o.price * 100}%` }}
                      transition={{ delay: 0.5 + idx * 0.1, duration: 0.6 }}
                      className="h-full rounded-full bg-gold/60"
                    />
                  </div>
                  <span className="text-xs text-white/70 font-medium min-w-[35px] text-right">{(o.price * 100).toFixed(0)}¢</span>
                  <span className={`text-[10px] min-w-[40px] text-right flex items-center gap-0.5 ${o.change24h >= 0 ? "text-profit" : "text-loss"}`}>
                    {o.change24h >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {Math.abs(o.change24h)}%
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-[10px] text-white/30 pt-3 border-t border-white/[0.04]">
              <span>Vol: ${(market.volume24h / 1e6).toFixed(2)}M</span>
              <span>Liq: ${(market.liquidity / 1e6).toFixed(1)}M</span>
              <span>Ends: {market.endDate}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
