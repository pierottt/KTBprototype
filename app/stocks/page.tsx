"use client";

import { ArrowDownRight, ArrowUpRight, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PortfolioChart } from "@/components/Chart";
import { useMockData } from "@/context/mock-data-context";
import { useToast } from "@/components/ui/toaster";

export default function StocksPage() {
  const { stocks, stockHistory } = useMockData();
  const { toast } = useToast();

  const handleOrder = (action: string, ticker: string) =>
    toast({ title: "Order executed (mock)", description: `${action} order placed for ${ticker}.` });

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Invest pocket</h1>
        <p className="text-sm text-slate-500">Soft charts for the stocks you follow.</p>
      </div>

      <div className="grid gap-3">
        {stocks.map((stock) => (
          <Card key={stock.id} className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-base font-semibold text-slate-900">{stock.ticker}</p>
                <p className="text-sm text-slate-500">{stock.name}</p>
              </div>
              <span
                className={`flex items-center gap-1 rounded-full px-3 py-1 text-sm font-semibold ${
                  stock.change >= 0 ? "bg-sky-100 text-sky-700" : "bg-rose-100 text-rose-600"
                }`}
              >
                {stock.change >= 0 ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                {stock.change}%
              </span>
            </div>
            <p className="text-lg font-semibold text-slate-800">฿{stock.value.toLocaleString()}</p>
            <div className="flex gap-2">
              <Button className="flex-1" size="sm" onClick={() => handleOrder("Buy", stock.ticker)}>
                Buy
              </Button>
              <Button variant="outline" className="flex-1" size="sm" onClick={() => handleOrder("Sell", stock.ticker)}>
                Sell
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Card className="space-y-3">
        <p className="text-sm text-slate-500">Portfolio chart</p>
        <PortfolioChart data={stockHistory} color="#14b8a6" />
        <Button className="w-full gap-2" size="sm" onClick={() => handleOrder("Smart invest", "Portfolio")}>
          <ShoppingBag className="h-4 w-4" /> Smart suggestion
        </Button>
      </Card>
    </div>
  );
}
