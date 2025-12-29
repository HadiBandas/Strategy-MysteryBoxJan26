
import React, { useMemo, useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  Cell, CartesianGrid, Legend, ComposedChart, Line
} from 'recharts';

const KPIView: React.FC = () => {
  const [simulatedPerformance, setSimulatedPerformance] = useState(70);

  const formatIDR = (val: number | string) => {
    if (typeof val === 'string') return val;
    return `Rp ${val.toLocaleString('id-ID')}`;
  };

  // --- ANATOMY OF COSTS (DETAILED) ---
  const FIXED_COSTS = 5500000; // Deco (2M) + Ads (1.5M) + Contingency (2M)

  // Variable Costs per unit (The cost that follows the box)
  const GOLD_TOTAL_COST = 6317500;
  const AVG_GOLD_COST = GOLD_TOTAL_COST / 175; // ~36,100 per box
  const APPAREL_HB = 95000;
  const PACKAGING_HB = 20000;
  const VARIABLE_COST_PER_BOX = AVG_GOLD_COST + APPAREL_HB + PACKAGING_HB; // ~151,100 per box

  const getStatusLabel = (rate: number) => {
    if (rate >= 100) return { text: 'OPTIMAL', color: 'bg-emerald-600', textCol: 'text-emerald-600', desc: 'Target 100% Tercapai', isCritical: false };
    if (rate >= 85) return { text: 'ON TRACK', color: 'bg-emerald-500', textCol: 'text-emerald-500', desc: 'Performa Sangat Kuat', isCritical: false };
    if (rate >= 70) return { text: 'STEADY', color: 'bg-amber-500', textCol: 'text-amber-500', desc: 'Sesuai Prediksi Rata-rata', isCritical: false };
    if (rate >= 55) return { text: 'AVERAGE', color: 'bg-amber-600', textCol: 'text-amber-600', desc: 'Titik Kritis Evaluasi', isCritical: true };
    if (rate >= 40) return { text: 'UNDERPERFORM', color: 'bg-rose-500', textCol: 'text-rose-500', desc: 'Wajib Aktivasi Plan B', isCritical: true };
    return { text: 'CRITICAL', color: 'bg-rose-700', textCol: 'text-rose-700', desc: 'Di Bawah Titik Aman Modal', isCritical: true };
  };

  const calculateFullFinancials = (threshold: number, fee: number, boxes: number) => {
    const retailMargin = 0.22; // 22% Avg Margin Toko

    // Revenue Components
    const grossOmzet = (threshold * boxes) + (fee * boxes); // TOTAL UANG MASUK (OMZET)
    const storeContribution = (threshold * boxes) * retailMargin;
    const feeContribution = fee * boxes;
    const totalContribution = storeContribution + feeContribution;

    // Cost Components
    const totalVariableBurn = VARIABLE_COST_PER_BOX * boxes;
    const totalBurn = FIXED_COSTS + totalVariableBurn;

    const netProfit = totalContribution - totalBurn;

    return {
      grossOmzet,
      totalBurn,
      totalVariableBurn,
      storeContribution,
      feeContribution,
      totalContribution,
      netProfit,
      roi: netProfit / totalBurn
    };
  };

  const MATRIX_DATA = useMemo(() => {
    const scenarios = [
      { label: 'High Velocity', rate: 100, boxes: 175 },
      { label: 'Target Range', rate: 85, boxes: 149 },
      { label: 'Steady Flow', rate: 70, boxes: 122 },
      { label: 'Slow Growth', rate: 55, boxes: 96 },
      { label: 'Low Interest', rate: 40, boxes: 70 },
      { label: 'Fail Zone', rate: 25, boxes: 44 }
    ];

    return scenarios.map(s => ({
      ...s,
      status: getStatusLabel(s.rate),
      planA: calculateFullFinancials(1500000, 100000, s.boxes),
      planB: calculateFullFinancials(1000000, 150000, s.boxes)
    }));
  }, []);

  const currentStatus = getStatusLabel(simulatedPerformance);
  const shouldPivot = simulatedPerformance < 70;

  const chartData = useMemo(() => {
    return MATRIX_DATA.map(d => ({
      name: d.status.text,
      'Net Profit A': d.planA.netProfit,
      'Net Profit B': d.planB.netProfit,
    }));
  }, [MATRIX_DATA]);

  return (
    <div className="space-y-12 pb-32 font-bold italic animate-in fade-in duration-1000 text-left">

      {/* 1. WEEKLY PACE & SAFETY METER */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
        <div className="bg-white p-6 md:p-10 rounded-2xl md:rounded-[3.5rem] border-2 md:border-4 border-slate-950 shadow-xl flex flex-col justify-between group hover:bg-emerald-50 hover:shadow-emerald-500/20 hover:shadow-2xl transition-all duration-300">
          <div>
            <p className="text-[9px] md:text-[10px] font-black uppercase text-slate-400 tracking-wide md:tracking-[0.3em] mb-2 md:mb-4">Kecepatan Aman (70%)</p>
            <p className="text-4xl md:text-6xl font-black italic tracking-tighter text-slate-950">31 <span className="text-base md:text-xl">Box</span></p>
            <p className="text-[9px] md:text-[10px] font-black uppercase text-emerald-600 mt-2">Target per Minggu (Aman)</p>
          </div>
          <div className="mt-6 pt-6 border-t border-slate-100">
            <p className="text-xs text-slate-500 leading-tight">Jika laku &gt;31 box/minggu, <strong>Plan A</strong> aman dipertahankan.</p>
          </div>
        </div>

        <div className="bg-slate-950 p-10 rounded-[3.5rem] border-4 border-slate-950 shadow-xl flex flex-col justify-between text-white hover:shadow-amber-500/20 hover:shadow-2xl transition-all duration-300">
          <div>
            <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] mb-4">Peringatan Pivot (55%)</p>
            <p className="text-6xl font-black italic tracking-tighter text-amber-500">24 <span className="text-xl">Box</span></p>
            <p className="text-[10px] font-black uppercase text-amber-500/60 mt-2">Kritis per Minggu</p>
          </div>
          <div className="mt-6 pt-6 border-t border-white/10">
            <p className="text-xs text-slate-400 leading-tight">Jika laku &lt;24 box/minggu, <strong>Plan B</strong> wajib diaktivasi.</p>
          </div>
        </div>

        <div className="bg-rose-600 p-10 rounded-[3.5rem] border-4 border-slate-950 shadow-xl flex flex-col justify-between text-white hover:shadow-rose-500/40 hover:shadow-2xl transition-all duration-300">
          <div>
            <p className="text-[10px] font-black uppercase text-rose-200 tracking-[0.3em] mb-4">Likuidasi Inventori</p>
            <p className="text-6xl font-black italic tracking-tighter">175 <span className="text-xl">Total</span></p>
            <p className="text-[10px] font-black uppercase text-rose-200 mt-2">Persyaratan Likuidasi</p>
          </div>
          <div className="mt-6 pt-6 border-t border-white/10">
            <p className="text-xs text-rose-100 leading-tight">Mission: Zero Warehouse Stock by Jan 31.</p>
          </div>
        </div>
      </div>

      {/* 2. CRITICAL PERFORMANCE ALERT SYSTEM */}
      {shouldPivot && (
        <div className="bg-rose-600 text-white p-6 md:p-10 rounded-[3rem] border-4 border-slate-950 shadow-[0_20px_50px_rgba(225,29,72,0.4)] animate-bounce-short">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-slate-950 text-rose-500 rounded-full flex items-center justify-center animate-pulse">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
              </div>
              <div className="text-left">
                <h2 className="text-4xl font-black italic tracking-tighter uppercase leading-none mb-2">Peringatan Sistem: Performa Kritis</h2>
                <p className="text-rose-100 text-lg">Kecepatan penjualan saat ini di <span className="underline decoration-2 font-black">{simulatedPerformance}%</span>. Ambang batas aman minimum (31 box/minggu) terlanggar.</p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button onClick={() => setSimulatedPerformance(85)} className="bg-slate-950 px-10 py-4 rounded-2xl text-white text-[12px] font-black uppercase tracking-widest hover:bg-emerald-600 transition-all shadow-xl">Simulasi Pemulihan</button>
              <p className="text-[10px] text-rose-200 text-center uppercase tracking-widest opacity-60">Override Manual Aktif</p>
            </div>
          </div>
        </div>
      )}

      {/* 3. STRATEGY COMMAND CENTER */}
      <section className="bg-slate-950 p-12 md:p-16 rounded-[4rem] text-white shadow-2xl relative overflow-hidden border-b-[12px] border-emerald-500 italic">
        <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 L100 0 L100 100 Z" fill="white" />
          </svg>
        </div>
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start gap-12">
          <div className="max-w-2xl text-left">
            <span className="bg-emerald-500 text-slate-950 px-6 py-2 rounded-full text-[11px] font-black uppercase tracking-widest italic mb-6 inline-block">Ruang Komando v2.0</span>
            <h3 className="text-6xl font-serif italic font-black tracking-tighter leading-none mb-6 italic text-left">Mesin Keputusan <br /> <span className="text-emerald-400">KPI Langsung.</span></h3>
            <p className="text-lg text-slate-400 font-bold italic leading-relaxed text-left">
              Analisis menunjukkan {shouldPivot ? <span className="text-rose-400">MARGIN INSUFISIEN</span> : <span className="text-emerald-400">KECEPATAN SEHAT</span>}.
              Pivot strategi {shouldPivot ? 'DIPERLUKAN' : 'TIDAK DIREKOMENDASIKAN'} untuk melindungi ROI kampanye dan target likuidasi.
            </p>

            {/* PIVOT DIRECTIVES - ONLY VISIBLE ON CRITICAL */}
            {shouldPivot && (
              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-left duration-700">
                <div className="p-6 bg-rose-500/10 border-2 border-rose-500/30 rounded-[2.5rem] space-y-4">
                  <p className="text-[10px] font-black text-rose-400 uppercase tracking-widest">Direktif Pemasaran</p>
                  <p className="text-sm font-black italic text-white leading-tight">"Saturasi Segmen 1.0M. Ubah semua banner digital ke harga 'Likuidasi Volume'. Soroti Biaya Penebusan 150rb."</p>
                </div>
                <div className="p-6 bg-amber-500/10 border-2 border-amber-500/30 rounded-[2.5rem] space-y-4">
                  <p className="text-[10px] font-black text-amber-400 uppercase tracking-widest">Direktif Gudang</p>
                  <p className="text-sm font-black italic text-white leading-tight">"Label ulang semua kotak display ke ambang batas 1.0M segera. Siapkan pengiriman volume tinggi untuk item Standard Mix."</p>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-6 w-full lg:w-96">
            <div className={`p-10 rounded-[3.5rem] border-4 transition-all duration-700 ${shouldPivot ? 'bg-amber-500 border-slate-950 text-slate-950 scale-105 shadow-[0_20px_60px_-15px_rgba(245,158,11,0.5)]' : 'bg-white/5 border-emerald-500/30 text-white'}`}>
              <p className="text-[10px] uppercase font-black tracking-widest leading-none mb-4 italic opacity-60">Jalur Strategis Saat Ini</p>
              <div className="flex items-center gap-6">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center font-black text-4xl italic shadow-inner ${shouldPivot ? 'bg-slate-950 text-amber-500 animate-pulse' : 'bg-emerald-500 text-slate-950'}`}>
                  {shouldPivot ? 'B' : 'A'}
                </div>
                <div className="text-left">
                  <p className="text-2xl font-black italic tracking-tighter leading-none">{shouldPivot ? 'OVERRIDE SISTEM' : 'JALUR OPTIMAL'}</p>
                  <p className="text-[11px] font-black uppercase mt-2 opacity-60">{shouldPivot ? 'Pivot ke Rencana B' : 'Mempertahankan Rencana A'}</p>
                </div>
              </div>
              {shouldPivot && (
                <button onClick={() => alert('Protokol Pivot Strategi Diaktifkan. Data disinkronisasi ke POS & saluran Pemasaran.')} className="w-full mt-6 py-4 bg-slate-950 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all border border-white/10">Eksekusi Pivot Sekarang</button>
              )}
            </div>

            <div className="bg-white/5 p-6 rounded-[2.5rem] border border-white/10 text-center">
              <p className="text-[9px] uppercase font-black text-slate-500 tracking-[0.2em] mb-4">Simulasi Tingkat Performa</p>
              <div className="flex gap-2">
                {[100, 70, 55, 40].map(val => (
                  <button
                    key={val}
                    onClick={() => setSimulatedPerformance(val)}
                    className={`flex-1 py-3 rounded-xl text-[10px] font-black transition-all ${simulatedPerformance === val ? 'bg-white text-slate-950 shadow-lg' : 'bg-white/10 text-slate-400 hover:text-white'}`}
                  >
                    {val}%
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SCENARIO BATTLE CARDS (NEW LAYOUT) */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 bg-slate-950 p-10 rounded-[3rem] border-4 border-slate-950 shadow-2xl text-white">
          <div>
            <h4 className="text-3xl md:text-4xl font-black italic tracking-tighter uppercase leading-none">Matriks Pertempuran</h4>
            <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mt-2">Perencanaan Skenario: Omzet Kotor vs Laba Bersih</p>
          </div>
          <div className="flex gap-2 bg-white/10 p-2 rounded-full">
            <div className="px-4 py-2 bg-emerald-500 text-slate-950 rounded-full text-[10px] font-black uppercase">Plan A (1.5M/100k)</div>
            <div className="px-4 py-2 bg-amber-500 text-slate-950 rounded-full text-[10px] font-black uppercase">Plan B (1.0M/150k)</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {MATRIX_DATA.map((row, i) => (
            <div key={i} className={`p-8 rounded-[3rem] border-4 shadow-xl flex flex-col gap-6 relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300 ${row.status.isCritical ? 'bg-amber-50 border-amber-300' : 'bg-white border-slate-100'}`}>

              {/* HEADER */}
              <div className="flex justify-between items-start border-b-2 border-slate-100 pb-6">
                <div>
                  <div className={`inline-block px-3 py-1 rounded-lg text-[9px] font-black uppercase text-white mb-2 ${row.status.color}`}>{row.status.text}</div>
                  <p className="text-3xl font-black italic text-slate-950 tracking-tighter">{row.boxes} Box</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{row.rate}% Habis Terjual</p>
                </div>
                <div className="text-right">
                  <p className="text-[9px] font-black text-rose-400 uppercase tracking-widest mb-1">Total Bakar Uang</p>
                  <p className="text-lg font-black text-rose-600 italic">{formatIDR(row.planA.totalBurn)}</p>
                </div>
              </div>

              {/* PLAN A */}
              <div className="bg-emerald-50/50 p-6 rounded-[2rem] border border-emerald-100">
                <div className="flex justify-between items-center mb-3">
                  <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Potensi Rencana A</p>
                  <span className="text-[9px] font-bold bg-white px-2 py-1 rounded text-emerald-800">ROI {row.planA.roi.toFixed(2)}x</span>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[9px] text-slate-400 font-bold uppercase">Omzet Kotor</p>
                    <p className="text-lg font-black text-slate-700 italic">{formatIDR(row.planA.grossOmzet)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] text-slate-400 font-bold uppercase">Laba Bersih</p>
                    <p className={`text-2xl font-black italic tracking-tighter ${row.planA.netProfit < 0 ? 'text-rose-500' : 'text-emerald-600'}`}>
                      {formatIDR(row.planA.netProfit)}
                    </p>
                  </div>
                </div>
              </div>

              {/* PLAN B */}
              <div className={`p-6 rounded-[2rem] border ${row.status.isCritical ? 'bg-amber-100 border-amber-200' : 'bg-slate-50 border-slate-100 opacity-60 grayscale group-hover:grayscale-0 transition-all'}`}>
                <div className="flex justify-between items-center mb-3">
                  <p className="text-[10px] font-black text-amber-700 uppercase tracking-widest">Potensi Rencana B</p>
                  <span className="text-[9px] font-bold bg-white px-2 py-1 rounded text-amber-800">ROI {row.planB.roi.toFixed(2)}x</span>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[9px] text-slate-400 font-bold uppercase">Omzet Kotor</p>
                    <p className="text-lg font-black text-slate-700 italic">{formatIDR(row.planB.grossOmzet)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] text-slate-400 font-bold uppercase">Laba Bersih</p>
                    <p className={`text-2xl font-black italic tracking-tighter ${row.planB.netProfit < 0 ? 'text-rose-500' : 'text-amber-600'}`}>
                      {formatIDR(row.planB.netProfit)}
                    </p>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* 5. VISUALIZATION & CRISIS LOGIC */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 italic">
        <div className="bg-white rounded-[50px] border-4 border-slate-950 p-12 shadow-2xl min-h-[500px]">
          <div className="flex justify-between items-end mb-12 text-left">
            <h4 className="text-2xl font-black italic tracking-tighter text-slate-950 uppercase text-left italic leading-none">Performa Laba Bersih</h4>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">A (1.5M/100rb) vs B (1.0M/150rb)</p>
          </div>
          <div className="h-[400px] w-full min-w-0">
            <ResponsiveContainer width="99%" height="100%">
              <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 900, fill: '#64748b' }} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 900, fill: '#64748b' }} tickFormatter={(val) => `${val / 1000000}M`} />
                <Tooltip
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '25px', color: '#fff', padding: '20px' }}
                  itemStyle={{ fontSize: '14px', fontWeight: '900', fontStyle: 'italic' }}
                />
                <Legend wrapperStyle={{ paddingTop: '40px' }} />
                <Bar dataKey="Net Profit A" fill="#10b981" radius={[15, 15, 0, 0]} barSize={40} />
                <Bar dataKey="Net Profit B" fill="#f59e0b" radius={[15, 15, 0, 0]} barSize={40} />
                <Line type="monotone" dataKey="Net Profit A" stroke="#059669" strokeWidth={4} dot={{ r: 6, fill: '#059669' }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-950 text-white rounded-[50px] p-16 shadow-2xl flex flex-col justify-center text-center relative overflow-hidden italic border-4 border-amber-500">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[100px] -mr-40 -mt-40"></div>
          <p className="text-[12px] font-black uppercase text-slate-500 tracking-[0.5em] mb-6 italic">Aturan Pivot Strategis</p>
          <h3 className="text-5xl font-serif italic font-black tracking-tighter leading-tight mb-8 text-center uppercase">Aset vs Likuidasi.</h3>
          <p className="text-base text-slate-400 font-bold leading-relaxed italic mb-12 text-center">
            "Jalankan <strong>Rencana A</strong> selama momentum penjualan bertahan di atas 70% (Min. 31 box/minggu). Jika kecepatan melambat ke <strong>'Rata-rata'</strong> atau <strong>'Kurang Baik'</strong> (Di bawah 24 box/minggu), segera aktifkan <strong>Rencana B</strong>. Kenaikan biaya penebusan (+50rb) di Rencana B dirancang untuk menjaga margin bersih tetap positif meskipun ambang batas belanja pelanggan lebih rendah."
          </p>
          <div className="grid grid-cols-2 gap-8 pt-10 border-t border-white/10 italic">
            <div className="text-center">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 italic">Prioritas Rencana A</p>
              <p className="text-2xl font-black text-emerald-400 italic tracking-tighter">MAX MARGIN</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 italic">Prioritas Rencana B</p>
              <p className="text-2xl font-black text-amber-400 italic tracking-tighter">MAX VOLUME</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default KPIView;
