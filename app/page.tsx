"use client";

import { useState } from "react";
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { Wallet, TrendingUp, DollarSign, Activity, CreditCard, Building, Laptop, Box } from "lucide-react";

const mrrData = [
  { name: 'Jan', total: 4200 },
  { name: 'Feb', total: 4800 },
  { name: 'Mar', total: 5100 },
  { name: 'Apr', total: 5900 },
  { name: 'May', total: 6800 },
  { name: 'Jun', total: 8400 },
];

const streamData = [
  { name: 'Consulting', value: 4500, icon: <Laptop className="w-4 h-4 text-[#00ffaa]" /> },
  { name: 'Micro SaaS', value: 2100, icon: <Box className="w-4 h-4 text-[#0088ff]" /> },
  { name: 'Digital Products', value: 1200, icon: <Wallet className="w-4 h-4 text-purple-400" /> },
  { name: 'ETF Dividends', value: 600, icon: <Building className="w-4 h-4 text-yellow-400" /> },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen p-6 z-10 relative flex flex-col items-center">
      <main className="w-full max-w-6xl z-10 space-y-8 mt-4">
        
        <header className="flex justify-between items-center glass-panel p-6 rounded-2xl">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-xl bg-gradient-to-br from-[#00ffaa]/20 to-[#0088ff]/20 border border-[#00ffaa]/30">
              <TrendingUp className="text-[#00ffaa] w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight glow-text">IncomeStack</h1>
              <p className="text-gray-400 text-sm">Multi-Stream Freelance Dashboard</p>
            </div>
          </div>
          <button className="flex items-center space-x-2 bg-transparent text-[#00ffaa] px-6 py-2 rounded-lg font-medium hover:bg-[#00ffaa] hover:text-black transition-all btn-glow">
            <CreditCard className="w-4 h-4" /> <span>Connect Stripe / Plaid</span>
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="glass-panel p-6 rounded-2xl space-y-2">
            <p className="text-sm font-medium text-gray-400 uppercase tracking-widest">Total MRR</p>
            <h2 className="text-4xl font-bold text-white">$8,400<span className="text-sm text-[#00ffaa] ml-2">↑ 23%</span></h2>
          </div>
          <div className="glass-panel p-6 rounded-2xl space-y-2">
            <p className="text-sm font-medium text-gray-400 uppercase tracking-widest">Active Streams</p>
            <h2 className="text-4xl font-bold text-white">4<span className="text-sm text-[#0088ff] ml-2">+1 this mo</span></h2>
          </div>
          <div className="glass-panel p-6 rounded-2xl space-y-2">
            <p className="text-sm font-medium text-gray-400 uppercase tracking-widest">Est. Taxes (30%)</p>
            <h2 className="text-4xl font-bold text-red-400">$2,520<span className="text-sm text-gray-500 ml-2">To hold</span></h2>
          </div>
          <div className="glass-panel p-6 rounded-2xl space-y-2">
            <p className="text-sm font-medium text-gray-400 uppercase tracking-widest">Runway</p>
            <h2 className="text-4xl font-bold text-white">14<span className="text-sm text-gray-500 ml-2">Months</span></h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <div className="col-span-2 glass-panel p-6 rounded-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-white">Income Growth</h3>
              <div className="flex space-x-2 text-sm bg-[#111] p-1 rounded-lg border border-white/5">
                <button className="px-3 py-1 bg-[#222] text-[#00ffaa] rounded-md shadow-sm">6M</button>
                <button className="px-3 py-1 text-gray-400 hover:text-white transition-colors">1Y</button>
                <button className="px-3 py-1 text-gray-400 hover:text-white transition-colors">ALL</button>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mrrData}>
                  <defs>
                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00ffaa" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00ffaa" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="name" stroke="#666" axisLine={false} tickLine={false} />
                  <YAxis stroke="#666" axisLine={false} tickLine={false} tickFormatter={(value) => \`\$\${value}\`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    itemStyle={{ color: '#00ffaa' }}
                  />
                  <Area type="monotone" dataKey="total" stroke="#00ffaa" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="col-span-1 glass-panel p-6 rounded-2xl flex flex-col">
            <h3 className="text-lg font-bold text-white mb-6">Revenue Breakdown</h3>
            <div className="flex-1 space-y-4">
              {streamData.map((stream, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-[#111] border border-white/5 rounded-xl hover:border-white/20 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-black rounded-lg border border-white/10">
                      {stream.icon}
                    </div>
                    <span className="text-gray-300 font-medium">{stream.name}</span>
                  </div>
                  <span className="text-white font-bold font-mono">${stream.value}</span>
                </div>
              ))}
              <button className="w-full mt-4 py-4 border border-dashed border-white/20 rounded-xl text-gray-400 hover:text-white hover:border-white/40 transition-all flex items-center justify-center space-x-2">
                <DollarSign className="w-4 h-4" />
                <span>Add Revenue Source</span>
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
