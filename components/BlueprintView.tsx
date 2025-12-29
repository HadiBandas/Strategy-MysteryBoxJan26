
import React, { useState } from 'react';
import { TIERS } from '../constants';

const BlueprintView: React.FC = () => {
   const [activeFase, setActiveFase] = useState(0); // Default to Fase 1 (index 0)
   // --- WEEKLY BREAKDOWN DATA ---
   const weeklyBreakdown = [
      {
         week: "FASE 1",
         title: "PELUNCURAN & KESADARAN",
         total: 44,
         composition: [
            { tier: "T0", name: "Jackpot Ultra Gold", qty: 4, label: "Emas 0.1g/0.25g" },
            { tier: "T1", name: "Premium Single Ladies", qty: 5, label: "Branded Dress" },
            { tier: "T2", name: "Premium Single Men", qty: 4, label: "Designer Shirts" },
            { tier: "T3", name: "Double Ladies Premium", qty: 9, label: "2 Items Mix" },
            { tier: "T4", name: "Double Men Combo", qty: 8, label: "2 Items Mix" },
            { tier: "T5", name: "Double Kids Set", qty: 7, label: "2 Items Mix" },
            { tier: "T6", name: "Standard Value Mix", qty: 7, label: "2 Items Mix" },
         ],
         strategy: "INISIASI FOMO",
         desc: "Bangun persepsi nilai tinggi. Banjiri lantai dengan pesan jaminan 'Anti-Zonk'.",
         color: "border-slate-800 bg-slate-50 text-slate-900"
      },
      {
         week: "FASE 2",
         title: "VALIDASI SOSIAL",
         total: 44,
         composition: [
            { tier: "T0", name: "Jackpot Ultra Gold", qty: 4, label: "Emas 0.1g/0.25g" },
            { tier: "T1", name: "Premium Single Ladies", qty: 5, label: "Branded Dress" },
            { tier: "T2", name: "Premium Single Men", qty: 4, label: "Designer Shirts" },
            { tier: "T3", name: "Double Ladies Premium", qty: 9, label: "2 Items Mix" },
            { tier: "T4", name: "Double Men Combo", qty: 7, label: "2 Items Mix" },
            { tier: "T5", name: "Double Kids Set", qty: 8, label: "2 Items Mix" },
            { tier: "T6", name: "Standard Value Mix", qty: 7, label: "2 Items Mix" },
         ],
         strategy: "SKALA PEMBUKTIAN",
         desc: "Manfaatkan pemenang awal. Ubah unboxing menjadi aset bukti sosial viral.",
         color: "border-slate-800 bg-slate-50 text-slate-900"
      },
      {
         week: "FASE 3",
         title: "AKSELERASI KECEPATAN",
         total: 44,
         composition: [
            { tier: "T0", name: "Jackpot Ultra Gold", qty: 4, label: "Emas 0.1g/0.25g" },
            { tier: "T1", name: "Premium Single Ladies", qty: 5, label: "Branded Dress" },
            { tier: "T2", name: "Premium Single Men", qty: 4, label: "Designer Shirts" },
            { tier: "T3", name: "Double Ladies Premium", qty: 9, label: "2 Items Mix" },
            { tier: "T4", name: "Double Men Combo", qty: 8, label: "2 Items Mix" },
            { tier: "T5", name: "Double Kids Set", qty: 7, label: "2 Items Mix" },
            { tier: "T6", name: "Standard Value Mix", qty: 7, label: "2 Items Mix" },
         ],
         strategy: "DORONGAN KELANGKAAN",
         desc: "Soroti peluang yang menipis. Kampanye 'Hanya Tinggal X Unit Emas'.",
         color: "border-slate-800 bg-slate-50 text-slate-900"
      },
      {
         week: "FASE 4",
         title: "PROTOKOL LIKUIDASI",
         total: 43,
         composition: [
            { tier: "T0", name: "Jackpot Ultra Gold", qty: 5, label: "Emas 0.1g/0.25g" },
            { tier: "T1", name: "Premium Single Ladies", qty: 5, label: "Branded Dress" },
            { tier: "T2", name: "Premium Single Men", qty: 3, label: "Designer Shirts" },
            { tier: "T3", name: "Double Ladies Premium", qty: 8, label: "2 Items Mix" },
            { tier: "T4", name: "Double Men Combo", qty: 7, label: "2 Items Mix" },
            { tier: "T5", name: "Double Kids Set", qty: 8, label: "2 Items Mix" },
            { tier: "T6", name: "Standard Value Mix", qty: 7, label: "2 Items Mix" },
         ],
         strategy: "PEMBAKARAN FINAL",
         desc: "Pengurangan hambatan. Ambang batas turun ke 1.0M. Habiskan stok tersisa dengan cepat.",
         color: "border-emerald-600 bg-emerald-900 text-white"
      }
   ];

   const floorScenarios = [
      {
         title: "Penemuan Profesional",
         context: "KONTEKS: MEMBANGUN KERANJANG",
         contextClass: "bg-slate-200 text-slate-800 border-slate-400",
         script: "Bunda, belanjaan Bunda saat ini sudah mendekati kuota VIP untuk program 'Mystery Box'. Jika genap di 1.5 Juta, Bunda berhak akses ke koleksi box premium kami yang isinya 5x lipat nilai tebusnya. Mau saya bantu genapkan Bun?",
         logic: "Otoritas Konsultatif. Memposisikan upsell sebagai 'Hak VIP' daripada sekadar jualan."
      },
      {
         title: "Penumpukan Nilai Tinggi",
         context: "KONTEKS: KEKOSONGAN AMBANG (1.2M - 1.4M)",
         contextClass: "bg-emerald-600 text-white shadow-lg border-emerald-400 animate-pulse",
         script: "Sayang sekali Bunda kalau berhenti di angka ini. Tinggal satu langkah lagi, Bunda bisa tebus Mystery Box senilai 500rb hanya dengan 100rb. Di dalamnya tersebar 17 keping Emas Antam asli. Mau tambah scarf ini untuk genapkan?",
         logic: "Penumpukan Nilai. Membingkai biaya tambahan kecil terhadap potensi keuntungan eksponensial (Emas)."
      }
   ];

   const posScenarios = [
      {
         title: "Ritual Kepercayaan & Keamanan",
         context: "KONTEKS: VERIFIKASI",
         contextClass: "bg-amber-500 text-slate-950 border-slate-950 shadow-md",
         script: "Selamat Bunda! Silahkan pilih satu nomor di list A4 ini. Mohon periksa segel hologram Heritage-nya ya Bun, pastikan masih utuh. Silahkan dibuka sendiri di depan saya, semoga dapat Emasnya ya!",
         logic: "Verifikasi Protokol Alpha. Mendemonstrasikan transparansi 'Nol-Kepercayaan' untuk menetralkan skeptisisme sejak awal."
      },
      {
         title: "Manajemen Kekecewaan",
         context: "KONTEKS: BUKAN PEMENANG (ZONK)",
         contextClass: "bg-rose-100 text-rose-800 border-rose-300",
         script: "Wah, emasnya belum rejeki ya Bun. Tapi lihat isinya, Bunda dapat Dress sutra seharga 480rb! Padahal tebusnya cuma 100rb. Tetap hemat 380rb lho Bun. Dipakai jalan-jalan pasti keren sekali!",
         logic: "Pembingkaian Ulang Nilai. Segera mengalihkan fokus dari 'Emas Hilang' ke 'Jaminan Keuntungan Ritel' untuk menyelamatkan mood pelanggan."
      }
   ];

   return (
      <div className="space-y-24 pb-32 font-bold italic animate-in fade-in duration-700 text-left">

         {/* 1. OPERATIONAL DEPLOYMENT MATRIX */}
         <section className="space-y-12">
            <div className="border-b-4 border-slate-950 pb-8 flex flex-col md:flex-row justify-between items-end gap-6">
               <div>
                  <h3 className="text-6xl font-serif italic text-slate-950 tracking-tighter font-black uppercase leading-none">Penyebaran Operasional</h3>
                  <p className="text-slate-400 uppercase text-[14px] tracking-[0.5em] font-black italic mt-4 italic">Linimasa Eksekusi Kampanye & Alokasi Stok</p>
               </div>
               <div className="bg-slate-950 text-white px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest italic">
                  Total Logistik: 175 Unit
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               {weeklyBreakdown.map((s, i) => (
                  <div key={i} className={`p-8 rounded-[3rem] border-4 flex flex-col justify-between h-auto relative transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${s.color}`}>
                     <div className="space-y-6">
                        <div className="flex justify-between items-center">
                           <p className="opacity-50 text-[10px] font-black uppercase tracking-[0.3em]">{s.week}</p>
                           {i === 3 && <span className="bg-white text-emerald-900 px-2 py-0.5 text-[9px] rounded font-black uppercase tracking-widest">Active</span>}
                        </div>

                        <div>
                           <h4 className="text-2xl font-black italic tracking-tighter uppercase leading-none mb-2">{s.title}</h4>
                           <p className="text-xs font-bold leading-relaxed opacity-80">{s.desc}</p>
                        </div>

                        {/* RESTORED: COMPOSITION TABLE */}
                        <div className="bg-black/5 rounded-2xl p-4 space-y-2">
                           <div className="flex justify-between items-end border-b border-black/10 pb-2 mb-2">
                              <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Total Load</span>
                              <span className="text-xl font-black italic leading-none">{s.total} Units</span>
                           </div>
                           <div className="space-y-1.5">
                              {s.composition.map((c, idx) => (
                                 <div key={idx} className="flex justify-between text-[10px] font-bold items-center">
                                    <div className="flex items-center gap-2">
                                       <span className={`w-2 h-2 rounded-full ${c.tier === 'T0' ? 'bg-amber-400 animate-pulse' : 'bg-slate-400'}`}></span>
                                       <span className="uppercase opacity-80">{c.tier}</span>
                                    </div>
                                    <span className="opacity-100">{c.qty}</span>
                                 </div>
                              ))}
                           </div>
                        </div>

                     </div>
                     <div className="mt-6 pt-6 border-t border-current/10">
                        <p className="text-[10px] font-black uppercase tracking-widest opacity-50 mb-1">Fokus Strategis</p>
                        <p className="text-sm font-black italic uppercase tracking-tight">{s.strategy}</p>
                     </div>
                  </div>
               ))}
            </div>
         </section>

         {/* 2. MASTER BOX CATALOG (WAREHOUSE REFERENCE) */}
         <section className="bg-white border-4 border-slate-950 rounded-[5rem] p-12 md:p-20 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12 opacity-5 rotate-12 pointer-events-none">
               <svg className="w-96 h-96" fill="currentColor" viewBox="0 0 24 24"><path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
            </div>
            <div className="space-y-16 relative z-10">
               <div className="text-left border-l-8 border-slate-950 pl-10">
                  <h3 className="text-6xl font-serif italic text-slate-950 tracking-tighter font-black uppercase leading-tight">KATALOG KOTAK UTAMA</h3>
                  <p className="text-slate-500 uppercase text-[11px] tracking-[0.4em] font-black italic mt-2 italic">Panduan Perakitan Detail untuk Tim Gudang</p>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {TIERS.map((tier) => (
                     <div key={tier.id} className={`p-10 rounded-[3.5rem] border-4 flex flex-col justify-between transition-all group hover:bg-slate-50 shadow-xl ${tier.id === 'T0' ? 'bg-amber-50 border-amber-500 ring-8 ring-amber-500/10' : 'bg-white border-slate-950'}`}>
                        <div className="space-y-6 text-left">
                           <div className="flex justify-between items-start">
                              <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest italic border-2 ${tier.ribbonColorClass}`}>
                                 {tier.ribbon}
                              </span>
                              <span className="text-slate-950 font-black italic text-xl">#{tier.id}</span>
                           </div>

                           <h4 className="text-2xl font-black italic tracking-tighter text-slate-950 uppercase leading-none">{tier.name}</h4>

                           <div className="flex items-end gap-2">
                              <span className="text-5xl font-black text-slate-950 italic">{tier.qty}</span>
                              <span className="text-xs uppercase text-slate-400 font-black mb-1">Total Units</span>
                           </div>

                           <p className="text-xs font-bold text-slate-500 leading-relaxed italic border-t border-slate-100 pt-4">{tier.description}</p>
                        </div>

                        <div className="mt-8 pt-8 border-t-4 border-slate-900 flex flex-col gap-2">
                           <div className="flex justify-between text-[10px] font-black uppercase italic">
                              <span className="text-slate-400">Warehouse HB:</span>
                              <span className="text-slate-950">{tier.hb}</span>
                           </div>
                           <div className="flex justify-between text-[10px] font-black uppercase italic">
                              <span className="text-slate-400">Market Value:</span>
                              <span className="text-emerald-600 font-black underline decoration-2">{tier.hj}</span>
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         {/* 3. OPERATIONAL INTERACTION PROTOCOLS */}
         <section className="space-y-16">
            <div className="text-center space-y-4">
               <h3 className="text-7xl font-serif italic text-slate-950 tracking-tighter font-black uppercase leading-none">Protokol Interaksi <br /> Operasional</h3>
               <p className="text-slate-500 uppercase text-[14px] tracking-[0.6em] font-black italic">Prosedur Operasional Standar (SOP)</p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
               {/* FRONTLINE UNIT */}
               <div className="space-y-10">
                  <div className="flex items-center gap-6 bg-slate-950 p-10 rounded-[4rem] border-4 border-slate-950 shadow-2xl text-white">
                     <div className="w-20 h-20 bg-white rounded-[2rem] flex items-center justify-center text-slate-950 shadow-inner shrink-0 border-4 border-slate-950">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" /></svg>
                     </div>
                     <div>
                        <h4 className="text-3xl font-black italic tracking-tighter text-white uppercase leading-none text-left">Unit Akuisisi Lapangan</h4>
                        <p className="text-[11px] text-emerald-400 uppercase tracking-widest font-black mt-2 text-left italic">Tujuan: Ekspansi Ukuran Keranjang</p>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 gap-8">
                     {floorScenarios.map((s, i) => (
                        <div key={i} className="bg-white border-4 border-slate-950 rounded-[3.5rem] p-12 shadow-xl hover:translate-x-4 transition-transform text-left group">
                           <div className="flex flex-col gap-6">
                              <span className={`px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border-2 italic w-fit ${s.contextClass}`}>
                                 {s.context}
                              </span>
                              <p className="text-2xl text-slate-950 leading-tight italic font-black">"{s.script}"</p>
                              <div className="pt-6 border-t-4 border-slate-100 italic">
                                 <p className="text-[10px] font-black uppercase text-slate-400 italic mb-2 tracking-widest underline decoration-2">Pemicu Psikologis:</p>
                                 <p className="text-sm text-slate-500 font-bold leading-relaxed">{s.logic}</p>
                              </div>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>

               {/* VERIFICATION UNIT */}
               <div className="space-y-10">
                  <div className="flex items-center gap-6 bg-amber-500 p-10 rounded-[4rem] border-4 border-slate-950 shadow-2xl">
                     <div className="w-20 h-20 bg-white rounded-[2rem] flex items-center justify-center text-slate-950 shadow-inner shrink-0 border-4 border-slate-950">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                     </div>
                     <div>
                        <h4 className="text-3xl font-black italic tracking-tighter text-slate-950 uppercase leading-none text-left">Unit Retensi & Verifikasi</h4>
                        <p className="text-[11px] text-amber-900 uppercase tracking-widest font-black mt-2 text-left italic">Tujuan: Integritas Merek & Kepercayaan</p>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 gap-8">
                     {posScenarios.map((s, i) => (
                        <div key={i} className={`border-4 rounded-[3.5rem] p-12 shadow-xl transition-all relative ${i === 0 ? 'bg-amber-400 border-slate-950 scale-105 z-20' : 'bg-slate-900 border-slate-800 text-white'}`}>
                           <div className="flex flex-col gap-6 text-left">
                              <span className={`px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border-2 italic w-fit ${s.contextClass}`}>
                                 {s.context}
                              </span>
                              <p className="text-2xl leading-tight italic font-black">"{s.script}"</p>
                              <div className={`pt-6 border-t-4 italic ${i === 0 ? 'border-slate-950/20' : 'border-white/10'}`}>
                                 <p className={`text-[10px] font-black uppercase italic mb-2 tracking-widest ${i === 0 ? 'text-slate-800' : 'text-slate-500'}`}>Pemicu Psikologis:</p>
                                 <p className={`text-sm font-bold leading-relaxed ${i === 0 ? 'text-slate-950' : 'text-slate-400'}`}>{s.logic}</p>
                              </div>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </section>

         {/* 4. REDEMPTION CONTROL LOG (A4) */}
         <section className="bg-white p-12 md:p-24 rounded-[5rem] border-[12px] border-slate-950 shadow-2xl font-bold italic text-center">
            <h3 className="text-6xl font-serif font-black italic tracking-tighter leading-tight mb-8 uppercase text-slate-950 underline decoration-slate-900 decoration-8 underline-offset-8">LOG KONTROL PENEBUSAN</h3>
            <p className="text-slate-500 mb-16 max-w-2xl mx-auto italic font-black text-xl leading-relaxed uppercase">
               Coret nomor segera setelah penebusan. <br />
               <span className="text-rose-600 font-black">17 Nomor</span> berisi Emas. <span className="text-slate-400">158 Nomor</span> berisi Pakaian.
            </p>

            <div className="flex items-center justify-center gap-4 mb-10 bg-rose-50 border-2 border-rose-200 p-4 rounded-2xl w-fit mx-auto">
               <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
               <p className="text-rose-600 text-[10px] font-black uppercase tracking-widest">Kepatuhan terhadap "Protokol Bravo: Rantai Pengawasan" adalah wajib.</p>
            </div>

            <div className="grid grid-cols-10 gap-3 p-10 bg-slate-50 border-4 border-slate-200 rounded-[4rem] shadow-inner max-w-5xl mx-auto">
               {Array.from({ length: 40 }).map((_, i) => (
                  <div key={i} className={`h-16 flex items-center justify-center rounded-2xl border-4 text-lg font-black italic transition-all ${[3, 7, 12, 18, 22, 25, 31, 38].includes(i + 1) ? 'bg-rose-500 border-rose-600 text-white line-through opacity-40' : 'bg-white border-slate-300 text-slate-950 hover:bg-emerald-100 hover:border-emerald-500 hover:scale-110 cursor-pointer shadow-md'}`}>
                     {i + 1}
                  </div>
               ))}
               <div className="col-span-10 py-8 text-slate-400 text-sm uppercase tracking-[1em] font-black italic">URUTAN 041 — 175 BERLANJUT DI LEMBAR TERLAMPIR...</div>
            </div>
         </section>

      </div>
   );
};

export default BlueprintView;
