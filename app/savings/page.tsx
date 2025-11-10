"use client";

import { useState } from "react";
import { PlusCircle, Sparkles } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";

// Mock data
const mockSavings = [
  { id: 1, title: "Emergency Fund", amountSaved: 25000, targetAmount: 50000, color: "#3b82f6" },
  { id: 2, title: "Vacation Trip", amountSaved: 15000, targetAmount: 30000, color: "#8b5cf6" },
  { id: 3, title: "New Car", amountSaved: 40000, targetAmount: 200000, color: "#ec4899" },
];

export default function SavingsPage() {
  const [open, setOpen] = useState(false);
  const [goalName, setGoalName] = useState("");
  const [amountSaved, setAmountSaved] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [notes, setNotes] = useState("");

  const totalSavings = 80000;
  const totalInvestments = 45000;
  const totalBalance = totalSavings + totalInvestments;

  const data = [
    { name: "Savings", value: totalSavings, color: "#38bdf8" },
    { name: "Investments", value: totalInvestments, color: "#4ade80" },
  ];

  const handleAddGoal = () => {
    alert("Goal added successfully!");
    setOpen(false);
    setGoalName("");
    setAmountSaved("");
    setTargetAmount("");
    setNotes("");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header - Fixed for easy access */}
      <div className="bg-gradient-to-br from-sky-500 to-blue-600 px-4 pt-6 pb-20 rounded-b-3xl shadow-lg">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">
              Cloud Pockets
            </h1>
            <p className="text-blue-100 text-sm">
              Your savings overview
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-1.5 bg-white text-blue-600 hover:bg-blue-50 shadow-md h-10 px-4">
                <PlusCircle className="h-4 w-4" /> Add
              </Button>
            </DialogTrigger>
            <DialogContent className="w-[calc(100vw-32px)] max-w-md">
              <div className="space-y-4">
                <h3 className="text-lg font-bold">New Savings Goal</h3>
                <Input 
                  placeholder="Goal name" 
                  value={goalName}
                  onChange={(e) => setGoalName(e.target.value)}
                  className="h-12 text-base"
                />
                <div className="grid gap-3 grid-cols-2">
                  <Input 
                    type="number" 
                    placeholder="Saved" 
                    value={amountSaved}
                    onChange={(e) => setAmountSaved(e.target.value)}
                    className="h-12 text-base"
                  />
                  <Input 
                    type="number" 
                    placeholder="Target" 
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(e.target.value)}
                    className="h-12 text-base"
                  />
                </div>
                <Textarea 
                  rows={3} 
                  placeholder="Notes (optional)" 
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="text-base"
                />
                <Button className="w-full h-12 text-base bg-blue-600 hover:bg-blue-700" onClick={handleAddGoal}>
                  Save Goal
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Total Balance Card - Prominent */}
        <Card className="bg-white/95 backdrop-blur-sm p-5 shadow-xl border-0 -mb-16">
          <div className="flex items-center justify-between mb-2">
            <p className="text-slate-600 text-sm font-medium">Total Balance</p>
            <Sparkles className="h-5 w-5 text-blue-500" />
          </div>
          <p className="text-3xl font-bold text-slate-900 mb-4">
            ฿{totalBalance.toLocaleString()}
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-sky-50 rounded-xl p-3">
              <p className="text-xs text-slate-600 mb-1">Savings</p>
              <p className="text-lg font-bold text-sky-600">
                ฿{(totalSavings/1000).toFixed(0)}k
              </p>
            </div>
            <div className="bg-green-50 rounded-xl p-3">
              <p className="text-xs text-slate-600 mb-1">Investments</p>
              <p className="text-lg font-bold text-green-600">
                ฿{(totalInvestments/1000).toFixed(0)}k
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Content */}
      <div className="px-4 pt-10 pb-6 space-y-5">
        
        {/* Allocation Chart */}
        <Card className="p-2 bg-white shadow-sm border border-slate-200">
          <h3 className="text-base font-semibold mb-3 text-slate-900">
            Allocation
          </h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={40}
                  outerRadius={70}
                  label={({percent}) => `${(percent * 100).toFixed(0)}%`}
                >
                  {data.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `฿${value.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-4 mt-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-sky-400"></div>
              <span className="text-sm text-slate-600">Savings</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <span className="text-sm text-slate-600">Investments</span>
            </div>
          </div>
        </Card>

        {/* Goals Section */}
        <div>
          <h3 className="text-base font-semibold text-slate-900 mb-3 px-1">
            Savings Goals
          </h3>
          
          <div className="space-y-3">
            {mockSavings.map((goal) => {
              const progress = (goal.amountSaved / goal.targetAmount) * 100;
              return (
                <Card
                  key={goal.id}
                  className="p-4 bg-white shadow-sm border-l-4 active:scale-[0.98] transition-transform"
                  style={{ borderLeftColor: goal.color }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-slate-900 mb-1 truncate">
                        {goal.title}
                      </p>
                      <p className="text-sm text-slate-500">
                        ฿{goal.amountSaved.toLocaleString()} / ฿{goal.targetAmount.toLocaleString()}
                      </p>
                    </div>
                    <div 
                      className="rounded-lg px-3 py-1.5 text-sm font-bold ml-3 flex-shrink-0"
                      style={{ 
                        backgroundColor: `${goal.color}15`,
                        color: goal.color
                      }}
                    >
                      {Math.round(progress)}%
                    </div>
                  </div>
                  
                  <Progress 
                    value={progress} 
                    className="h-2.5"
                  />
                  
                  <p className="text-xs text-slate-500 mt-2">
                    ฿{(goal.targetAmount - goal.amountSaved).toLocaleString()} to go
                  </p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Bottom spacing for mobile navigation */}
        <div className="h-6"></div>
      </div>
    </div>
  );
}
