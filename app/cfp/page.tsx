"use client";

import { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Lightbulb, PhoneCall, CheckCircle2 } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toaster";

// Mock recommended portfolio options
const cfpPortfolios = [
  {
    id: 1,
    name: "Plan A",
    desc: "Focus on capital protection and steady income.",
    riskLevel: "Low",
    data: [
      { name: "Fixed Income", value: 60, color: "#93c5fd" },
      { name: "Equity (Stocks)", value: 20, color: "#38bdf8" },
      { name: "Real Estate", value: 10, color: "#a5b4fc" },
      { name: "Gold", value: 5, color: "#fbbf24" },
      { name: "Cash", value: 5, color: "#f9a8d4" },
    ],
  },
  {
    id: 2,
    name: "Plan B",
    desc: "Mix of growth and stability for moderate risk takers.",
    riskLevel: "Medium",
    data: [
      { name: "Fixed Income", value: 40, color: "#93c5fd" },
      { name: "Equity (Stocks)", value: 35, color: "#38bdf8" },
      { name: "Real Estate", value: 15, color: "#a5b4fc" },
      { name: "Gold", value: 5, color: "#fbbf24" },
      { name: "Cash", value: 5, color: "#f9a8d4" },
    ],
  },
  // {
  //   id: 3,
  //   name: "Plan C",
  //   desc: "Designed for long-term capital appreciation.",
  //   riskLevel: "High",
  //   data: [
  //     { name: "Fixed Income", value: 25, color: "#93c5fd" },
  //     { name: "Equity (Stocks)", value: 55, color: "#38bdf8" },
  //     { name: "Real Estate", value: 10, color: "#a5b4fc" },
  //     { name: "Gold", value: 5, color: "#fbbf24" },
  //     { name: "Cash", value: 5, color: "#f9a8d4" },
  //   ],
  // },
];

export default function CfpGuidancePage() {
  const [selectedId, setSelectedId] = useState<number | null>(cfpPortfolios[0]?.id ?? null);
  const { toast } = useToast();
  const selected = cfpPortfolios.find((p) => p.id === selectedId);

  const handleConfirm = () => {
    toast({
      title: "Plan confirmed",
      description: `You selected the ${selected?.name}. A CFP will contact you shortly (mock).`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">CFP Guidance Plans</h1>
          <p className="text-sm text-slate-500">
            Choose a plan to view the recommended asset mix.
          </p>
        </div>
        <Button asChild size="sm" className="gap-2">
          <a href="tel:+6621110000">
            <PhoneCall className="h-4 w-4" />
          </a>
        </Button>
      </div>

      {/* Plan Selector */}
      <section className="space-y-3">
        {cfpPortfolios.map((plan) => (
          <button
            key={plan.id}
            onClick={() => setSelectedId(plan.id)}
            className={`w-full text-left ${
              selectedId === plan.id ? "ring-2 ring-sky-400" : "ring-1 ring-transparent"
            } rounded-2xl bg-white p-4 shadow-sm transition`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-base font-semibold text-slate-900">{plan.name}</p>
                <p className="text-sm text-slate-500">{plan.desc}</p>
              </div>
              <div
                className={`rounded-xl px-3 py-1 text-sm font-medium ${
                  plan.riskLevel === "High"
                    ? "bg-rose-100 text-rose-700"
                    : plan.riskLevel === "Medium"
                    ? "bg-amber-100 text-amber-700"
                    : "bg-emerald-100 text-emerald-700"
                }`}
              >
                {plan.riskLevel}
              </div>
            </div>
          </button>
        ))}
      </section>

      {/* Selected Plan Details */}
      {selected && (
        <Card className="space-y-5 p-6">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-amber-500" />
            <h2 className="text-lg font-semibold text-slate-800">
              {selected.name} Allocation
            </h2>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={selected.data}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  labelLine={false}
                  // label={({ name, value }) => `${name}: ${value}%`}
                >
                  {selected.data.map((item, index) => (
                    <Cell key={`cell-${index}`} fill={item.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    background: "white",
                  }}
                  itemStyle={{
                    color: "#0f172a",
                    fontWeight: 500,
                  }}
                  formatter={(value: number, name: string) => [`${value}%`, name]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Allocation Breakdown */}
          <div className="space-y-2">
            {selected.data.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between text-sm text-slate-600"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.name}
                </div>
                <p className="font-semibold text-slate-900">{item.value}%</p>
              </div>
            ))}
          </div>

          <p className="text-xs text-slate-500">
            This portfolio mix is suggested for your selected risk level.
            Contact our certified planners for personalized advice.
          </p>

          {/* ✅ Confirmation Button */}
          <div className="pt-2">
            <Button
              size="lg"
              className="w-full gap-2 rounded-xl bg-sky-500 text-white hover:bg-sky-600"
              onClick={handleConfirm}
            >
              <CheckCircle2 className="h-5 w-5" />
              Confirm this Plan
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
