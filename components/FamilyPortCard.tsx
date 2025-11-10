import { Coins, Wallet } from "lucide-react";
import {
  Cell,
  Pie,
  PieChart as RePieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { FamilyPort } from "@/context/mock-data-context";

interface Props {
  port: FamilyPort;
}

export function FamilyPortCard({ port }: Props) {
  const portfolio = port.portfolio ?? [];
  const totalValue = port.portfolioValue ??
    portfolio.reduce((sum, slice) => sum + (slice.value ?? 0), 0);

  return (
    <Card className="flex flex-col gap-4">
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">{port.relation}</p>
            <CardTitle>{port.name}</CardTitle>
            <p className="text-sm text-slate-500">{port.update}</p>
          </div>
          <div className="rounded-2xl bg-slate-100 px-4 py-3 text-right">
            <p className="text-xs text-slate-500">Pocket value</p>
            <p className="text-lg font-semibold text-slate-900">฿{totalValue.toLocaleString()}</p>
            <p className="text-xs text-slate-400">{port.time}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="grid gap-8 lg:grid-cols-[1.2fr,1fr]">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Wallet className="h-4 w-4 text-sky-500" />
            Pocket focus
          </div>
          <div className="space-y-3 rounded-2xl bg-slate-100 p-4">
            {portfolio.length === 0 && (
              <p className="text-sm text-slate-500">No investments recorded yet.</p>
            )}
            {portfolio.map((item) => (
              <div key={item.name} className="flex items-center justify-between gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: item.color || "#bae6fd" }}
                  />
                  {item.name}
                </div>
                <div className="text-right text-slate-600">
                  <p>฿{item.value.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="h-56 w-full rounded-2xl bg-slate-100 p-3">
          {portfolio.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={portfolio}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="60%"
                  outerRadius="90%"
                  paddingAngle={3}
                  strokeWidth={4}
                >
                  {portfolio.map((slice) => (
                    <Cell key={slice.name} fill={slice.color || "#38bdf8"} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ fontSize: 18 }}
                  formatter={(value: number, name: string) => [`฿${Number(value).toLocaleString()}`, name]}
                />
              </RePieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-slate-500">
              <Coins className="mr-2 h-5 w-5" /> No data yet
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <p className="text-sm text-slate-600">
          Watch how each pocket grows and where funds are allocated.
        </p>
      </CardFooter>
    </Card>
  );
}
