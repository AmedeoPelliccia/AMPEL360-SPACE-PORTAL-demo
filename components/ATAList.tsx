import React, { useState, useMemo } from 'react';
import { ATARecord, DOMAIN_COLORS, STK_COLORS } from '../types';
import { generateSmartPathway } from '../utils';
import { Search, Filter, ChevronRight, Activity, Users, GitMerge, FileText, CheckCircle2, Shield, Globe, Terminal, Link, Lock, Info } from 'lucide-react';

interface ATAListProps {
  data: ATARecord[];
}

export const ATAList: React.FC<ATAListProps> = ({ data }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<string>('ALL');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const domains = useMemo(() => {
    const d = new Set(data.map(item => item.domain));
    return ['ALL', ...Array.from(d)];
  }, [data]);

  const filteredData = data.filter(item => {
    const searchString = `${item.ata} ${item.description} ${item.note} ${item.aor} ${item.motivation} ${item.context.join(' ')}`.toLowerCase();
    const matchesSearch = searchString.includes(searchTerm.toLowerCase());
    const matchesDomain = selectedDomain === 'ALL' || item.domain === selectedDomain;
    return matchesSearch && matchesDomain;
  });

  const getStkColor = (stk: string) => {
    const key = stk.startsWith('STK_') ? stk : `STK_${stk.trim()}`;
    return STK_COLORS[key] || '#94a3b8';
  };

  return (
    <div className="p-4 h-full flex flex-col">
      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 mb-6 bg-slate-900 p-4 rounded-lg border border-slate-800 sticky top-0 z-10 shadow-lg">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 text-slate-500 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search ATA, AoR, Motivation, or keywords..." 
            className="w-full bg-slate-800 border border-slate-700 text-white pl-10 pr-4 py-2 rounded focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="relative w-full md:w-64">
           <Filter className="absolute left-3 top-2.5 text-slate-500 w-5 h-5" />
           <select 
            className="w-full bg-slate-800 border border-slate-700 text-white pl-10 pr-4 py-2 rounded focus:outline-none focus:border-cyan-500 appearance-none cursor-pointer"
            value={selectedDomain}
            onChange={(e) => setSelectedDomain(e.target.value)}
           >
             {domains.map(d => (
               <option key={d} value={d}>{d}</option>
             ))}
           </select>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-4 overflow-y-auto pb-20">
        {filteredData.map(record => (
          <div 
            key={record.ata} 
            className={`bg-slate-900/50 border ${expandedId === record.ata ? 'border-cyan-500/50 ring-1 ring-cyan-500/20 shadow-2xl' : 'border-slate-800'} rounded-lg p-4 transition-all hover:border-slate-600 cursor-pointer`}
            onClick={() => setExpandedId(expandedId === record.ata ? null : record.ata)}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div 
                  className="w-16 h-12 flex items-center justify-center rounded font-mono text-xl font-bold text-white shadow-inner"
                  style={{ backgroundColor: DOMAIN_COLORS[record.domain] || '#334155' }}
                >
                  {record.ata}
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-bold text-slate-100">{record.description}</h4>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                     <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                       {record.domain}
                     </span>
                     <span 
                        className="text-[10px] font-bold px-2 py-0.5 rounded border flex items-center gap-1"
                        style={{ color: getStkColor(record.aor), borderColor: `${getStkColor(record.aor)}44`, backgroundColor: `${getStkColor(record.aor)}11` }}
                     >
                       <Shield className="w-2.5 h-2.5" />
                       {record.aor} (AoR)
                     </span>
                     {record.knots.length > 0 && (
                        <span className="text-xs font-mono px-2 py-0.5 rounded bg-red-900/30 text-red-400 border border-red-900/50">
                          {record.knots.length} Knots
                        </span>
                     )}
                  </div>
                </div>
              </div>
              <ChevronRight className={`w-6 h-6 text-slate-500 transition-transform ${expandedId === record.ata ? 'rotate-90' : ''}`} />
            </div>

            {/* Expanded Content */}
            {expandedId === record.ata && (
              <div className="mt-6 pt-6 border-t border-slate-800 flex flex-col gap-8 animate-in fade-in slide-in-from-top-2 duration-300 cursor-auto" onClick={(e) => e.stopPropagation()}>
                 
                 {/* Top Row: Meta Info */}
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 space-y-6">
                        <div>
                            <h5 className="text-sm font-semibold text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                              <Info className="w-4 h-4" /> Motivation & Business Logic
                            </h5>
                            <p className="text-slate-300 text-sm leading-relaxed bg-slate-950 p-3 rounded border border-slate-800 border-l-4 border-l-cyan-500">
                              {record.motivation}
                            </p>
                        </div>
                        <div>
                            <h5 className="text-sm font-semibold text-orange-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                              <Activity className="w-4 h-4" /> Technical Scope (ATA Note)
                            </h5>
                            <p className="text-slate-400 text-sm leading-relaxed">{record.note}</p>
                        </div>
                    </div>

                    <div className="space-y-6 bg-slate-950/50 p-4 rounded border border-slate-800">
                        <div>
                            <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                              <Lock className="w-3.5 h-3.5" /> RBAC & Governance
                            </h5>
                            <div className="text-[11px] font-mono text-slate-300 break-words leading-tight">
                              {record.rbac}
                            </div>
                        </div>
                        <div>
                            <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                              <Link className="w-3.5 h-3.5" /> Interfaced ATAs
                            </h5>
                            <div className="flex flex-wrap gap-1.5">
                              {record.interfacedAtas.map(code => (
                                <span key={code} className="text-[10px] font-mono bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded border border-slate-700 hover:border-cyan-500 transition-colors">
                                  {code}
                                </span>
                              ))}
                            </div>
                        </div>
                        <div>
                            <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                              <Users className="w-3.5 h-3.5" /> Key Stakeholders
                            </h5>
                            <div className="flex flex-wrap gap-1.5">
                              {record.stks.map((s, idx) => (
                                  <span 
                                    key={idx} 
                                    className="text-[10px] px-1.5 py-0.5 rounded border font-bold"
                                    style={{ color: getStkColor(s), borderColor: `${getStkColor(s)}44`, backgroundColor: `${getStkColor(s)}11` }}
                                  >
                                    {s}
                                  </span>
                              ))}
                            </div>
                        </div>
                    </div>
                 </div>

                 {/* Knot Directory Paths & Registry */}
                 <div className="space-y-4">
                    <h5 className="text-sm font-semibold text-red-400 uppercase tracking-wider flex items-center gap-2">
                        <Terminal className="w-4 h-4" /> Portal Knowledge Mapping (Knot Directories)
                    </h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {record.knotDirPaths.length > 0 ? record.knotDirPaths.map((path, idx) => (
                            <div key={idx} className="group bg-black/40 border border-slate-800 rounded p-2 flex items-start gap-3 hover:border-red-900/50 transition-colors">
                                <div className="text-[10px] font-bold text-red-500 bg-red-950/30 px-1.5 py-0.5 rounded border border-red-900/50 mt-0.5">
                                  {record.knots[idx]}
                                </div>
                                <div className="text-[10px] font-mono text-slate-400 break-all leading-snug group-hover:text-slate-200">
                                  {path}
                                </div>
                            </div>
                        )) : (
                          <div className="text-xs text-slate-500 italic">No directory paths mapped for this ATA baseline.</div>
                        )}
                    </div>
                    {record.knotSkeleton && (
                      <div className="mt-4 bg-slate-950 p-2 rounded border border-dashed border-slate-800">
                         <div className="text-[9px] text-slate-600 uppercase font-bold mb-1">Canonical Skeleton Pattern</div>
                         <div className="text-[10px] font-mono text-slate-500 truncate">{record.knotSkeleton}</div>
                      </div>
                    )}
                 </div>

                 {/* Dynamic Development Pathway */}
                 <div>
                    <h5 className="text-sm font-semibold text-green-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <GitMerge className="w-4 h-4" /> Standard Development Lifecycle
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
                        {generateSmartPathway(record).map((stage, idx) => (
                            <div key={idx} className="bg-slate-950 border border-slate-800 rounded p-3 relative overflow-hidden group hover:border-green-500/50 transition-colors">
                                <div className="text-[10px] font-mono text-green-600 mb-1 uppercase">Stage {idx + 1}</div>
                                <h6 className="font-bold text-slate-200 text-xs mb-2 leading-tight">{stage.name}</h6>
                                <p className="text-[10px] text-slate-400 leading-snug mb-3 min-h-[40px]">
                                    {stage.activities}
                                </p>
                                <div className="border-t border-slate-900 pt-2 mt-2">
                                     <div className="flex items-center gap-1 text-[9px] text-slate-500 uppercase tracking-wide mb-1">
                                         <FileText className="w-3 h-3" /> Artifacts
                                     </div>
                                     <ul className="text-[10px] text-slate-300 space-y-1">
                                         {stage.deliverables.map((d, i) => (
                                             <li key={i} className="flex items-start gap-1">
                                                 <CheckCircle2 className="w-2.5 h-2.5 text-green-900 mt-0.5" />
                                                 {d}
                                             </li>
                                         ))}
                                     </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                 </div>

              </div>
            )}
          </div>
        ))}

        {filteredData.length === 0 && (
            <div className="text-center py-20 text-slate-500">
                <p>No ATA records found matching your criteria.</p>
            </div>
        )}
      </div>
    </div>
  );
};