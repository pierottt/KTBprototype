"use client";

import { useState, ChangeEvent } from "react";
import { Upload, CheckCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useMockData } from "@/context/mock-data-context";
import { useToast } from "@/components/ui/toaster";

export default function TransactionsPage() {
  const { transactions } = useMockData();
  const { toast } = useToast();
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      toast({ title: "Document attached", description: `${file.name} ready for review.` });
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Banking</h1>
        <p className="text-sm text-slate-500">Send money or upload supporting slips.</p>
      </div>

      <Card className="space-y-4">
        <div className="grid gap-3">
          <Input placeholder="Recipient name" />
          <Input placeholder="Bank / Wallet" />
          <Input placeholder="Amount (THB)" type="number" />
          <Textarea rows={3} placeholder="Notes or guidance" />
        </div>
        <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-4 text-center text-sm text-slate-600">
          <Upload className="mb-2 h-6 w-6" />
          {fileName ? `Attached: ${fileName}` : "Upload PDF / Image"}
          <input type="file" className="sr-only" onChange={handleFile} accept="application/pdf,image/*" />
        </label>
        <div className="flex gap-2">
          <Button className="flex-1 gap-2">
            <CheckCircle className="h-4 w-4" /> Review & send
          </Button>
          <Button variant="outline" className="flex-1">
            Save for later
          </Button>
        </div>
      </Card>

      <section className="space-y-3">
        <p className="text-sm text-slate-500">Recent activity</p>
        <div className="space-y-3">
          {transactions.map((txn) => (
            <Card key={txn.id} className="space-y-1">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>{txn.type}</span>
                <span>฿{txn.amount.toLocaleString()}</span>
              </div>
              <p className="text-base font-semibold text-slate-900">{txn.name}</p>
              <p className="text-xs text-slate-400">{txn.time}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
