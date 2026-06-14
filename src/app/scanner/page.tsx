"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  ScanSearch,
  Filter,
  ArrowUpDown,
  ExternalLink,
  Shield,
  AlertTriangle,
  Zap,
  TrendingUp,
  DollarSign,
  Activity,
} from "lucide-react";
import GlassCard from "@/components/GlassCard";
import AnimatedNumber from "@/components/AnimatedNumber";
import { arbitrageOpportunities } from "@/lib/mock-data";

type SortKey = "profitPercent" | "volume24h" | "liquidity" | "totalCost";
type RiskFilter = "all" | "low" | "medium" | "high";

export default function ScannerPage() {
  const [sortBy, setSortBy] = useState<SortKey>("profitPercent");
  const [sortAsc, setSortAsc] = useState(false);
  const [riskFilter, setRiskFilter] = useState<RiskFilter>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = arbitrageOpportunities
    .filter((a) => riskFilter === "all" || a.risk === riskFilter)
    .sort((a, b) => {
      const diff = (a[sortBy] as number) - (b[sortBy] as number);
      return sortAsc ? diff : -diff;
    });

  const toggleSort = (key: SortKey) => {
    if (sortBy === key) setSortAsc(!sortAsc);
    else { setSortBy(key); setSortAsc(false); }
  };

  const riskColor = { low: "text-profit bg-profit/10", medium: "text-warn bg-warn/10", high: "text-loss bg-loss/10" };
  const riskIcon = { low: Shield, medium: AlertTriangle, high: AlertTriangle };

  const totalProfit = filtered.reduce((s, a) => s + a.guaranteedProfit * 1000, 0);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <h1 className="text-3xl font-bold font-[family-name:var(--font-playfair)]">
          <span className="gold-text">Arbitrage</span> Scanner
        </h1>
        <p className="text-white/30 text-sm mt-1">Guaranteed profit opportunities detected across markets</p>
      </motion.div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard delay={0} className="flex items-center gap-4">
          <div className="p-2.5 rounded-xl bg-gold/10"><ScanSearch className="w-5 h-5 text-gold" /></div>
          <div>
            <p className="text-2xl font-bold"><AnimatedNumber value={filtered.length} /></p>
            <p className="text-xs text-white/40">Opportunities</p>
          </div>
        </GlassCard>
        <GlassCard delay={0.05} className="flex items-center gap-4">
          <div className="p-2.5 rounded-xl bg-profit/10"><TrendingUp className="w-5 h-5 text-profit" /></div>
          <div>
            <p className="text-2xl font-bold text-profit"><AnimatedNumber value={filtered.length > 0 ? filtered[0].profitPercent : 0} decimals={1} suffix="%" /></p>
            <p className="text-xs text-white/40">Best Arb %</p>
          </div>
        </GlassCard>
        <GlassCard delay={0.1} className="flex items-center gap-4">
          <div className="p-2.5 rounded-xl bg-gold/10"><DollarSign className="w-5 h-5 text-gold" /></div>
          <div>
            <p className="text-2xl font-bold"><AnimatedNumber value={totalProfit} prefix="$" decimals={0} /></p>
            <p className="text-xs text-white/40">Est. Total Profit (1K ea)</p>
          </div>
        </GlassCard>
        <GlassCard delay={0.15} className="flex items-center gap-4">
          <div className="p-2.5 rounded-xl bg-profit/10"><Activity className="w-5 h-5 text-profit" /></div>
          <div>
            <p className="text-2xl font-bold"><AnimatedNumber value={2400} /></p>
            <p className="text-xs text-white/40">Markets Scanned</p>
          </div>
        </GlassCard>
      </div>

      {/* Filters */}
      <GlassCard delay={0.2} hover={false}>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-white/40">
            <Filter className="w-4 h-4" />
            <span className="text-xs font-medium">Risk:</span>
          </div>
          {(["all", "low", "medium", "high"] as RiskFilter[]).map((r) => (
            <motion.button
              key={r}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setRiskFilter(r)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                riskFilter === r
                  ? "bg-gold/20 text-gold border border-gold/30"
                  : "bg-white/[0.03] text-white/40 border border-white/[0.06] hover:bg-white/[0.06]"
              }`}
            >
              {r}
            </motion.button>
          ))}

          <div className="ml-auto flex items-center gap-2 text-white/40">
            <ArrowUpDown className="w-4 h-4" />
            <span className="text-xs font-medium">Sort:</span>
          </div>
          {([
            { key: "profitPercent" as SortKey, label: "Profit %" },
            { key: "volume24h" as SortKey, label: "Volume" },
            { key: "liquidity" as SortKey, label: "Liquidity" },
          ]).map((s) => (
            <motion.button
              key={s.key}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleSort(s.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                sortBy === s.key
                  ? "bg-gold/20 text-gold border border-gold/30"
                  : "bg-white/[0.03] text-white/40 border border-white/[0.06] hover:bg-white/[0.06]"
              }`}
            >
              {s.label} {sortBy === s.key && (sortAsc ? "↑" : "↓")}
            </motion.button>
          ))}
        </div>
      </GlassCard>

      {/* Arbitrage Cards */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((arb, i) => {
            const RiskIconComp = riskIcon[arb.risk];
            const isExpanded = expandedId === arb.id;
            return (
              <motion.div
                key={arb.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                onClick={() => setExpandedId(isExpanded ? null : arb.id)}
                className="glass-card p-5 cursor-pointer"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Zap className="w-4 h-4 text-gold flex-shrink-0" />
                      <h3 className="text-base font-semibold text-white/90 truncate">{arb.market}</h3>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-white/30">
                      <span>{arb.event}</span>
                      <span>·</span>
                      <span className={`flex items-center gap-1 px-1.5 py-0.5 rounded ${riskColor[arb.risk]}`}>
                        <RiskIconComp className="w-3 h-3" />
                        {arb.risk}
                      </span>
                      <span>·</span>
                      <span>Expires: {arb.expiresAt}</span>
                    </div>
                  </div>
                  <div className="text-right ml-4 flex-shrink-0">
                    <motion.p
                      className="text-2xl font-bold text-profit"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      +{arb.profitPercent}%
                    </motion.p>
                    <p className="text-[10px] text-white/30 uppercase tracking-wider">guaranteed</p>
                  </div>
                </div>

                {/* Outcomes Bar */}
                <div className="mt-4 flex gap-1 h-2 rounded-full overflow-hidden bg-white/[0.03]">
                  {arb.outcomes.map((o, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ width: 0 }}
                      animate={{ width: `${o.price * 100}%` }}
                      transition={{ delay: 0.3 + idx * 0.1, duration: 0.6 }}
                      className="h-full rounded-full"
                      style={{
                        background: idx === 0 ? "#D4AF37" : idx === 1 ? "#00E676" : idx === 2 ? "#448AFF" : "#FF5252",
                        opacity: 0.7,
                      }}
                    />
                  ))}
                </div>

                <div className="mt-2 flex items-center justify-between text-xs text-white/30">
                  <div className="flex gap-3">
                    {arb.outcomes.map((o, idx) => (
                      <span key={idx}>
                        <span className="text-white/50">{o.name}:</span> {(o.price * 100).toFixed(0)}¢
                      </span>
                    ))}
                  </div>
                  <span className="text-white/50 font-medium">Total: {(arb.totalCost * 100).toFixed(0)}¢</span>
                </div>

                {/* Expanded Detail */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 pt-4 border-t border-white/[0.06]"
                    >
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-[10px] text-white/30 uppercase tracking-wider mb-1">Investment (1K)</p>
                          <p className="text-sm font-semibold">${(arb.totalCost * 1000).toFixed(2)}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-white/30 uppercase tracking-wider mb-1">Guaranteed Return</p>
                          <p className="text-sm font-semibold text-profit">${(arb.guaranteedProfit * 1000).toFixed(2)}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-white/30 uppercase tracking-wider mb-1">24h Volume</p>
                          <p className="text-sm font-semibold">${(arb.volume24h / 1e6).toFixed(2)}M</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-white/30 uppercase tracking-wider mb-1">Liquidity</p>
                          <p className="text-sm font-semibold">${(arb.liquidity / 1e6).toFixed(1)}M</p>
                        </div>
                      </div>

                      <h4 className="text-xs font-semibold text-white/50 mb-2">Execution Strategy</h4>
                      <div className="space-y-2">
                        {arb.outcomes.map((o, idx) => (
                          <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-gold font-mono">#{idx + 1}</span>
                              <span className="text-sm text-white/70">Buy <span className="text-white/90 font-medium">{o.name}</span> YES</span>
                            </div>
                            <div className="flex items-center gap-4">
                              <span className="text-xs text-white/40">@ {(o.price * 100).toFixed(0)}¢</span>
                              <span className="text-xs text-white/40">{o.platform}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 flex gap-3">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-gold to-gold-dark text-dark-1 text-sm font-bold"
                        >
                          Execute Arbitrage
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="px-4 py-2.5 rounded-xl border border-white/[0.08] text-white/50 text-sm hover:bg-white/[0.04]"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
