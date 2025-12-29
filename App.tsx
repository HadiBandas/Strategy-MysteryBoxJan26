
import React, { useState } from 'react';
import { ViewType } from './types';
import TopNav from './components/TopNav';
import Overview from './components/Overview';
import MarketingView from './components/MarketingView';
import WarehouseView from './components/WarehouseView';
import FinancialSummary from './components/FinancialSummary';
import ExecutiveSummary from './components/ExecutiveSummary';
import BlueprintView from './components/BlueprintView';
import KPIView from './components/KPIView';
import RiskAnalysis from './components/RiskAnalysis';
import ContentStrategyView from './components/ContentStrategyView';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>(ViewType.KPI);

  const renderContent = () => {
    switch (activeView) {
      case ViewType.EXECUTIVE:
        return <ExecutiveSummary />;
      case ViewType.OVERVIEW:
        return <Overview />;
      case ViewType.MARKETING:
        return <MarketingView />;
      case ViewType.WAREHOUSE:
        return <WarehouseView />;
      case ViewType.FINANCE:
        return <FinancialSummary />;
      case ViewType.BLUEPRINT:
        return <BlueprintView />;
      case ViewType.KPI:
        return <KPIView />;
      case ViewType.RISK:
        return <RiskAnalysis />;
      case ViewType.CONTENT_STRATEGY:
        return <ContentStrategyView />;
      default:
        return <ExecutiveSummary />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <TopNav activeView={activeView} setActiveView={setActiveView} />

      <main className="flex-1 overflow-y-auto w-full">
        {/* RESPONSIVE CONTAINER */}
        <div className="px-4 py-6 md:p-12 max-w-7xl mx-auto space-y-8 md:space-y-12">

          {/* RESPONSIVE HERO HEADER */}
          <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 border-b-4 pb-8 md:pb-12 border-slate-950">
            <div className="space-y-2 md:space-y-4 w-full">
              <div className="flex items-center gap-2 md:gap-4">
                <span className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.4em] md:tracking-[0.6em] text-slate-500 italic">Portal Strategis 2026</span>
              </div>
              <div className="relative">
                <h1 className="text-4xl md:text-6xl font-serif text-slate-950 italic tracking-tighter font-black leading-tight">
                  Blind Date <span className="block md:inline text-slate-400">— Mystery Box</span>
                </h1>
                <p className="text-slate-950 mt-2 md:mt-2 uppercase tracking-[0.15em] md:tracking-[0.2em] text-[9px] md:text-[11px] font-black leading-relaxed">
                  Heritage Factory Outlet • Aktivasi Strategis Jan 2026
                </p>
              </div>
            </div>

            <div className="hidden md:flex flex-col items-end gap-2 shrink-0">
              <span className="px-6 py-2 bg-emerald-950 text-emerald-400 rounded-full text-[11px] font-black uppercase italic shadow-lg border border-emerald-400/30">Pertumbuhan Terukur Risiko</span>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">Dasbor Audit Internal v1.2</p>
            </div>
          </header>

          <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
            {renderContent()}
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200 py-8 md:py-12 text-center bg-white">
        <p className="text-[8px] md:text-[10px] font-black text-slate-300 uppercase tracking-[0.5em] md:tracking-[1em] italic">Heritage Factory Outlet • Internal Use Only</p>
      </footer>
    </div>
  );
};

export default App;
