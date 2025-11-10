"use client";

import { Heart, LineChart, PiggyBank, Shield, Wallet, Phone, ArrowRight, TrendingUp, Bell } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useMockData } from "@/context/mock-data-context";

const newsItems = [
  {
    title: "Pension boost deposited",
    detail: "Government top-up was received this morning.",
    time: "Today",
    type: "success"
  },
  {
    title: "Ken rebalanced his pocket",
    detail: "10% moved into green energy funds.",
    time: "3h ago",
    type: "info"
  },
  {
    title: "Health reminder",
    detail: "Doctor Siri suggests logging BP after dinner.",
    time: "Yesterday",
    type: "health"
  },
];

const serviceTiles = [
  {
    href: "/stocks",
    title: "Invest pocket",
    detail: "Soft charts show how the family portfolio is doing.",
    icon: LineChart,
    color: "from-emerald-500 to-teal-500"
  },
  {
    href: "/transactions?view=insurance",
    title: "Insurance desk",
    detail: "Upload bills and follow review status.",
    icon: Shield,
    color: "from-blue-500 to-indigo-500"
  },
  {
    href: "/cfp",
    title: "CFP+",
    detail: "AI assistant to personalize your portfolio.",
    icon: Phone,
    color: "from-purple-500 to-pink-500"
  },
];

export default function HomePage() {
  const { familyPorts, savings, transactions } = useMockData();
  const nextFamily = familyPorts[0];
  const topGoal = savings[0];
  const lastTxn = transactions[0];

  const goalProgress = (topGoal.amountSaved / topGoal.targetAmount) * 100;
  const goalCompletion = `${Math.round(goalProgress)}% complete`;
  const familyUpdates = `${familyPorts.length} updates`;

  const quickActions = [
    {
      href: "/family",
      title: "Family ports",
      badge: familyUpdates,
      icon: Heart,
      gradient: "from-rose-500 to-pink-500"
    },
    {
      href: "/edocuments",
      title: "E-Document",
      badge: lastTxn.time,
      icon: Wallet,
      gradient: "from-amber-500 to-orange-500"
    },
    {
      href: "/savings",
      title: "Goals",
      badge: goalCompletion,
      icon: PiggyBank,
      gradient: "from-green-500 to-emerald-500"
    },
    {
      href: "/chat",
      title: "Care chat",
      badge: "2 unread",
      icon: Shield,
      gradient: "from-blue-500 to-cyan-500"
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pb-6">
      {/* Enhanced Greeting Section with Gradient */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-500 via-blue-500 to-indigo-600 p-6 shadow-xl mb-6">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-white/90 font-medium">สวัสดีค่ะ</p>
            <Bell className="h-5 w-5 text-white/80" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-1">CloudPocket+</h1>
          
          {nextFamily && (
            <>
              {/* <p className="mt-3 text-sm text-white/90">
                Next update from <span className="font-bold text-white">{nextFamily.name}</span>
              </p>
              <p className="text-xs text-white/75 mb-3">{nextFamily.time}</p>
              
              <div className="mt-4 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 p-4">
                <p className="text-sm text-white font-medium flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Watching
                </p>
                <p className="text-xs text-white/90 mt-1">{nextFamily.update}</p>
              </div> */}
            </>
          )}
        </div>
      </section>

      <div className="px-4 space-y-6">
        {/* Enhanced Quick Actions with Gradients */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Quick actions</h2>
            <span className="text-xs text-slate-500">Tap to open</span>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <a
                  key={action.title}
                  href={action.href}
                  className="group relative overflow-hidden rounded-2xl bg-white p-5 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${action.gradient} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity`}></div>
                  
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${action.gradient} shadow-lg mb-3`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  
                  <p className="text-base font-bold text-slate-900 mb-1">
                    {action.title}
                  </p>
                  <p className="text-xs text-slate-500 font-medium">{action.badge}</p>
                  
                  <ArrowRight className="absolute bottom-4 right-4 h-4 w-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              );
            })}
          </div>
        </section>

        {/* Enhanced News Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Today's notes</h2>
            <a href="/chat" className="text-sm font-bold text-sky-600 flex items-center gap-1 hover:gap-2 transition-all">
              See all <ArrowRight className="h-3 w-3" />
            </a>
          </div>
          
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {newsItems.map((item) => (
              <div
                key={item.title}
                className="min-w-[280px] flex-shrink-0 rounded-2xl bg-white p-5 shadow-md hover:shadow-lg transition-all duration-300 border border-slate-100"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{item.time}</span>
                  <div className={`h-2 w-2 rounded-full ${
                    item.type === 'success' ? 'bg-green-500' :
                    item.type === 'info' ? 'bg-blue-500' : 'bg-purple-500'
                  }`}></div>
                </div>
                
                <p className="text-base font-bold text-slate-900 mb-2">
                  {item.title}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Enhanced Services Section */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Services</h2>
          
          <div className="grid grid-cols-3 gap-3">
            {serviceTiles.map((service) => {
              const Icon = service.icon;
              return (
                <a
                  key={service.title}
                  href={service.href}
                  className="group flex flex-col items-center justify-center rounded-2xl bg-white p-4 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${service.color} shadow-lg mb-3 group-hover:scale-110 transition-transform`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <p className="text-xs font-bold text-slate-800 text-center leading-tight">{service.title}</p>
                </a>
              );
            })}
          </div>
        </section>

        {/* Enhanced Savings and Transactions */}
        <section className="space-y-3">
          {/* Top Goal Card */}
          <div className="rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 p-6 shadow-xl text-white">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-white/80 font-medium">Top goal</p>
              <PiggyBank className="h-5 w-5 text-white/80" />
            </div>
            
            <p className="text-xl font-bold mb-4">{topGoal.title}</p>
            
            <div className="space-y-3">
              <div className="h-3 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm">
                <div 
                  className="h-full bg-white rounded-full transition-all duration-500 shadow-lg"
                  style={{ width: `${goalProgress}%` }}
                ></div>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span className="font-bold">฿{topGoal.amountSaved.toLocaleString()}</span>
                <span className="text-white/80">of ฿{topGoal.targetAmount.toLocaleString()}</span>
              </div>
              
              <div className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                <span className="text-xs font-bold">{Math.round(goalProgress)}% complete</span>
              </div>
            </div>
          </div>

          {/* Last Transaction Card */}
          <div className="rounded-2xl bg-white p-5 shadow-md border border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-slate-500 font-medium">Last banking</p>
              <Wallet className="h-5 w-5 text-slate-400" />
            </div>
            
            <div className="flex items-baseline gap-2 mb-2">
              <p className="text-xl font-bold text-slate-900">฿{lastTxn.amount.toLocaleString()}</p>
              <span className="text-sm text-slate-500">· {lastTxn.type}</span>
            </div>
            
            <p className="text-sm text-slate-700 font-medium mb-1">{lastTxn.name}</p>
            <p className="text-xs text-slate-400">{lastTxn.time}</p>
          </div>
        </section>
      </div>

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}