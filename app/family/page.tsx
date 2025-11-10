"use client";

import { Coins, Wallet } from "lucide-react";
import { useState } from "react";
import {
  Cell,
  Pie,
  PieChart as RePieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

// Mock data
const familyPorts = [
  {
    id: 1,
    name: "Mom's Portfolio",
    relation: "Mother",
    update: "Last updated 2 hours ago",
    time: "2 hours ago",
    portfolioValue: 125000,
    portfolio: [
      { name: "Stocks", value: 50000, color: "#3b82f6" },
      { name: "Bonds", value: 35000, color: "#10b981" },
      { name: "Crypto", value: 25000, color: "#f59e0b" },
      { name: "Cash", value: 15000, color: "#8b5cf6" },
    ],
  },
  {
    id: 2,
    name: "Dad's Savings",
    relation: "Father",
    update: "Last updated Today",
    time: "Today",
    portfolioValue: 98000,
    portfolio: [
      { name: "Real Estate", value: 60000, color: "#ef4444" },
      { name: "Stocks", value: 28000, color: "#3b82f6" },
      { name: "Savings", value: 10000, color: "#14b8a6" },
    ],
  },
  {
    id: 3,
    name: "Sister's Fund",
    relation: "Sibling",
    update: "Last updated yesterday",
    time: "1 day ago",
    portfolioValue: 42000,
    portfolio: [
      { name: "ETFs", value: 25000, color: "#8b5cf6" },
      { name: "Crypto", value: 12000, color: "#f59e0b" },
      { name: "Cash", value: 5000, color: "#06b6d4" },
    ],
  },
];

function FamilyPortCard({ port }) {
  const [expanded, setExpanded] = useState(false);
  const portfolio = port.portfolio ?? [];
  const totalValue = port.portfolioValue ?? 0;

  return (
    <div className="rounded-2xl bg-white shadow-sm border border-slate-200 overflow-hidden">
      {/* Header - Always visible */}
      <div className="p-4 sm:p-6">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex-1 min-w-0">
            <p className="text-xs uppercase tracking-wide text-slate-500 mb-1">
              {port.relation}
            </p>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 truncate">
              {port.name}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">{port.update}</p>
          </div>
          <div className="rounded-xl bg-sky-50 px-3 py-2 text-right shrink-0">
            <p className="text-[10px] sm:text-xs text-slate-500 mb-0.5">Pocket value</p>
            <p className="text-base sm:text-lg font-bold text-sky-700">
              ฿{totalValue.toLocaleString()}
            </p>
            <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">{port.time}</p>
          </div>
        </div>

        {/* Toggle button for mobile */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full py-2.5 px-4 rounded-xl bg-slate-50 text-sm font-medium text-slate-700 hover:bg-slate-100 active:bg-slate-200 transition-colors sm:hidden"
        >
          {expanded ? "Hide Details" : "View Details"}
        </button>
      </div>

      {/* Content - Expandable on mobile, always visible on desktop */}
      <div className={`${expanded ? "block" : "hidden"} sm:block`}>
        <div className="px-4 pb-4 sm:px-6 sm:pb-6 space-y-4">
          {/* Portfolio breakdown */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600">
              <Wallet className="h-4 w-4 text-sky-500" />
              <span className="font-medium">Pocket focus</span>
            </div>
            <div className="space-y-2 rounded-xl bg-slate-50 p-3 sm:p-4">
              {portfolio.length === 0 && (
                <p className="text-sm text-slate-500">No investments recorded yet.</p>
              )}
              {portfolio.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-3 text-sm py-1"
                >
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span
                      className="h-3 w-3 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="truncate">{item.name}</span>
                  </div>
                  <span className="font-semibold text-slate-900 shrink-0">
                    ฿{item.value.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Chart */}
          <div className="rounded-xl bg-slate-50 p-4">
            {portfolio.length > 0 ? (
              <div className="relative h-48 sm:h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RePieChart>
                    <Pie
                      data={portfolio}
                      dataKey="value"
                      nameKey="name"
                      innerRadius="55%"
                      outerRadius="85%"
                      paddingAngle={2}
                      strokeWidth={0}
                    >
                      {portfolio.map((slice) => (
                        <Cell key={slice.name} fill={slice.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        fontSize: 14,
                        borderRadius: "8px",
                        border: "none",
                        boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                      }}
                      formatter={(value, name) => [
                        `฿${Number(value).toLocaleString()}`,
                        name,
                      ]}
                    />
                  </RePieChart>
                </ResponsiveContainer>
                {/* Center label with person's initial */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center shadow-lg mb-2">
                      <span className="text-2xl sm:text-3xl font-bold text-white">
                        {port.name.charAt(0)}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-slate-700">
                      {port.name.split("'")[0]}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex h-48 items-center justify-center text-sm text-slate-500">
                <Coins className="mr-2 h-5 w-5" /> No data yet
              </div>
            )}
          </div>

          {/* Footer note */}
          <p className="text-xs sm:text-sm text-slate-500 pt-2 border-t border-slate-100">
            Watch how each pocket grows and where funds are allocated.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FamilyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
            Family pockets
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Check where loved ones put their savings today.
          </p>
        </div>

        {/* Cards */}
        <div className="space-y-4">
          {familyPorts.map((port) => (
            <FamilyPortCard key={port.id} port={port} />
          ))}
        </div>
      </div>
    </div>
  );
}