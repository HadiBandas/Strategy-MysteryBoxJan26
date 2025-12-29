
import React, { useState, useMemo } from 'react';
import { TIERS, ALL_BOX_ITEMS } from '../constants';
import { SKUChecklistItem, BoxItem } from '../types';

const WarehouseView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'checklist' | 'pairings'>('pairings');
  const [searchBox, setSearchBox] = useState('');
  const [searchSKU, setSearchSKU] = useState('');
  const [expandedBoxId, setExpandedBoxId] = useState<string | null>(null);

  const IconTrendingUp = () => (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  );

  const IconTag = () => (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
    </svg>
  );

  const IconBox = () => (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  );

  const inventoryChecklist = useMemo(() => {
    const skuMap = new Map<string, SKUChecklistItem>();
    ALL_BOX_ITEMS.forEach(item => {
      const s1 = skuMap.get(item.sku1) || { sku: item.sku1, name: item.name1, qty: 0, locations: [] };
      s1.qty += 1;
      if (!s1.locations.includes(item.location)) s1.locations.push(item.location);
      skuMap.set(item.sku1, s1);
      if (item.sku2) {
        const s2 = skuMap.get(item.sku2) || { sku: item.sku2, name: item.name2, qty: 0, locations: [] };
        s2.qty += 1;
        if (!s2.locations.includes(item.location)) s2.locations.push(item.location);
        skuMap.set(item.sku2, s2);
      }
    });
    return Array.from(skuMap.values())
      .filter(item => item.sku.toLowerCase().includes(searchSKU.toLowerCase()) || item.name.toLowerCase().includes(searchSKU.toLowerCase()))
      .sort((a, b) => b.qty - a.qty);
  }, [searchSKU]);

  const filteredPackingList = useMemo(() => {
    return ALL_BOX_ITEMS.filter(item =>
      item.no.toLowerCase().includes(searchBox.toLowerCase()) ||
      item.name1.toLowerCase().includes(searchBox.toLowerCase()) ||
      item.tierId.toLowerCase().includes(searchBox.toLowerCase())
    );
  }, [searchBox]);

  const formatIDR = (val: number) => `Rp ${val.toLocaleString('id-ID')}`;

  const getTierMetadata = (tierId: string) => {
    const tier = TIERS.find(t => t.id === tierId);
    return tier || { name: 'Unknown Tier', ribbon: 'Standard', description: '' };
  };

  const toggleExpand = (id: string) => {
    setExpandedBoxId(expandedBoxId === id ? null : id);
  };

  return (
    <div className="space-y-12 pb-20 font-bold italic">
      {/* BOX ECONOMICS SUMMARY CARDS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
        <div className="bg-white p-6 md:p-10 rounded-2xl md:rounded-[3.5rem] border-2 md:border-4 border-slate-950 shadow-xl flex flex-col gap-4 md:gap-6 group hover:bg-rose-50/30 transition-colors text-left">
          <div className="flex items-center gap-4 md:gap-6">
            <div className="p-3 md:p-4 bg-rose-50 text-rose-600 rounded-xl md:rounded-3xl shadow-sm"><IconTrendingUp /></div>
            <div>
              <p className="text-[9px] md:text-[10px] font-black uppercase text-slate-400 tracking-widest italic mb-1">Total Inventory</p>
              <p className="text-2xl md:text-4xl font-black text-slate-950 tracking-tighter italic">175 Boxes</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-950 p-6 md:p-10 rounded-2xl md:rounded-[3.5rem] border-2 md:border-4 border-slate-950 shadow-xl flex flex-col gap-4 md:gap-6 text-white group hover:scale-[1.02] transition-transform text-left relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10"><IconTag /></div>
          <div className="flex items-center gap-4 md:gap-6">
            <div className="p-3 md:p-4 bg-yellow-500 text-slate-950 rounded-xl md:rounded-3xl shadow-lg"><IconTag /></div>
            <div>
              <p className="text-[9px] md:text-[10px] font-black uppercase text-slate-400 tracking-widest italic mb-1">Gold Jackpot Units</p>
              <p className="text-2xl md:text-4xl font-black text-yellow-400 tracking-tighter italic">17 Units</p>
            </div>
          </div>
        </div>

        <div className="bg-emerald-500 p-6 md:p-10 rounded-2xl md:rounded-[3.5rem] border-2 md:border-4 border-slate-950 shadow-xl flex flex-col gap-4 md:gap-6 text-slate-950 text-left">
          <div className="flex items-center gap-4 md:gap-6">
            <div className="p-3 md:p-4 bg-white text-emerald-600 rounded-xl md:rounded-3xl shadow-lg"><IconBox /></div>
            <div>
              <p className="text-[9px] md:text-[10px] font-black uppercase text-emerald-900/50 tracking-widest italic mb-1">Fee Redemption</p>
              <p className="text-3xl md:text-5xl font-black text-slate-950 tracking-tighter italic">17.5M</p>
            </div>
          </div>
        </div>
      </section>

      {/* NAVIGATION TABS */}
      <div className="flex bg-slate-900 p-1.5 md:p-2 rounded-2xl md:rounded-[2.5rem] w-full md:w-fit shadow-xl mx-auto">
        <button onClick={() => setActiveTab('pairings')} className={`flex-1 md:flex-none px-4 md:px-12 py-3 md:py-4 rounded-xl md:rounded-3xl text-[10px] md:text-[12px] font-black transition-all uppercase tracking-wide md:tracking-widest ${activeTab === 'pairings' ? 'bg-white text-slate-950 italic' : 'text-slate-400 hover:text-white'}`}>Assembly (175)</button>
        <button onClick={() => setActiveTab('checklist')} className={`flex-1 md:flex-none px-4 md:px-12 py-3 md:py-4 rounded-xl md:rounded-3xl text-[10px] md:text-[12px] font-black transition-all uppercase tracking-wide md:tracking-widest ${activeTab === 'checklist' ? 'bg-white text-slate-950 italic' : 'text-slate-400 hover:text-white'}`}>Inventory</button>
      </div>

      <div className="space-y-8 animate-in fade-in duration-700">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 md:gap-6 px-2 md:px-4 text-left">
          <h3 className="text-2xl md:text-5xl font-serif italic text-slate-950 tracking-tighter leading-tight font-black">
            {activeTab === 'pairings' ? 'Box Content Details' : 'Inventory Audit'}
          </h3>
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 md:pl-14 pr-4 md:pr-8 py-3 md:py-4 border-2 md:border-4 border-slate-900 rounded-xl md:rounded-[2rem] text-sm md:text-base outline-none w-full focus:bg-slate-50 transition-all bg-white font-black text-slate-950 shadow-md"
              value={activeTab === 'pairings' ? searchBox : searchSKU}
              onChange={e => activeTab === 'pairings' ? setSearchBox(e.target.value) : setSearchSKU(e.target.value)}
            />
            <svg className="w-4 h-4 md:w-6 md:h-6 absolute left-3 md:left-5 top-3.5 md:top-4 text-slate-950" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
        </div>

        {activeTab === 'pairings' ? (
          <div className="grid grid-cols-1 gap-6">
            {filteredPackingList.map(item => {
              const tier = getTierMetadata(item.tierId);
              const isJackpot = item.tierId === 'T0';
              const isExpanded = expandedBoxId === item.no;

              return (
                <div
                  key={item.no}
                  onClick={() => toggleExpand(item.no)}
                  className={`bg-white rounded-[3rem] border-4 shadow-xl overflow-hidden flex flex-col transition-all cursor-pointer ${isJackpot ? 'border-yellow-500 hover:shadow-yellow-500/10' : 'border-slate-950 hover:shadow-slate-950/10'} ${isExpanded ? 'scale-[1.01] shadow-2xl' : 'hover:scale-[1.005]'}`}
                >
                  {/* Header Row - Always Visible */}
                  <div className={`${isJackpot ? 'bg-gradient-to-r from-yellow-600 to-amber-400' : 'bg-slate-950'} p-6 md:px-10 flex flex-wrap justify-between items-center text-white`}>
                    <div className="flex items-center gap-6">
                      <div className="flex flex-col text-left">
                        <span className={`text-[9px] uppercase font-black tracking-[0.3em] mb-1 ${isJackpot ? 'text-white/70' : 'text-slate-500'}`}>Assembly ID</span>
                        <span className={`${isJackpot ? 'bg-slate-950 text-white' : 'bg-white text-slate-950'} px-5 py-1 rounded-full text-[13px] font-black uppercase italic tracking-widest w-fit`}>{item.no}</span>
                      </div>
                      <div className="h-10 w-px bg-white/10 hidden md:block"></div>
                      <div className="flex flex-col text-left">
                        <span className={`text-[9px] uppercase font-black tracking-[0.3em] mb-1 ${isJackpot ? 'text-white/70' : 'text-slate-500'}`}>Tier Category</span>
                        <span className="text-base font-black italic text-white uppercase tracking-tight leading-none">{tier.name}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mt-4 md:mt-0">
                      <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border-2 ${TIERS.find(t => t.id === item.tierId)?.ribbonColorClass || 'bg-slate-800 text-white'}`}>
                        {tier.ribbon}
                      </span>
                      <div className={`p-2 rounded-full transition-transform duration-500 ${isExpanded ? 'rotate-180 bg-white/20' : 'bg-white/5'}`}>
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>
                      </div>
                    </div>
                  </div>

                  {/* Summary Row - Always Visible */}
                  <div className="px-4 md:px-10 py-4 md:py-6 border-b-2 border-slate-100 bg-slate-50/50">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 md:gap-8">
                      {/* SKU Info */}
                      <div className="flex flex-col md:flex-row gap-2 md:gap-8">
                        <div className="text-left">
                          <p className="text-[9px] font-black uppercase text-slate-400 mb-0.5">Primary SKU</p>
                          <p className="text-xs md:text-sm font-black text-slate-900 uppercase truncate max-w-[280px] md:max-w-xs">{item.name1}</p>
                        </div>
                        {item.name2 && (
                          <div className="text-left">
                            <p className="text-[9px] font-black uppercase text-slate-400 mb-0.5">Secondary SKU</p>
                            <p className="text-xs md:text-sm font-black text-slate-900 uppercase truncate max-w-[280px] md:max-w-xs">{item.name2}</p>
                          </div>
                        )}
                      </div>
                      {/* Retail Value */}
                      <div className="text-left md:text-right pt-2 md:pt-0 border-t md:border-t-0 border-slate-200">
                        <p className="text-[9px] font-black uppercase text-emerald-600 mb-0.5">Retail Value (RRP)</p>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-slate-400 line-through font-bold">Rp 500rb</span>
                          <p className="text-lg md:text-2xl font-black text-slate-950 italic tracking-tighter leading-none">{formatIDR(item.totalHj)}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Expandable Section */}
                  {isExpanded && (
                    <div className="p-10 bg-white animate-in slide-in-from-top-4 duration-500 overflow-hidden">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        {/* Warehouse Deep Dive */}
                        <div className="lg:col-span-7 space-y-8">
                          <div className="text-left">
                            <h5 className="text-[11px] font-black uppercase text-slate-400 tracking-[0.4em] mb-6 flex items-center gap-3">
                              <span className="w-2 h-2 rounded-full bg-slate-950"></span>
                              Warehouse Technical Breakdown
                            </h5>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div className="p-6 bg-slate-50 border-2 border-slate-100 rounded-[2.5rem] space-y-4 hover:border-slate-300 transition-colors">
                                <p className="text-[10px] font-black uppercase text-slate-500 border-b pb-2">SKU 01 Details</p>
                                <div className="space-y-1">
                                  <p className="text-base font-black text-slate-950 uppercase italic leading-tight">{item.name1}</p>
                                  <p className="text-[10px] font-mono font-black text-slate-400"># {item.sku1}</p>
                                </div>
                                <div className="pt-2 flex justify-between">
                                  <span className="text-[10px] font-black text-slate-400 uppercase italic">Base Cost (COGS)</span>
                                  <span className="text-xs font-black text-slate-950">{formatIDR(item.hb1)}</span>
                                </div>
                              </div>
                              {item.sku2 && (
                                <div className="p-6 bg-slate-50 border-2 border-slate-100 rounded-[2.5rem] space-y-4 hover:border-slate-300 transition-colors">
                                  <p className="text-[10px] font-black uppercase text-slate-500 border-b pb-2">SKU 02 Details</p>
                                  <div className="space-y-1">
                                    <p className="text-base font-black text-slate-950 uppercase italic leading-tight">{item.name2}</p>
                                    <p className="text-[10px] font-mono font-black text-slate-400"># {item.sku2}</p>
                                  </div>
                                  <div className="pt-2 flex justify-between">
                                    <span className="text-[10px] font-black text-slate-400 uppercase italic">Base Cost (COGS)</span>
                                    <span className="text-xs font-black text-slate-950">{formatIDR(item.hb2 || 0)}</span>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="bg-slate-950 rounded-[3rem] p-8 text-white flex flex-col md:flex-row justify-between items-center gap-8 shadow-xl">
                            <div className="text-left flex items-center gap-6">
                              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center">
                                <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                              </div>
                              <div>
                                <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest italic leading-none mb-1">Warehouse Pickup Loc</p>
                                <p className="text-4xl font-black italic tracking-tighter text-white">{item.location}</p>
                              </div>
                            </div>
                            <div className="h-full w-px bg-white/10 hidden md:block"></div>
                            <div className="text-right">
                              <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest italic leading-none mb-2">Security Status</p>
                              <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
                                <span className="text-xs font-black uppercase italic tracking-widest">Hologram Sealed</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Marketing & Logic */}
                        <div className="lg:col-span-5 space-y-8">
                          <div className="text-left">
                            <h5 className="text-[11px] font-black uppercase text-emerald-600 tracking-[0.4em] mb-6 flex items-center gap-3 italic">
                              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                              Marketing Strategy Logic
                            </h5>
                            <div className="p-8 bg-emerald-50 border-4 border-emerald-100 rounded-[3.5rem] space-y-6 shadow-sm">
                              <div>
                                <p className="text-[9px] font-black uppercase text-emerald-600 mb-1 tracking-widest italic">Customer Saving Proposal:</p>
                                <p className="text-4xl font-black text-slate-950 tracking-tighter italic">-{formatIDR(item.totalHj - 100000)} OFF</p>
                              </div>
                              <div className="space-y-4 pt-4 border-t border-emerald-200">
                                <p className="text-sm font-bold text-emerald-900 leading-relaxed italic">
                                  "Bunda cukup tebus 100rb tapi isi tas ini senilai <span className="underline decoration-2 font-black">{formatIDR(item.totalHj)}</span>! Ini penghematan nyata untuk koleksi <span className="uppercase">{tier.name.split(' ')[1]}</span> premium Heritage."
                                </p>
                                <div className="flex items-center gap-2 text-[10px] font-black text-emerald-700 uppercase italic">
                                  <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
                                  Point: Irresistible Value Offer
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className={`p-8 rounded-[3rem] border-4 italic flex flex-col justify-center text-left ${isJackpot ? 'bg-amber-100 border-amber-500 text-amber-900 shadow-lg' : 'bg-slate-50 border-slate-900 text-slate-900 shadow-md'}`}>
                            <p className="text-[9px] font-black uppercase tracking-widest mb-2 opacity-60 italic">Tier Insight</p>
                            <p className="text-base font-black italic leading-tight mb-4">{tier.description}</p>
                            <div className="flex justify-between items-center pt-4 border-t border-black/5">
                              <span className="text-[10px] font-black uppercase italic tracking-widest">Jackpot Odds</span>
                              <span className="text-sm font-black italic">{isJackpot ? '100% GOLD GUARANTEED' : '1:10 IN POOL'}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Expandable Action Footer */}
                      <div className="mt-12 pt-8 border-t-2 border-slate-100 flex justify-center">
                        <button
                          onClick={(e) => { e.stopPropagation(); toggleExpand(item.no); }}
                          className="px-12 py-5 bg-slate-950 text-white rounded-full text-[12px] font-black uppercase tracking-[0.2em] hover:bg-emerald-600 transition-all shadow-xl italic"
                        >
                          Close Specification
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-[4rem] border-4 border-slate-950 overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[1000px]">
                <thead className="sticky top-0 z-10 bg-slate-950 text-[10px] font-black uppercase tracking-[0.3em] text-white">
                  <tr>
                    <th className="px-10 py-8">SKU Code</th>
                    <th className="px-10 py-8">Product Name</th>
                    <th className="px-10 py-8 text-center">Qty</th>
                    <th className="px-10 py-8">Status</th>
                    <th className="px-10 py-8 text-center">Audit</th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-slate-100 font-bold italic text-slate-950">
                  {inventoryChecklist.map(item => (
                    <tr key={item.sku} className="hover:bg-slate-50 transition-colors">
                      <td className="px-10 py-6 font-mono text-[12px] font-black text-slate-800">{item.sku}</td>
                      <td className="px-10 py-6 text-[13px] font-black uppercase italic">{item.name}</td>
                      <td className="px-10 py-6 text-center">
                        <span className="bg-slate-950 text-white px-4 py-1 rounded-lg text-xs font-black italic">{item.qty}</span>
                      </td>
                      <td className="px-10 py-6">
                        <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg uppercase italic">Ready to Pack</span>
                      </td>
                      <td className="px-10 py-6 text-center">
                        <input type="checkbox" className="w-6 h-6 rounded border-2 border-slate-900 cursor-pointer accent-emerald-600 shadow-sm" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WarehouseView;
