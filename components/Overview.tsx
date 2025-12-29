
import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from 'recharts';

const Overview: React.FC = () => {
  // REVISED DATA: Based on 175 Unit Logistics Logic
  // Assumption: 175 Units * ~1.5M Average Basket Size = ~262.5 Juta GMV
  // Weekly cadence: Week 1 (40), Week 2 (45), Week 3 (50), Week 4 (40) roughly.

  const salesData = [
    { name: 'Week 1', sales: 45000000, traffic: 320 },
    { name: 'Week 2', sales: 68500000, traffic: 480 },
    { name: 'Week 3', sales: 82000000, traffic: 650 },
    { name: 'Week 4', sales: 67000000, traffic: 510 },
  ];

  const categoryData = [
    { name: 'Men', value: 35, color: '#3b82f6' },      // ~20%
    { name: 'Women', value: 105, color: '#ec4899' },   // ~60% (Target Audience)
    { name: 'Kids', value: 35, color: '#f59e0b' },     // ~20%
  ];

  const formatCurrency = (value: number) => {
    return `Rp ${(value / 1000000).toFixed(0)} jt`;
  };

  return (
    <div className="space-y-8 md:space-y-16 pb-20 font-bold italic text-left">

      {/* 1. HERO KPI CARDS */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
        {[
          {
            title: "Total GMV Kampanye",
            value: "Rp 262.5jt",
            sub: "Rata-rata Keranjang: Rp 1.5jt",
            color: "bg-emerald-500 text-slate-950",
            icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          },
          {
            title: "Kotak Misteri Terklaim",
            value: "175",
            sub: "Alokasi 100%",
            color: "bg-slate-950 text-white",
            icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
          },
          {
            title: "Tingkat Konversi",
            value: "8.9%",
            sub: "Transaksi Kualifikasi",
            color: "bg-white border-2 border-slate-100 text-slate-950",
            icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
          },
          {
            title: "Pendapatan Penebusan",
            value: "Rp 17.5jt",
            sub: "175 x @100rb Admin",
            color: "bg-amber-400 text-amber-900",
            icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          }
        ].map((kpi, i) => (
          <div key={i} className={`p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] shadow-xl hover:scale-[1.02] transition-transform ${kpi.color} flex flex-col justify-between h-40 md:h-48 relative overflow-hidden group`}>
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-500">
              <svg className="w-16 h-16 md:w-24 md:h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={kpi.icon} /></svg>
            </div>
            <div className="relative z-10">
              <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] opacity-70 mb-2">{kpi.title}</p>
              <h3 className="text-3xl md:text-5xl font-black italic tracking-tighter leading-none">{kpi.value}</h3>
            </div>
            <div className={`relative z-10 text-[10px] md:text-xs font-black uppercase tracking-widest px-3 py-1 rounded-lg w-fit ${i === 1 ? 'bg-white/10 text-white' : 'bg-black/5'}`}>
              {kpi.sub}
            </div>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-12">
        {/* 2. MAIN SALES CHART */}
        <section className="lg:col-span-2 bg-white border-4 border-slate-950 rounded-[2.5rem] md:rounded-[4rem] p-6 md:p-12 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-4">
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Performa Kampanye</p>
              <h3 className="text-3xl md:text-5xl font-serif font-black italic text-slate-950 tracking-tighter">Trajektori Pendapatan</h3>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-slate-950 rounded-full"></div>
                <span className="text-[10px] font-bold uppercase text-slate-500">Penjualan (GMV)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                <span className="text-[10px] font-bold uppercase text-slate-500">Trafik (Pengunjung)</span>
              </div>
            </div>
          </div>
          <div className="w-full h-[300px] md:h-[350px] min-h-[300px] relative z-10" style={{ minHeight: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#020617" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#020617" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '16px', color: '#fff', padding: '12px' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                  formatter={(value: number, name: string) => [
                    name === 'sales' ? formatCurrency(value) : value,
                    name === 'sales' ? 'GMV' : 'Visitors'
                  ]}
                />
                <Area type="monotone" dataKey="sales" stroke="#020617" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
                <Area type="monotone" dataKey="traffic" stroke="#10b981" strokeWidth={4} strokeDasharray="5 5" fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* 3. CATEGORY DISTRIBUTION */}
        <section className="bg-slate-950 rounded-[2.5rem] md:rounded-[4rem] p-6 md:p-12 text-white shadow-2xl flex flex-col justify-between relative overflow-hidden">
          <div className="mb-8">
            <h3 className="text-3xl md:text-4xl font-serif font-black italic tracking-tighter mb-2">Bauran Demografis</h3>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Alokasi 175 Unit</p>
          </div>

          <div className="w-full h-[200px] md:h-[250px] min-h-[200px] relative z-10" style={{ minHeight: '200px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', color: '#000', border: 'none' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            {categoryData.map((cat, i) => (
              <div key={i} className="flex justify-between items-center text-xs font-bold border-b border-white/10 pb-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }}></span>
                  <span className="uppercase tracking-widest text-slate-400">{cat.name}</span>
                </div>
                <span className="font-mono text-white">{cat.value} Units</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 4. STRATEGIC ALLOCATION LOGIC */}
      <section className="bg-amber-400 rounded-[2.5rem] md:rounded-[4rem] p-6 md:p-16 border-4 border-slate-950 shadow-[10px_10px_0px_0px_rgba(2,6,23,1)]">
        <div className="max-w-4xl">
          <h3 className="text-4xl md:text-6xl font-black italic text-slate-950 tracking-tighter mb-6 uppercase leading-none">Logika Alokasi</h3>
          <p className="text-lg md:text-2xl font-bold text-slate-800 leading-relaxed italic mb-8">
            "Pendapatan dari biaya tebus (100rb-150rb) dirancang untuk menutupi biaya operasional, sementara margin utama diamankan melalui likuidasi pakaian volume tinggi."
          </p>
          <div className="flex flex-col md:flex-row gap-4 md:gap-8">
            <div className="bg-white/20 backdrop-blur-sm p-6 rounded-3xl border-2 border-slate-950/10">
              <p className="text-[10px] uppercase font-black tracking-widest mb-1 text-amber-900">Tujuan Utama</p>
              <p className="text-xl font-black italic text-slate-950">Kecepatan Arus Kas</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm p-6 rounded-3xl border-2 border-slate-950/10">
              <p className="text-[10px] uppercase font-black tracking-widest mb-1 text-amber-900">Tujuan Sekunder</p>
              <p className="text-xl font-black italic text-slate-950">Hype Merek</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Overview;
