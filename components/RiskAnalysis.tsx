
import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine,
  ScatterChart, Scatter, ZAxis, Cell, CartesianGrid
} from 'recharts';

const RiskAnalysis: React.FC = () => {
  const breakEvenData = [
    { boxes: 0, profit: -5500000 },
    { boxes: 25, profit: -3111000 },
    { boxes: 50, profit: -722000 },
    { boxes: 78, profit: 0 },
    { boxes: 100, profit: 12111000 },
    { boxes: 125, profit: 24944000 },
    { boxes: 150, profit: 37777000 },
    { boxes: 175, profit: 50611000 },
  ];

  const formatIDR = (val: number) => `Rp ${(val / 1000000).toFixed(1)}M`;

  const mitigationMatrix = [
    {
      risk: "Penipisan Jackpot Prematur",
      impact: "Stagnasi Kampanye (Minggu 3-4) & Hilangnya Momentum.",
      mitigation: "Protokol: Rilis Bertahap. Keluarkan 17 Unit Emas dengan presisi: 4 (Mgu 1), 4 (Mgu 2), 4 (Mgu 3), 5 (Mgu 4). Menjaga narasi 'Peluang Emas' tetap valid hingga Hari ke-30.",
      probability: 7,
      impactScore: 9,
      id: "R1"
    },
    {
      risk: "Pelanggaran Integritas Merek (Pemalsuan)",
      impact: "Kegagalan Kepercayaan Katastropik & Liabilitas Hukum.",
      mitigation: "Protokol Alpha: Verifikasi Nol-Kepercayaan. Wajib 'Segel Hologram Anti-Rusak' di setiap kotak. Pelanggan HARUS merusak segel sendiri di kasir. Sertifikat Keaslian disertakan.",
      probability: 3,
      impactScore: 10,
      id: "R2"
    },
    {
      risk: "Risiko Integritas Internal (Kecurangan Staf)",
      impact: "Tuduhan Keuntungan Tidak Adil & Kolusi Staf.",
      mitigation: "Protokol Bravo: Rantai Pengawasan. Penyisipan emas hanya oleh Audit Independen. Nomor pemenang disimpan di Brankas Kunci Ganda. Audit stok mingguan tanpa pemberitahuan.",
      probability: 4,
      impactScore: 9,
      id: "R3"
    },
    {
      risk: "Sentimen Negatif (Non-Pemenang)",
      impact: "Serangan Balik Media Sosial & Penurunan Konversi.",
      mitigation: "Protokol: Transparansi Nilai. Komunikasikan 'Nilai Minimum' (300rb-500rb) dengan jelas. Bekali Kasir dengan voucher 'Manajemen Kekecewaan' (Diskon 15%) untuk komplain vokal.",
      probability: 8,
      impactScore: 6,
      id: "R4"
    },
    {
      risk: "Perangkap Likuiditas Inventori",
      impact: "Stok Tak Terjual (Aset Mati) & Kebekuan Arus Kas.",
      mitigation: "Protokol: Pivot Dinamis. Laporan stok harian memicu pergeseran konten. Jika stok 'Wanita' tinggi, konten esok hari secara agresif menargetkan demografi wanita. Penataan ulang yang tangkas.",
      probability: 6,
      impactScore: 7,
      id: "R5"
    },
    {
      risk: "Kegagalan ROI (Konversi < 1%)",
      impact: "ROI Kampanye Negatif & Kerugian Operasional.",
      mitigation: "Protokol: Likuidasi Darurat. Jika penjualan Hari ke-14 < 40%, aktifkan 'Rencana C': Turunkan ambang batas ke 750rb segera. Prioritaskan pemulihan uang tunai daripada pertahanan margin.",
      probability: 5,
      impactScore: 8,
      id: "R6"
    }
  ];

  const getRiskColor = (prob: number, imp: number) => {
    const score = prob * imp;
    if (score >= 60) return '#f43f5e'; // Rose-500 (High)
    if (score >= 30) return '#fbbf24'; // Amber-400 (Medium)
    return '#10b981'; // Emerald-500 (Low)
  };

  return (
    <div className="space-y-12 md:space-y-20 pb-32 animate-in fade-in duration-1000 font-bold italic text-left">

      {/* SECTION: RISK HEATMAP */}
      <section className="bg-white border-4 border-slate-950 rounded-[2.5rem] md:rounded-[5rem] p-6 md:p-20 shadow-2xl min-h-[500px] md:min-h-[600px] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none hidden md:block">
          <svg className="w-96 h-96" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-8 md:mb-16 relative z-10">
          <div className="text-left w-full md:w-auto">
            <h4 className="text-3xl md:text-4xl lg:text-5xl font-black italic tracking-tighter text-slate-950 uppercase leading-none">Matriks Ancaman Strategis</h4>
            <p className="text-slate-400 text-xs md:text-sm mt-2 uppercase tracking-widest font-black italic">Prioritas Netralisasi Ancaman</p>
          </div>
          <div className="flex flex-wrap gap-2 md:gap-4">
            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1 rounded-full border border-slate-200">
              <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-rose-500 animate-pulse"></div>
              <span className="text-[9px] md:text-[10px] uppercase font-black text-rose-500 italic">Ancaman Kritis</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1 rounded-full border border-slate-200">
              <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-amber-500"></div>
              <span className="text-[9px] md:text-[10px] uppercase font-black text-amber-500 italic">Pantau</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1 rounded-full border border-slate-200">
              <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-emerald-500"></div>
              <span className="text-[9px] md:text-[10px] uppercase font-black text-emerald-500 italic">Terkendali</span>
            </div>
          </div>
        </div>

        <div className="w-full h-[350px] md:h-[500px] min-w-0 relative z-10" style={{ minHeight: '350px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 40, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis
                type="number"
                dataKey="probability"
                name="Probability"
                domain={[0, 10]}
                tick={{ fontSize: 10, fontWeight: 900, fill: '#64748b' }}
                label={{ value: 'Probability (1-10)', position: 'insideBottom', offset: -10, fontSize: 10, fontWeight: 900 }}
              />
              <YAxis
                type="number"
                dataKey="impactScore"
                name="Impact"
                domain={[0, 10]}
                tick={{ fontSize: 10, fontWeight: 900, fill: '#64748b' }}
                label={{ value: 'Impact Score (1-10)', angle: -90, position: 'insideLeft', offset: 10, fontSize: 10, fontWeight: 900 }}
              />
              <ZAxis type="number" dataKey="impactScore" range={[100, 800]} />
              <Tooltip
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '25px', color: '#fff', padding: '20px' }}
                formatter={(value: any, name: string, props: any) => [value, name]}
                labelStyle={{ display: 'none' }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-slate-950 p-4 md:p-6 rounded-[2rem] border-2 border-white/10 shadow-2xl text-white italic max-w-[200px] md:max-w-xs text-left z-50">
                        <p className="text-[9px] md:text-[10px] font-black uppercase text-rose-500 mb-2 tracking-widest">{data.id} - ANCAMAN TERDETEKSI</p>
                        <p className="text-sm md:text-lg font-black uppercase leading-tight mb-4">{data.risk}</p>
                        <div className="space-y-2 text-xs font-bold text-slate-400">
                          <p>Prob: <span className="text-white">{data.probability}/10</span></p>
                          <p>Dampak: <span className="text-white">{data.impactScore}/10</span></p>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Scatter name="Risks" data={mitigationMatrix} fill="#8884d8">
                {mitigationMatrix.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={getRiskColor(entry.probability, entry.impactScore)}
                    className="hover:opacity-80 transition-opacity cursor-pointer"
                  />
                ))}
              </Scatter>
              <ReferenceLine x={5} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3 3" />
              <ReferenceLine y={5} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3 3" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* SECTION: MITIGATION MATRIX DETAIL */}
      <section className="bg-slate-950 border-4 border-slate-900 rounded-[2.5rem] md:rounded-[4rem] p-6 md:p-20 shadow-2xl relative overflow-hidden text-white">
        <h3 className="text-3xl md:text-5xl font-serif italic font-black tracking-tighter leading-tight mb-4 uppercase text-left">Direktif Mitigasi Ancaman</h3>
        <p className="text-slate-500 uppercase text-[10px] md:text-[11px] tracking-[0.4em] mb-8 md:mb-12 font-black italic text-left">Kepala Pemasaran / Audit Jan 2026</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {mitigationMatrix.map((item, i) => (
            <div key={i} className="bg-white/5 p-6 md:p-8 rounded-[2rem] md:rounded-[3rem] border-2 border-white/10 hover:bg-white/10 transition-colors group">
              <div className="flex justify-between items-start mb-4 md:mb-6">
                <div className="flex gap-4 items-start text-left">
                  <span className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-rose-600 flex items-center justify-center shrink-0 text-white font-black italic text-sm md:text-base">{item.id}</span>
                  <h4 className="text-lg md:text-xl font-black text-white uppercase italic leading-tight">{item.risk}</h4>
                </div>
                <span className={`text-[9px] md:text-[10px] font-black uppercase px-2 md:px-3 py-1 rounded-full whitespace-nowrap ${getRiskColor(item.probability, item.impactScore) === '#f43f5e' ? 'bg-rose-500 text-white' : getRiskColor(item.probability, item.impactScore) === '#fbbf24' ? 'bg-amber-500 text-slate-950' : 'bg-emerald-500 text-slate-950'}`}>
                  Lvl: {item.probability * item.impactScore}
                </span>
              </div>
              <div className="space-y-4 text-left">
                <p className="text-xs md:text-sm text-rose-400 leading-relaxed italic"><strong>DAMPAK POTENSIAL:</strong> {item.impact}</p>
                <div className="p-4 md:p-5 bg-emerald-500/10 rounded-2xl border-l-4 border-emerald-500 text-xs md:text-[13px] text-emerald-100">
                  <p className="font-black uppercase text-[9px] md:text-[10px] text-emerald-400 mb-1 tracking-widest">Direktif Eksekutif:</p>
                  {item.mitigation}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION: BEP CHART */}
      <section className="bg-white border-4 border-slate-900 rounded-[2.5rem] md:rounded-[5rem] p-6 md:p-20 shadow-2xl overflow-hidden min-h-[400px] md:min-h-[550px]">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-8 md:mb-16">
          <div className="text-left">
            <h4 className="text-3xl md:text-4xl lg:text-5xl font-black italic tracking-tighter text-slate-950 uppercase leading-none">Pemulihan Modal & <br /> Trajektori Profit</h4>
            <p className="text-slate-400 text-xs md:text-sm mt-2 uppercase tracking-widest font-black italic">Model Keberlanjutan Finansial</p>
          </div>
          <div className="bg-emerald-500 text-slate-950 px-6 py-4 md:px-10 md:py-6 rounded-[2rem] md:rounded-[2.5rem] shadow-xl border-4 border-slate-950 scale-100 md:scale-110">
            <p className="text-[9px] md:text-[10px] uppercase font-black tracking-[0.3em] leading-none mb-2 italic">Ambang Batas BEP</p>
            <p className="text-2xl md:text-4xl font-black italic tracking-tighter">78 UNITS</p>
          </div>
        </div>

        <div className="w-full h-[300px] md:h-[450px] min-w-0" style={{ minHeight: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={breakEvenData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <defs>
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="boxes" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: '#64748b' }} label={{ value: 'Unit Terjual (Volume)', position: 'insideBottom', offset: -10, fontSize: 10, fontWeight: 900 }} />
              <YAxis axisLine={false} tickLine={false} tickFormatter={formatIDR} tick={{ fontSize: 10, fontWeight: 900, fill: '#64748b' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '25px', color: '#fff', padding: '15px' }}
                itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                formatter={(value: number) => [formatIDR(value), 'Profit Est.']}
              />
              <ReferenceLine y={0} stroke="#f43f5e" strokeWidth={4} strokeDasharray="15 15" label={{ value: 'TITIK IMPAS', position: 'right', fill: '#f43f5e', fontSize: 10, fontWeight: 900 }} />
              <Area type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#colorProfit)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

    </div>
  );
};

export default RiskAnalysis;
