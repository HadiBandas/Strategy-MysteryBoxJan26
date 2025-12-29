
import React from 'react';
import { ResponsiveContainer, XAxis, Tooltip, BarChart, Bar, Cell } from 'recharts';
import { BASELINE_JAN_25, TOTAL_JAN_25 } from '../constants';

const ExecutiveSummary: React.FC = () => {
  const getBarColor = (status: string) => {
    switch (status) {
      case 'The VIP': return '#0f172a';
      case 'The Gap': return '#64748b';
      default: return '#cbd5e1';
    }
  };

  const IconStrategy = () => (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  );

  const IconInsight = () => (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );

  return (
    <div className="space-y-16 pb-32 font-bold italic text-left">
      {/* 1. NORTH STAR: EXECUTIVE HEADER */}
      <section className="relative pt-4 md:pt-8">
        <div className="flex flex-col xl:flex-row gap-6 md:gap-12 items-start xl:items-end justify-between border-b-2 md:border-b-4 border-slate-950 pb-6 md:pb-12">
          <div className="flex-1">
            <div className="flex items-center gap-2 md:gap-4 mb-4 md:mb-6">
              <span className="bg-slate-950 text-white px-3 md:px-4 py-1 md:py-1.5 rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-wider md:tracking-widest italic">Rahasia</span>
              <span className="text-slate-400 font-black tracking-wide md:tracking-[0.2em] uppercase text-[8px] md:text-[10px] italic">Laporan Direksi</span>
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-8xl font-serif text-slate-950 leading-none tracking-tighter italic font-black">
              Laporan <br className="hidden md:block" />
              <span className="text-emerald-500 font-normal">Kesehatan Kampanye.</span>
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-4 md:gap-16 pb-2 w-full xl:w-auto">
            <div className="text-left md:text-right">
              <p className="text-[8px] md:text-[10px] text-slate-400 uppercase font-black tracking-wide md:tracking-widest mb-1 italic">Proj. Pendapatan</p>
              <p className="text-2xl md:text-4xl lg:text-5xl font-black text-slate-950 italic tracking-tighter">282<span className="text-sm md:text-lg">jt</span></p>
            </div>
            <div className="text-left md:text-right">
              <p className="text-[8px] md:text-[10px] text-slate-400 uppercase font-black tracking-wide md:tracking-widest mb-1 italic">Target Margin</p>
              <p className="text-2xl md:text-4xl lg:text-5xl font-black text-emerald-500 italic tracking-tighter">22<span className="text-sm md:text-lg">%</span></p>
            </div>
            <div className="text-left md:text-right">
              <p className="text-[8px] md:text-[10px] text-slate-400 uppercase font-black tracking-wide md:tracking-widest mb-1 italic">Rasio Efisiensi</p>
              <p className="text-2xl md:text-4xl lg:text-5xl font-black text-slate-950 italic tracking-tighter">1<span className="text-sm md:text-lg font-bold">:</span>8</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STRATEGIC PILLARS: 3-COLUMN EXEC LAYOUT */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8">
        {/* LEFT: THE HOOK */}
        <div className="bg-white p-6 md:p-10 rounded-2xl md:rounded-[3rem] border-2 md:border-4 border-slate-100 shadow-xl group hover:border-slate-950 transition-colors">
          <div className="w-10 h-10 md:w-14 md:h-14 bg-amber-100 text-amber-600 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-8">
            <IconStrategy />
          </div>
          <h4 className="text-lg md:text-xl font-black uppercase tracking-tighter italic mb-2 md:mb-4">Kepadatan Nilai</h4>
          <p className="text-xs md:text-sm text-slate-500 font-bold leading-relaxed mb-4 md:mb-6">
            "Strategi <strong>10% Probabilitas Emas</strong> bukan sekadar trik, melainkan tuas matematika untuk menaikkan AOV ke 1.5 Juta."
          </p>
          <div className="h-px bg-slate-100 w-full mb-3 md:mb-4"></div>
          <p className="text-[9px] md:text-[10px] font-black uppercase tracking-wide md:tracking-widest text-slate-400">KPI: 17x Klaim Emas</p>
        </div>

        {/* MIDDLE: THE URGENCY */}
        <div className="bg-slate-950 p-6 md:p-10 rounded-2xl md:rounded-[3rem] border-2 md:border-4 border-slate-950 shadow-2xl text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 hidden md:block">
            <IconInsight />
          </div>
          <div className="w-10 h-10 md:w-14 md:h-14 bg-white/10 text-white rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-8">
            <IconInsight />
          </div>
          <h4 className="text-lg md:text-xl font-black uppercase tracking-tighter italic mb-2 md:mb-4 text-emerald-400">Kecepatan Likuidasi</h4>
          <p className="text-xs md:text-sm text-slate-300 font-bold leading-relaxed mb-4 md:mb-6">
            "Reduksi suplai ke <strong>175 unit</strong> menciptakan <em>kelangkaan buatan</em>. Vital untuk menjaga persepsi nilai premium."
          </p>
          <div className="h-px bg-white/10 w-full mb-3 md:mb-4"></div>
          <p className="text-[9px] md:text-[10px] font-black uppercase tracking-wide md:tracking-widest text-slate-500">KPI: 100% Habis (31 Jan)</p>
        </div>

        {/* RIGHT: THE PROTECTION */}
        <div className="bg-white p-10 rounded-[3rem] border-4 border-slate-100 shadow-xl group hover:border-slate-950 transition-colors">
          <div className="w-14 h-14 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center mb-8">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
          </div>
          <h4 className="text-xl font-black uppercase tracking-tighter italic mb-4">Pertahanan Margin</h4>
          <p className="text-sm text-slate-500 font-bold leading-relaxed mb-6">
            "Biaya tebus (Fee) berfungsi sebagai subsidi silang. <strong>Rencana A & B</strong> menjamin kampanye tetap <em>net-positif</em> apapun kondisi pasarnya."
          </p>
          <div className="h-px bg-slate-100 w-full mb-4"></div>
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">KPI: Nol Stok Mati</p>
        </div>
      </section>

      {/* 3. HISTORICAL DATA & CONTEXT */}
      <section className="bg-white rounded-[4rem] p-12 md:p-16 border-4 border-slate-950 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1 w-full min-w-0">
            <div className="flex justify-between items-end mb-10">
              <h3 className="text-3xl font-black italic tracking-tighter uppercase">Kapasitas Penyerapan Pasar</h3>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-slate-950"></span>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Tolok Ukur Jan '25</span>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={BASELINE_JAN_25} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                  <XAxis dataKey="segment" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} dy={10} />
                  <Tooltip
                    cursor={{ fill: '#f1f5f9' }}
                    contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px', color: '#fff', padding: '16px' }}
                    itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                  />
                  <Bar dataKey="transactions" radius={[6, 6, 6, 6]} barSize={40}>
                    {BASELINE_JAN_25.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={getBarColor(entry.status)} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="w-full lg:w-1/3 space-y-8">
            <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
              <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-2 italic">Historical Footfall</p>
              <p className="text-5xl font-black italic tracking-tighter text-slate-950 mb-4">{TOTAL_JAN_25.transactions.toLocaleString()}</p>
              <p className="text-xs text-slate-500 font-bold leading-tight">
                "Volume trafik Januari cukup untuk menyerap 175 box dalam <span className="text-emerald-600">minggu ke-3</span> jika konversi sesuai target."
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-slate-950 text-white flex items-center justify-center font-serif text-xl italic font-black">!</div>
              <p className="text-sm font-black text-slate-950 italic leading-tight uppercase">
                Target 175 box hanya <br /> butuh 1% Penetrasi.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ExecutiveSummary;
