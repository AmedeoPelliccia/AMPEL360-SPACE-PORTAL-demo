import React, { useState } from 'react';
import { ATARecord, KnotRegisterItem } from '../types';
import { AlertTriangle, Info, List, Shield, Scale, FileCheck, CheckSquare, Target } from 'lucide-react';

interface KnotMatrixProps {
  data: ATARecord[];
  definitions: KnotRegisterItem[];
}

export const KnotMatrix: React.FC<KnotMatrixProps> = ({ data, definitions }) => {
    const [selectedKnot, setSelectedKnot] = useState<string | null>(null);

    const getImpactedATAs = (knotId: string) => {
        return data.filter(r => r.knots.includes(knotId));
    };

    const activeKnot = definitions.find(d => d.id === selectedKnot);

    return (
        <div className="p-4 h-full flex flex-col md:flex-row gap-6">
            {/* Left Column: Knot List */}
            <div className="w-full md:w-1/3 overflow-y-auto pr-2 space-y-3">
                <h3 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">
                    <AlertTriangle className="text-yellow-500" /> Knot Register
                </h3>
                {definitions.map(def => {
                    const count = getImpactedATAs(def.id).length;
                    return (
                        <div 
                            key={def.id}
                            onClick={() => setSelectedKnot(def.id)}
                            className={`p-4 rounded-lg border cursor-pointer transition-all ${selectedKnot === def.id ? 'bg-slate-800 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.15)]' : 'bg-slate-900/50 border-slate-800 hover:border-slate-600'}`}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <span className="font-mono text-lg font-bold text-cyan-400">{def.id}</span>
                                <span className={`text-xs px-2 py-0.5 rounded-full border ${def.status === 'Open' ? 'bg-red-900/30 text-red-400 border-red-900' : 'bg-green-900/30 text-green-400 border-green-900'}`}>{def.status}</span>
                            </div>
                            <h4 className="text-slate-200 font-medium leading-tight mb-2">{def.label}</h4>
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                                <List className="w-3 h-3" />
                                <span>Impacts {count} ATAs</span>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Right Column: Impact Details */}
            <div className="w-full md:w-2/3 bg-slate-900/50 border border-slate-800 rounded-lg p-6 overflow-y-auto">
                {activeKnot ? (
                    <div className="animate-in fade-in duration-300">
                        {/* Header */}
                        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-800">
                             <div className="w-16 h-16 rounded bg-gradient-to-br from-red-900/40 to-slate-900 border border-red-500/30 flex items-center justify-center shadow-lg shadow-red-900/20">
                                 <span className="text-2xl font-bold text-red-400 font-mono">{activeKnot.id}</span>
                             </div>
                             <div>
                                 <h2 className="text-2xl font-bold text-white mb-1">
                                     {activeKnot.label}
                                 </h2>
                                 <span className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded border border-slate-700">Category: {activeKnot.category}</span>
                             </div>
                        </div>

                        {/* Detail Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                            <div className="bg-slate-950 p-4 rounded border border-slate-800">
                                <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                                    <Shield className="w-4 h-4 text-indigo-400" /> Owner
                                </h5>
                                <p className="text-slate-200">{activeKnot.owner}</p>
                            </div>
                            <div className="bg-slate-950 p-4 rounded border border-slate-800">
                                <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                                    <Target className="w-4 h-4 text-emerald-400" /> Target Gate
                                </h5>
                                <p className="text-slate-200 font-mono font-bold text-lg">{activeKnot.targetGate}</p>
                            </div>
                            <div className="bg-slate-950 p-4 rounded border border-slate-800 col-span-1 md:col-span-2">
                                <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                                    <Scale className="w-4 h-4 text-orange-400" /> Decision Criteria
                                </h5>
                                <p className="text-slate-200 italic">"{activeKnot.decisionCriteria}"</p>
                            </div>
                            <div className="bg-slate-950 p-4 rounded border border-slate-800 col-span-1 md:col-span-2">
                                <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                                    <FileCheck className="w-4 h-4 text-blue-400" /> Evidence Needed
                                </h5>
                                <p className="text-slate-200">{activeKnot.evidenceNeeded}</p>
                            </div>

                            {/* Standard Resolution Tasks */}
                            {activeKnot.tasks && activeKnot.tasks.length > 0 && (
                                <div className="bg-slate-950 p-4 rounded border border-slate-800 col-span-1 md:col-span-2">
                                    <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                                        <CheckSquare className="w-4 h-4 text-cyan-400" /> Resolution Tasks
                                    </h5>
                                    <ul className="space-y-2">
                                        {activeKnot.tasks.map(t => (
                                            <li key={t.id} className="text-slate-300 text-sm flex items-center gap-2">
                                                <span className="font-mono text-xs text-slate-500 bg-slate-900 px-1 rounded border border-slate-800">{t.id}</span>
                                                {t.title}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>

                        <h3 className="text-lg font-semibold text-slate-300 mb-4 border-b border-slate-800 pb-2">Impacted Systems (ATAs)</h3>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            {getImpactedATAs(activeKnot.id).map(ata => (
                                <div key={ata.ata} className="bg-slate-950 p-4 rounded border border-slate-800 flex flex-col hover:border-slate-600 transition-colors">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="font-mono text-cyan-500 font-bold text-lg">{ata.ata}</span>
                                        <span className="text-[10px] uppercase tracking-wider text-slate-500">{ata.domain.split('-')[1] || ata.domain}</span>
                                    </div>
                                    <p className="text-slate-200 font-medium mb-2">{ata.description}</p>
                                    <p className="text-xs text-slate-500 line-clamp-2">{ata.scope}</p>
                                </div>
                            ))}
                        </div>
                        {getImpactedATAs(activeKnot.id).length === 0 && (
                            <p className="text-slate-500 italic">No direct impacts mapped to this Knot code yet.</p>
                        )}
                    </div>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-4">
                        <Info className="w-12 h-12 opacity-50" />
                        <p>Select a Knot from the register to view its resolution plan.</p>
                    </div>
                )}
            </div>
        </div>
    );
};