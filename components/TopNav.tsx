
import React, { useState } from 'react';
import { ViewType } from '../types';

interface TopNavProps {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
}

const TopNav: React.FC<TopNavProps> = ({ activeView, setActiveView }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    { id: ViewType.OVERVIEW, label: 'Overview', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
    { id: ViewType.EXECUTIVE, label: 'Executive', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
    { id: ViewType.KPI, label: 'Live KPI', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
    { id: ViewType.RISK, label: 'Risk Audit', icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z' },
    { id: ViewType.BLUEPRINT, label: 'Blueprint', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.168.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.168.477-4.5 1.253' },
    { id: ViewType.MARKETING, label: 'Marketing', icon: 'M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z' },
    { id: ViewType.WAREHOUSE, label: 'Warehouse', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
    { id: ViewType.FINANCE, label: 'Financials', icon: 'M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3z' },
    { id: ViewType.CONTENT_STRATEGY, label: 'Content Strategy', icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#020617] text-white border-b-4 border-slate-900 shadow-2xl">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-3 font-bold italic">
        <div className="flex items-center justify-between">

          <div className="lg:hidden flex flex-col">
            <span className="text-white font-serif text-sm font-black italic uppercase tracking-tighter">Heritage</span>
            <span className="text-[9px] text-slate-500 uppercase font-black">Mystery Box</span>
          </div>

          <div className="hidden lg:flex items-center gap-1 bg-slate-900/50 p-1 rounded-2xl border border-white/5 overflow-x-auto no-scrollbar">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[9px] font-black transition-all duration-300 ease-in-out uppercase tracking-widest whitespace-nowrap ${activeView === item.id
                  ? 'bg-white text-slate-950 shadow-lg scale-105'
                  : 'text-slate-500 hover:text-white hover:bg-white/5'
                  }`}
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={item.icon} />
                </svg>
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4 pl-8 border-l border-white/10">
            <div className="text-right">
              <p className="text-[11px] font-black text-white italic leading-none">Mahasin Hadiyatulloh</p>
              <p className="text-[8px] font-black text-emerald-500 uppercase tracking-tighter mt-1">Marketing Manager</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center text-[10px] font-black text-slate-400">
              MH
            </div>
          </div>

          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="p-2 hover:bg-white/10 rounded-xl text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>

        {isMobileOpen && (
          <div className="lg:hidden mt-4 bg-slate-900 rounded-3xl border border-white/10 p-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id);
                  setIsMobileOpen(false);
                }}
                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-black transition-all ${activeView === item.id
                  ? 'bg-white text-slate-950 shadow-lg'
                  : 'text-slate-400 hover:text-white'
                  }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                </svg>
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default TopNav;
