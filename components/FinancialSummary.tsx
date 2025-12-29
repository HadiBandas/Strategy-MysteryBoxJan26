
import React, { useMemo } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

const FinancialSummary: React.FC = () => {
  const RAB_DATA = useMemo(() => {
    const TOTAL_UNITS = 175;

    // --- 1. PROCUREMENT: PRECISION GOLD PRICING (FROM USER) ---
    const priceGold01 = 324500;
    const priceGold025 = 724500;
    const qty01 = 15;
    const qty025 = 2;

    const totalGoldCost = (priceGold01 * qty01) + (priceGold025 * qty025);

    // --- 2. PROCUREMENT: APPAREL INVENTORY (FROM USER) ---
    const apparelUnitHB = 95000;
    const apparelTotalHB = apparelUnitHB * TOTAL_UNITS;

    // --- 3. PRODUCTION & PACKAGING (FROM USER) ---
    const packagingUnit = 20000;
    const packagingTotal = packagingUnit * TOTAL_UNITS;

    // --- 4. MARKETING & ACTIVATION (FROM USER) ---
    const decorationVisualCost = 2000000;
    const adsInfluencerCost = 1500000;
    const contingencyCost = 2000000;

    const totalBudget = totalGoldCost + apparelTotalHB + packagingTotal + decorationVisualCost + adsInfluencerCost + contingencyCost;
    const revenueFromAddon = 100000 * TOTAL_UNITS;
    const companyInvestment = totalBudget - revenueFromAddon;

    return {
      TOTAL_UNITS,
      tableData: [
        { cat: 'Procurement', item: 'Emas Antam/Lotus 0.1 Gram', qty: '15 Pcs', unit: priceGold01, total: priceGold01 * qty01 },
        { cat: 'Procurement', item: 'Emas Antam/Lotus 0.25 Gram', qty: '2 Pcs', unit: priceGold025, total: priceGold025 * qty025 },
        { cat: 'Procurement', item: 'Apparel Inventory (Weighted HB)', qty: '175 Sets', unit: apparelUnitHB, total: apparelTotalHB },
        { cat: 'Production', item: 'Custom Die-Cut Box + Premium Ribbons', qty: '175 Sets', unit: packagingUnit, total: packagingTotal },
        { cat: 'Marketing', item: 'Store Decoration & Visual Display', qty: '1 Lot', unit: decorationVisualCost, total: decorationVisualCost },
        { cat: 'Marketing', item: 'Influencer & Digital Ads', qty: '1 Lot', unit: adsInfluencerCost, total: adsInfluencerCost },
        { cat: 'Operational', item: 'Contingency / Unexpected Costs', qty: '1 Lot', unit: contingencyCost, total: contingencyCost },
      ],
      categories: [
        { name: 'Gold Jackpot', amount: totalGoldCost, color: '#fbbf24' },
        { name: 'Apparel Inventory', amount: apparelTotalHB, color: '#0f172a' },
        { name: 'Packaging & Prod', amount: packagingTotal, color: '#64748b' },
        { name: 'Marketing & Ops', amount: decorationVisualCost + adsInfluencerCost + contingencyCost, color: '#10b981' }
      ],
      totalBudget,
      revenueFromAddon,
      companyInvestment,
      unitCost: totalBudget / TOTAL_UNITS
    };
  }, []);

  const formatIDR = (val: number) => `Rp ${val.toLocaleString('id-ID')}`;

  const IconFinance = () => (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2v2m0 16v2m10-10h-2M4 12H2m15.364-6.364l-1.414 1.414M7.05 16.95l-1.414 1.414M16.95 16.95l1.414 1.414M7.05 7.05L5.636 5.636" />
    </svg>
  );

  return (
    <div className="space-y-16 pb-32 animate-in fade-in duration-1000 font-bold italic text-left">

      {/* EXECUTIVE TOP-LINE SUMMARY */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
        {[
          { label: 'Total Anggaran', val: formatIDR(RAB_DATA.totalBudget), sub: 'Investasi Kotor', color: 'bg-slate-950 text-white' },
          { label: 'Target Tambahan', val: formatIDR(RAB_DATA.revenueFromAddon), sub: 'Biaya Penebusan', color: 'bg-white text-slate-950 border-2 md:border-4 border-slate-950' },
          { label: 'Biaya Bersih', val: formatIDR(RAB_DATA.companyInvestment), sub: 'Pembakaran Nyata', color: 'bg-white text-slate-950 border-2 md:border-4 border-slate-950' },
          { label: 'Biaya Per Unit', val: formatIDR(RAB_DATA.unitCost), sub: 'Ekonomi Per Kotak', color: 'bg-emerald-500 text-slate-950 border-2 md:border-4 border-slate-950' },
        ].map((stat, i) => (
          <div key={i} className={`${stat.color} p-4 md:p-8 rounded-2xl md:rounded-[40px] shadow-xl flex flex-col justify-between transition-all hover:translate-y-[-4px]`}>
            <p className="text-[8px] md:text-[10px] font-black uppercase tracking-wide md:tracking-widest opacity-60 mb-2 md:mb-4">{stat.label}</p>
            <p className="text-lg md:text-3xl font-black tracking-tighter italic leading-none">{stat.val}</p>
            <p className="mt-2 md:mt-4 text-[8px] md:text-[11px] font-black uppercase tracking-wide md:tracking-widest opacity-40">{stat.sub}</p>
          </div>
        ))}
      </section>

      {/* DETAILED RAB WORK SHEET */}
      <section className="bg-white rounded-2xl md:rounded-[50px] border-2 md:border-4 border-slate-950 shadow-2xl overflow-hidden">
        <div className="bg-slate-950 p-4 md:p-10 flex items-center gap-4 md:gap-6">
          <div className="p-2 md:p-4 bg-white/10 text-emerald-400 rounded-xl md:rounded-2xl"><IconFinance /></div>
          <div>
            <h3 className="text-lg md:text-3xl font-serif text-white italic tracking-tighter font-black uppercase leading-none">Detail Anggaran</h3>
            <p className="text-[8px] md:text-[10px] text-slate-400 uppercase tracking-wide md:tracking-[0.3em] font-black mt-1 md:mt-2">RAB Jan 2026</p>
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b-2 border-slate-100">
                <th className="px-10 py-6">Kategori</th>
                <th className="px-10 py-6">Item Pengeluaran</th>
                <th className="px-10 py-6 text-center">Volume</th>
                <th className="px-10 py-6 text-right">Biaya Satuan</th>
                <th className="px-10 py-6 text-right">Total (IDR)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 italic">
              {RAB_DATA.tableData.map((row, i) => (
                <tr key={i} className="even:bg-slate-50 hover:bg-slate-100 transition-colors group">
                  <td className="px-10 py-7 font-black text-[10px] uppercase text-slate-400">{row.cat}</td>
                  <td className="px-10 py-7 font-black text-slate-950 text-base">{row.item}</td>
                  <td className="px-10 py-7 text-center font-bold text-slate-600">{row.qty}</td>
                  <td className="px-10 py-7 text-right font-bold text-slate-400">{formatIDR(row.unit)}</td>
                  <td className="px-10 py-7 text-right font-black text-slate-950 text-lg">{formatIDR(row.total)}</td>
                </tr>
              ))}
              <tr className="bg-slate-950 text-white">
                <td colSpan={4} className="px-10 py-8 text-xl font-black italic uppercase tracking-tighter">Total Anggaran Keseluruhan</td>
                <td className="px-10 py-8 text-right text-3xl font-black italic tracking-tighter">{formatIDR(RAB_DATA.totalBudget)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Mobile Cards View */}
        <div className="md:hidden space-y-3 p-4">
          {RAB_DATA.tableData.map((row, i) => (
            <div key={i} className="bg-white border-2 border-slate-200 rounded-2xl p-4 space-y-2">
              <div className="flex justify-between items-start">
                <span className="text-[9px] font-black uppercase text-slate-400 bg-slate-100 px-2 py-1 rounded-lg">{row.cat}</span>
                <span className="text-xs font-bold text-slate-500">{row.qty}</span>
              </div>
              <p className="font-black text-slate-950 text-sm leading-tight">{row.item}</p>
              <div className="flex justify-between items-center pt-2 border-t border-slate-100">
                <span className="text-[10px] text-slate-400">@{formatIDR(row.unit)}</span>
                <span className="font-black text-slate-950 text-base">{formatIDR(row.total)}</span>
              </div>
            </div>
          ))}
          {/* Total Card */}
          <div className="bg-slate-950 text-white rounded-2xl p-4">
            <p className="text-[10px] font-black uppercase tracking-wide text-slate-400 mb-1">Total Anggaran</p>
            <p className="text-2xl font-black italic tracking-tighter">{formatIDR(RAB_DATA.totalBudget)}</p>
          </div>
        </div>
      </section>

      {/* ANALYTICS & DISTRIBUTION */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="bg-white rounded-[50px] border-4 border-slate-950 p-12 shadow-2xl flex flex-col justify-between">
          <div>
            <h4 className="text-2xl font-black italic tracking-tighter text-slate-950 uppercase mb-8">Komposisi Investasi</h4>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={RAB_DATA.categories}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="amount"
                  >
                    {RAB_DATA.categories.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '15px', color: '#fff' }}
                    itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                    formatter={(value: number) => formatIDR(value)}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-8">
              {RAB_DATA.categories.map((cat, i) => (
                <div key={i} className="flex flex-col p-4 bg-slate-50 rounded-2xl border-2 border-slate-100">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }}></div>
                    <span className="text-[10px] text-slate-400 font-black uppercase">{cat.name}</span>
                  </div>
                  <span className="font-black text-slate-950 text-sm">{formatIDR(cat.amount)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-slate-950 text-white rounded-[50px] p-12 shadow-2xl flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div>
            <h4 className="text-2xl font-black italic tracking-tighter text-white uppercase mb-8">Pemulihan Strategis</h4>
            <div className="space-y-8">
              <div className="p-8 bg-white/5 rounded-[2.5rem] border-2 border-white/10 relative z-10">
                <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-2">Rasio Pendanaan Mandiri</p>
                <p className="text-5xl font-black italic tracking-tighter text-white">
                  {((RAB_DATA.revenueFromAddon / RAB_DATA.totalBudget) * 100).toFixed(1)}%
                </p>
                <p className="text-sm text-slate-400 mt-4 font-bold leading-tight">
                  Biaya tambahan yang dipulihkan dari pelanggan secara signifikan mengimbangi biaya pengadaan.
                </p>
              </div>

              <div className="p-8 bg-white/5 rounded-[2.5rem] border-2 border-white/10 relative z-10">
                <p className="text-[10px] font-black text-amber-400 uppercase tracking-widest mb-2">Subsidi Perusahaan Bersih</p>
                <p className="text-5xl font-black italic tracking-tighter text-white">
                  {formatIDR(RAB_DATA.companyInvestment)}
                </p>
                <p className="text-sm text-slate-400 mt-4 font-bold leading-tight">
                  Total anggaran pemasaran efektif yang dialokasikan dari margin kotor toko.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10 flex justify-between items-center italic">
            <span className="text-[10px] text-slate-500 font-black uppercase">Transparansi Finansial</span>
            <span className="text-xs text-white">Siap Audit BDS-MB 2026</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FinancialSummary;
