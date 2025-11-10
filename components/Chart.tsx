"use client";

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface ChartProps {
  data: { month: string; value: number }[];
  color?: string;
}

export function PortfolioChart({ data, color = "#38bdf8" }: ChartProps) {
  return (
    <div className="w-full h-64 sm:h-96 rounded-3xl border border-white/50 bg-white/90 p-4 sm:p-6 shadow-sm">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
        >
          <defs>
            <linearGradient id="portfolio" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.8} />
              <stop offset="95%" stopColor={color} stopOpacity={0.1} />
            </linearGradient>
          </defs>

          <XAxis
            dataKey="month"
            stroke="#94a3b8"
            tick={{ fontSize: 12 }}
            tickMargin={8}
          />
          <YAxis
            stroke="#94a3b8"
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => `${value / 1000}k`}
          />
          <Tooltip
            contentStyle={{
              fontSize: 14,
              backgroundColor: "rgba(255,255,255,0.9)",
              borderRadius: "0.5rem",
              border: "1px solid #e2e8f0",
            }}
            itemStyle={{ color: "#0f172a" }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            fill="url(#portfolio)"
            strokeWidth={3}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
