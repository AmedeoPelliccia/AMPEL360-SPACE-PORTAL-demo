import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { ATARecord, DOMAIN_COLORS } from '../types';

interface DashboardProps {
  data: ATARecord[];
}

export const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  // 1. Calculate Domain Distribution
  const domainCounts = data.reduce((acc, curr) => {
    acc[curr.domain] = (acc[curr.domain] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.entries(domainCounts).map(([name, value]) => ({
    name,
    value,
  }));

  // 2. Calculate Top Knots
  const knotCounts = data.reduce((acc, curr) => {
    curr.knots.forEach(k => {
      acc[k] = (acc[k] || 0) + 1;
    });
    return acc;
  }, {} as Record<string, number>);

  const barData = Object.entries(knotCounts)
    .map(([name, value]) => ({ name, value: Number(value) }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 10);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 overflow-y-auto h-full">
      {/* Domain Distribution Card */}
      <div className="bg-slate-900/80 border border-slate-700 rounded-lg p-6 shadow-xl backdrop-blur-sm h-fit">
        <h3 className="text-xl font-bold text-slate-100 mb-4 tracking-wide border-b border-slate-700 pb-2">
          Domain Distribution
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={DOMAIN_COLORS[entry.name] || '#cbd5e1'} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f1f5f9' }}
                itemStyle={{ color: '#e2e8f0' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 text-[10px] text-slate-400">
            {pieData.map(d => (
                <div key={d.name} className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: DOMAIN_COLORS[d.name] || '#cbd5e1' }}></span>
                    <span className="truncate">{d.name} ({d.value})</span>
                </div>
            ))}
        </div>
      </div>

      {/* Uncertainty Knots Card */}
      <div className="bg-slate-900/80 border border-slate-700 rounded-lg p-6 shadow-xl backdrop-blur-sm h-fit">
        <h3 className="text-xl font-bold text-slate-100 mb-4 tracking-wide border-b border-slate-700 pb-2">
          Top Uncertainty Knots
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                cursor={{fill: '#1e293b'}}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f1f5f9' }}
              />
              <Bar dataKey="value" fill="#38bdf8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-4 text-xs text-slate-400">
            Frequency of uncertainty "Knots" appearing across ATAs. Higher frequency indicates systemic cross-domain risks.
        </p>
      </div>

       {/* Quick Stats */}
       <div className="col-span-1 md:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4 pb-12">
            <div className="bg-slate-800/50 p-4 rounded border border-slate-700 flex flex-col items-center">
                <span className="text-slate-400 text-sm">Total ATAs</span>
                <span className="text-3xl font-mono font-bold text-white">{data.length}</span>
            </div>
            <div className="bg-slate-800/50 p-4 rounded border border-slate-700 flex flex-col items-center">
                <span className="text-slate-400 text-sm">Tech Domains</span>
                <span className="text-3xl font-mono font-bold text-emerald-400">{domainCounts['T-TECHNOLOGY'] || 0}</span>
            </div>
            <div className="bg-slate-800/50 p-4 rounded border border-slate-700 flex flex-col items-center">
                <span className="text-slate-400 text-sm">Neural Networks</span>
                <span className="text-3xl font-mono font-bold text-pink-500">{domainCounts['N-NEURAL_NETWORKS'] || 0}</span>
            </div>
            <div className="bg-slate-800/50 p-4 rounded border border-slate-700 flex flex-col items-center">
                <span className="text-slate-400 text-sm">Sim & Test</span>
                <span className="text-3xl font-mono font-bold text-yellow-400">{domainCounts['S-SIM_TEST'] || 0}</span>
            </div>
       </div>
    </div>
  );
};