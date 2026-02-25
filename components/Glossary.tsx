import React from 'react';
import { GLOSSARY_DATA } from '../data';
import { Book, Shield, Globe, Cpu } from 'lucide-react';

export const Glossary: React.FC = () => {
  return (
    <div className="p-6 space-y-12 overflow-y-auto h-full max-w-5xl mx-auto pb-24">
      {/* Stakeholders Section */}
      <section>
        <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-2">
          <Shield className="text-indigo-400 w-6 h-6" />
          <h2 className="text-2xl font-bold text-white">AoR & Stakeholders (STK Codes)</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {GLOSSARY_DATA.aor_stks.map(stk => (
            <div key={stk.id} className="bg-slate-900/50 border border-slate-800 p-4 rounded-lg hover:border-indigo-500/30 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-indigo-400 font-bold bg-indigo-950/30 px-2 py-1 rounded border border-indigo-900/50">{stk.id}</span>
              </div>
              <h4 className="text-slate-100 font-bold text-sm mb-1">{stk.name}</h4>
              <p className="text-slate-400 text-xs leading-relaxed">{stk.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Domains Section */}
      <section>
        <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-2">
          <Globe className="text-cyan-400 w-6 h-6" />
          <h2 className="text-2xl font-bold text-white">Repository Domains</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {GLOSSARY_DATA.domains.map(domain => (
            <div key={domain.id} className="bg-slate-900/50 border border-slate-800 p-4 rounded-lg hover:border-cyan-500/30 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-cyan-400 font-bold bg-cyan-950/30 px-2 py-1 rounded border border-cyan-900/50">{domain.id}</span>
              </div>
              <h4 className="text-slate-100 font-bold text-sm mb-1">{domain.name}</h4>
              <p className="text-slate-400 text-xs leading-relaxed">{domain.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Engineering Section */}
      <section>
        <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-2">
          <Cpu className="text-emerald-400 w-6 h-6" />
          <h2 className="text-2xl font-bold text-white">Engineering & Evidence Terms</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {GLOSSARY_DATA.engineering.map(term => (
            <div key={term.id} className="bg-slate-900/50 border border-slate-800 p-4 rounded-lg hover:border-emerald-500/30 transition-colors">
              <span className="font-mono text-emerald-400 font-bold block mb-2">{term.id}</span>
              <h4 className="text-slate-100 font-bold text-xs mb-1">{term.name}</h4>
              <p className="text-slate-400 text-[10px] leading-relaxed">{term.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Program Section */}
      <section>
        <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-2">
          <Book className="text-pink-400 w-6 h-6" />
          <h2 className="text-2xl font-bold text-white">Program & Process Tokens</h2>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-lg">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
              <div>
                <h5 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Context Tokens</h5>
                <ul className="space-y-3">
                  <li className="flex gap-4">
                    <span className="font-mono text-pink-400 font-bold min-w-[80px]">AIRT</span>
                    <span className="text-slate-300 text-xs">Advanced (Manned) Air Transport</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="font-mono text-pink-400 font-bold min-w-[80px]">SPACET</span>
                    <span className="text-slate-300 text-xs">Advanced Space Transport</span>
                  </li>
                </ul>
              </div>
              <div>
                <h5 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Measurement Tokens</h5>
                <ul className="space-y-3">
                  <li className="flex gap-4">
                    <span className="font-mono text-pink-400 font-bold min-w-[80px]">NKU</span>
                    <span className="text-slate-300 text-xs">New Knowledge Unit (Artifact granular credit)</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="font-mono text-pink-400 font-bold min-w-[80px]">KNOT</span>
                    <span className="text-slate-300 text-xs">Governed process node (K01-K14)</span>
                  </li>
                </ul>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};