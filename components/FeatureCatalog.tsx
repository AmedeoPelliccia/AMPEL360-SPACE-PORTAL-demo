import React, { useState } from 'react';
import { FEATURES_DATA } from '../data';
import { PortalFeature, STK_COLORS } from '../types';
import { Boxes, Zap, Search, Info, ShieldAlert, Cpu, GitBranch, Layers, CheckCircle, User, Anchor, FileOutput, Layout, Server, AlertTriangle } from 'lucide-react';

export const FeatureCatalog: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredFeatures = FEATURES_DATA.filter(f => 
    f.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    f.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.knotId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getPriorityStyles = (priority: PortalFeature['priority']) => {
    switch (priority) {
      case 'MUST': return { bg: 'bg-emerald-900/30', border: 'border-emerald-500/50', text: 'text-emerald-400', icon: CheckCircle };
      case 'SHOULD': return { bg: 'bg-blue-900/30', border: 'border-blue-500/50', text: 'text-blue-400', icon: GitBranch };
      case 'COULD': return { bg: 'bg-amber-900/30', border: 'border-amber-500/50', text: 'text-amber-400', icon: Layers };
      case 'WON\'T': return { bg: 'bg-red-900/30', border: 'border-red-500/50', text: 'text-red-400', icon: ShieldAlert };
    }
  };

  const getStkColor = (stk: string) => {
    const key = stk.startsWith('STK_') ? stk : `STK_${stk.trim()}`;
    return STK_COLORS[key] || '#94a3b8';
  };

  return (
    <div className="p-6 h-full flex flex-col gap-6">
      {/* Header & Filter */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900/50 p-6 rounded-lg border border-slate-800">
        <div className="flex items-center gap-4">
           <div className="w-12 h-12 rounded bg-pink-500/10 flex items-center justify-center border border-pink-500/30 shadow-lg shadow-pink-900/20">
              <Boxes className="w-8 h-8 text-pink-500" />
           </div>
           <div>
              <h2 className="text-2xl font-bold text-white">Portal Feature Register</h2>
              <p className="text-xs text-slate-500 uppercase tracking-widest font-mono">ATA 00 | AoR Portal Entry: STK_CM | LC01-K01</p>
           </div>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 text-slate-500 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search by ID, Title, Owner or Knot..."
            className="w-full bg-slate-950 border border-slate-700 text-white pl-10 pr-4 py-2 rounded focus:outline-none focus:border-pink-500 transition-colors"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto pb-24 pr-2">
        {filteredFeatures.map((feature, idx) => {
          const style = getPriorityStyles(feature.priority);
          const Icon = style.icon;
          return (
            <div key={feature.id} className="group bg-slate-900/40 border border-slate-800 rounded-xl overflow-hidden hover:border-pink-500/30 transition-all flex flex-col shadow-lg shadow-black/40">
              {/* Card Header */}
              <div className="p-5 border-b border-slate-800">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-pink-500 font-bold bg-pink-900/20 px-1.5 py-0.5 rounded border border-pink-900/30">F-{idx + 1}</span>
                    <span className="text-[10px] font-mono text-slate-500">{feature.id}</span>
                  </div>
                  <div className={`flex items-center gap-1.5 px-2 py-1 rounded text-[10px] font-bold border ${style.bg} ${style.border} ${style.text}`}>
                    <Icon className="w-3 h-3" />
                    {feature.priority}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-slate-100 leading-tight group-hover:text-pink-400 transition-colors">{feature.title}</h3>
              </div>

              {/* Meta Info Row */}
              <div className="px-5 py-3 bg-black/20 grid grid-cols-2 gap-2 border-b border-slate-800">
                 <div className="flex flex-col">
                    <span className="text-[9px] text-slate-500 uppercase font-bold flex items-center gap-1"><User className="w-2.5 h-2.5" /> Owner</span>
                    <span className="text-[11px] font-bold" style={{ color: getStkColor(feature.owner) }}>{feature.owner}</span>
                 </div>
                 <div className="flex flex-col">
                    <span className="text-[9px] text-slate-500 uppercase font-bold flex items-center gap-1"><Anchor className="w-2.5 h-2.5" /> Knot</span>
                    <span className="text-[11px] font-mono text-red-400">{feature.knotId}</span>
                 </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 space-y-4">
                 <p className="text-sm text-slate-400 leading-relaxed italic border-l-2 border-slate-700 pl-3">
                   {feature.description}
                 </p>

                 {/* Stakeholder Dependencies */}
                 <div>
                    <h5 className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-2 flex items-center gap-2">
                       <ShieldAlert className="w-3 h-3 text-indigo-400" /> STK Dependencies
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {feature.stkDependencies.map((stk, i) => (
                         <span 
                            key={i} 
                            className="text-[9px] px-1.5 py-0.5 rounded border font-bold"
                            style={{ color: getStkColor(stk), borderColor: `${getStkColor(stk)}44`, backgroundColor: `${getStkColor(stk)}11` }}
                         >
                           {stk}
                         </span>
                      ))}
                    </div>
                 </div>

                 {/* Evidence / Output */}
                 <div className="bg-slate-950 p-3 rounded border border-slate-800 border-dashed">
                    <h5 className="text-[10px] uppercase font-bold text-slate-600 tracking-widest mb-1.5 flex items-center gap-2">
                       <FileOutput className="w-3 h-3 text-emerald-500" /> Evidence / Output
                    </h5>
                    <p className="text-[11px] text-slate-300 font-mono leading-tight">{feature.evidenceSalida}</p>
                 </div>
              </div>

              {/* Card Footer: Arch Mapping */}
              <div className="px-5 py-4 bg-black/40 border-t border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                   <div className="flex flex-col">
                      <span className="text-[9px] text-slate-500 uppercase font-bold flex items-center gap-1"><Layout className="w-2.5 h-2.5" /> UI Component</span>
                      <span className="text-[10px] font-mono text-cyan-400">{feature.uiComponent}</span>
                   </div>
                   <div className="flex flex-col items-end text-right">
                      <span className="text-[9px] text-slate-500 uppercase font-bold flex items-center gap-1 justify-end"><Server className="w-2.5 h-2.5" /> Backend Service</span>
                      <span className="text-[10px] font-mono text-amber-400">{feature.backendService}</span>
                   </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Legend / Footer Note */}
      <div className="fixed bottom-20 right-6 bg-slate-900 border border-slate-700 px-4 py-2 rounded-full shadow-2xl flex items-center gap-4 text-xs z-40 backdrop-blur-md">
        <span className="flex items-center gap-1.5 text-slate-400"><AlertTriangle className="w-3.5 h-3.5 text-amber-500" /> 23 Formal Features Cataloged</span>
        <div className="h-4 w-[1px] bg-slate-700" />
        <span className="text-slate-500 font-mono">v6.0 COMPLIANT ARCHITECTURE</span>
      </div>
    </div>
  );
};