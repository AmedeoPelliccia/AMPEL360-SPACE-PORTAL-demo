import React, { useState, useEffect } from 'react';
import { parseATAData } from './utils';
import { KNOT_REGISTER } from './data';
import { ATARecord, ViewMode } from './types';
import { Dashboard } from './components/Dashboard';
import { ATAList } from './components/ATAList';
import { KnotMatrix } from './components/KnotMatrix';
import { Glossary } from './components/Glossary';
import { FeatureCatalog } from './components/FeatureCatalog';
import { LayoutDashboard, List as ListIcon, AlertOctagon, Rocket, BookOpen, Boxes } from 'lucide-react';

const App: React.FC = () => {
  const [data, setData] = useState<ATARecord[]>([]);
  const [view, setView] = useState<ViewMode>(ViewMode.DASHBOARD);

  useEffect(() => {
    const parsed = parseATAData();
    setData(parsed);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30">
      {/* Header */}
      <header className="h-16 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 flex items-center px-6 justify-between">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-cyan-500/10 rounded-full flex items-center justify-center border border-cyan-500/50">
                <Rocket className="text-cyan-400 w-6 h-6" />
            </div>
            <div>
                <h1 className="text-xl font-bold tracking-tight text-white">SPACE-T <span className="text-slate-500 font-normal">EXPLORER</span></h1>
                <p className="text-[10px] text-cyan-500 uppercase tracking-widest font-bold">ATA 00-116 Mapping</p>
            </div>
        </div>
        
        {/* Nav Tabs */}
        <nav className="hidden md:flex bg-slate-900 rounded-lg p-1 border border-slate-800 overflow-x-auto max-w-[60%] scrollbar-hide">
            <button 
                onClick={() => setView(ViewMode.DASHBOARD)}
                className={`flex shrink-0 items-center gap-2 px-4 py-2 rounded-md text-sm transition-all ${view === ViewMode.DASHBOARD ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
                <LayoutDashboard className="w-4 h-4" /> Dashboard
            </button>
            <button 
                onClick={() => setView(ViewMode.LIST)}
                className={`flex shrink-0 items-center gap-2 px-4 py-2 rounded-md text-sm transition-all ${view === ViewMode.LIST ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
                <ListIcon className="w-4 h-4" /> Taxonomy
            </button>
            <button 
                onClick={() => setView(ViewMode.KNOTS)}
                className={`flex shrink-0 items-center gap-2 px-4 py-2 rounded-md text-sm transition-all ${view === ViewMode.KNOTS ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
                <AlertOctagon className="w-4 h-4" /> Uncertainty
            </button>
            <button 
                onClick={() => setView(ViewMode.FEATURES)}
                className={`flex shrink-0 items-center gap-2 px-4 py-2 rounded-md text-sm transition-all ${view === ViewMode.FEATURES ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
                <Boxes className="w-4 h-4" /> Features
            </button>
            <button 
                onClick={() => setView(ViewMode.GLOSSARY)}
                className={`flex shrink-0 items-center gap-2 px-4 py-2 rounded-md text-sm transition-all ${view === ViewMode.GLOSSARY ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
                <BookOpen className="w-4 h-4" /> Glossary
            </button>
        </nav>
      </header>

      {/* Mobile Nav (Bottom) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-slate-900 border-t border-slate-800 flex items-center justify-around z-50">
            <button 
                onClick={() => setView(ViewMode.DASHBOARD)}
                className={`flex flex-col items-center gap-1 ${view === ViewMode.DASHBOARD ? 'text-cyan-400' : 'text-slate-500'}`}
            >
                <LayoutDashboard className="w-5 h-5" />
                <span className="text-[10px]">Stats</span>
            </button>
            <button 
                onClick={() => setView(ViewMode.LIST)}
                className={`flex flex-col items-center gap-1 ${view === ViewMode.LIST ? 'text-cyan-400' : 'text-slate-500'}`}
            >
                <ListIcon className="w-5 h-5" />
                <span className="text-[10px]">List</span>
            </button>
            <button 
                onClick={() => setView(ViewMode.KNOTS)}
                className={`flex flex-col items-center gap-1 ${view === ViewMode.KNOTS ? 'text-cyan-400' : 'text-slate-500'}`}
            >
                <AlertOctagon className="w-5 h-5" />
                <span className="text-[10px]">Knots</span>
            </button>
            <button 
                onClick={() => setView(ViewMode.FEATURES)}
                className={`flex flex-col items-center gap-1 ${view === ViewMode.FEATURES ? 'text-cyan-400' : 'text-slate-500'}`}
            >
                <Boxes className="w-5 h-5" />
                <span className="text-[10px]">Features</span>
            </button>
            <button 
                onClick={() => setView(ViewMode.GLOSSARY)}
                className={`flex flex-col items-center gap-1 ${view === ViewMode.GLOSSARY ? 'text-cyan-400' : 'text-slate-500'}`}
            >
                <BookOpen className="w-5 h-5" />
                <span className="text-[10px]">Glossary</span>
            </button>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto max-w-7xl pt-6 pb-24 md:pb-6 h-[calc(100vh-4rem-2rem)]">
        {view === ViewMode.DASHBOARD && <Dashboard data={data} />}
        {view === ViewMode.LIST && <ATAList data={data} />}
        {view === ViewMode.KNOTS && <KnotMatrix data={data} definitions={KNOT_REGISTER} />}
        {view === ViewMode.FEATURES && <FeatureCatalog />}
        {view === ViewMode.GLOSSARY && <Glossary />}
      </main>
    </div>
  );
};

export default App;