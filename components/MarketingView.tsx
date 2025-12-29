
import React, { useState } from 'react';

const MarketingView: React.FC = () => {
   const [activeWeek, setActiveWeek] = useState(4);

   const IconUrgent = () => (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
   );

   const WEEKLY_CONTENT = {
      1: {
         phase: "Fase 1: Peluncuran & Kesadaran",
         theme: "Persepsi Nilai Tinggi",
         color: "bg-emerald-600",
         heroTitle: "Jaminan Nilai <br/> <span class='text-slate-950'>Diaktifkan</span>",
         heroDesc: "\"Bangun kepercayaan. Fokus pada narasi 'Anti-Zonk'. Pelanggan harus paham bahwa skenario terburuk (isi minimal) pun nilainya 500rb.\"",
         strategyTitle: "Pembangun Kepercayaan",
         strategyScript: "\"Bukan sekadar janji. Garansi nilai barang minimal 500rb atau uang kembali! Hanya di Heritage Mystery Box.\"",
         logisticsTitle: "Kontrol Kualitas",
         logisticsScript: "\"Pastikan semua kotak Non-Jackpot tetap terlihat premium & berbobot. Jangan ada kotak yang terasa kosong.\"",
         rules: [
            { id: 1, text: "Dilarang Ulasan Palsu. Semua testimoni wajib organik." },
            { id: 2, text: "Pajang Emas 1 Gram dengan jelas di meja kasir sebagai 'Hadiah Utama'." },
            { id: 3, text: "Fokus skrip staf: 'Ini bukan judi, ini belanja pintar'." }
         ],
         mantra: "Kepercayaan adalah \n Mata Uang."
      },
      2: {
         phase: "Fase 2: Validasi",
         theme: "Bukti Sosial",
         color: "bg-blue-600",
         heroTitle: "Validasi <br/> <span class='text-slate-950'>Pemenang</span>",
         heroDesc: "\"Buktikan emas itu nyata. Setiap pemenang adalah aset pemasaran berjalan. Dokumentasi adalah kunci minggu ini.\"",
         strategyTitle: "Dokumentasi Viral",
         strategyScript: "\"Selamat Kak! Boleh minta foto sebentar untuk 'Dinding Pemenang' Heritage?\"",
         logisticsTitle: "Distribusi Hadiah",
         logisticsScript: "\"Keluarkan 30% stok Jackpot (Emas 0.1g - 0.5g) minggu ini secara acak.\"",
         rules: [
            { id: 1, text: "Unggah foto pemenang dalam 5 menit setelah unboxing." },
            { id: 2, text: "Tag IG pelanggan (dengan izin) untuk potensi repost." },
            { id: 3, text: "Buat video 'Kompilasi FOMO' untuk iklan akhir pekan." }
         ],
         mantra: "Pemenang Nyata, \n Emas Asli."
      },
      3: {
         phase: "Fase 3: Akselerasi",
         theme: "Akselerasi Volume",
         color: "bg-purple-600",
         heroTitle: "Lonjakan <br/> <span class='text-slate-950'>Trafik</span>",
         heroDesc: "\"Naikkan tensi. Unit Jackpot makin sedikit, kesempatan makin tipis. Mainkan psikologi 'Takut Kehabisan' (FOMO).\"",
         strategyTitle: "Penghitung Mundur",
         strategyScript: "\"Info pembaruan Kak: Sisa 7 Emas lagi per jam 2 siang ini. Besok belum tentu ada.\"",
         logisticsTitle: "Rotasi Stok",
         logisticsScript: "\"Pastikan pajangan selalu penuh. Setiap ada yang laku, langsung isi ulang 5 kotak baru.\"",
         rules: [
            { id: 1, text: "Perbarui papan 'Sisa Emas' setiap 2 jam." },
            { id: 2, text: "Upsell Kasir: 'Sekalian 2 kotak Kak? Peluang ganda.'." },
            { id: 3, text: "Flash sale 'Happy Hour' jika trafik di bawah 50 orang." }
         ],
         mantra: "Kecepatan adalah \n Segalanya."
      },
      4: {
         phase: "Fase 4: Izin Terakhir",
         theme: "Kelangkaan & Likuidasi",
         color: "bg-rose-600",
         heroTitle: "Mode Likuidasi <br/> <span class='text-slate-950'>Aktif!</span>",
         heroDesc: "\"Saatnya beralih ke Rencana B. Turunkan hambatan, naikkan gairah. 1 Juta sudah bisa tebus Kotak Misteri senilai 500rb!\"",
         strategyTitle: "Inisiatif Strategis",
         strategyScript: "\"Bunda, kabar gembira! Spesial Minggu Terakhir, belanja 1jt aja udah dapet kupon tebus Box. Cuma 150rb aja!\"",
         logisticsTitle: "Arahan Logistik",
         logisticsScript: "\"Pastikan sisa 'Kotak Emas' didistribusikan secara acak hari demi hari agar tidak habis di satu hari.\"",
         rules: [
            { id: 1, text: "Syarat Cross-Sell: Kasir wajib menawarkan item 'Pilihan Menit Terakhir'." },
            { id: 2, text: "Validasi Sosial: Setiap ada yang dapat emas, WAJIB dipost 5 menit." },
            { id: 3, text: "Pembakaran Inventori: Jika tgl 28 stok > 20, turunkan ambang batas ke 750rb." }
         ],
         mantra: "Arus Kas Cepat \n Di Atas Stok Statis."
      }
   };

   // @ts-ignore
   const currentContent = WEEKLY_CONTENT[activeWeek];

   return (
      <div className="space-y-8 md:space-y-12 pb-20 font-bold italic text-left animate-in fade-in duration-500">
         {/* STRATEGIC ROADMAP VISUALIZATION */}
         <section className="bg-slate-950 rounded-2xl md:rounded-[3rem] p-4 md:p-10 border-b-2 md:border-b-4 border-slate-900 mb-4 md:mb-8 text-white transition-all">
            <div className="flex flex-col gap-4 md:gap-8">
               <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                  <div>
                     <p className="text-[9px] md:text-[10px] font-black uppercase text-slate-500 tracking-wide md:tracking-[0.3em] mb-1 md:mb-2">Lini Masa Kampanye</p>
                     <h2 className="text-xl md:text-3xl font-black italic tracking-tighter text-white">Minggu 1-4: Peta Jalan</h2>
                  </div>
                  <div className="hidden md:block text-right">
                     <p className="text-[10px] font-black uppercase text-rose-500 tracking-[0.3em] mb-1">Mode Interaktif</p>
                     <p className="text-xl font-black italic tracking-tighter">Pilih Fase</p>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
                  {[
                     { id: 1, title: "Persepsi Nilai Tinggi", hypo: "Hipotesis: Menampilkan nilai 500rb menciptakan jangkar keinginan awal.", status: "completed" },
                     { id: 2, title: "Bukti Sosial", hypo: "Hipotesis: Pemenang awal memvalidasi klaim 'Emas Asli' kepada skeptis.", status: "completed" },
                     { id: 3, title: "Akselerasi Volume", hypo: "Hipotesis: FOMO muncul saat unit jackpot berkurang.", status: "completed" },
                     { id: 4, title: "Kelangkaan & Likuidasi", hypo: "Hipotesis: Hambatan rendah + urgensi tinggi = Pembersihan impulsif massal.", status: "active" }
                  ].map((week) => (
                     <div
                        key={week.id}
                        onClick={() => setActiveWeek(week.id)}
                        className={`p-6 rounded-3xl border-2 cursor-pointer transition-all duration-300 relative overflow-hidden group
                           ${activeWeek === week.id
                              ? 'bg-slate-800 border-white text-white shadow-2xl scale-[1.02]'
                              : 'bg-slate-900/50 border-slate-800 text-slate-500 hover:bg-slate-900 hover:border-slate-700'
                           }
                        `}
                     >
                        {activeWeek === week.id && (
                           <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 blur-2xl -mr-10 -mt-10"></div>
                        )}
                        <div className="flex justify-between items-start mb-4 relative z-10">
                           <span className="text-[10px] font-black uppercase tracking-widest">Week {week.id}</span>
                           <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors
                              ${activeWeek === week.id ? 'bg-white text-slate-950' : 'bg-slate-800 text-slate-600'}
                           `}>
                              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                           </div>
                        </div>
                        <p className={`text-lg font-black italic tracking-tighter mb-2 relative z-10 ${activeWeek === week.id ? 'text-white' : 'text-slate-400'}`}>{week.title}</p>
                        <p className={`text-[10px] font-bold leading-tight relative z-10 ${activeWeek === week.id ? 'text-slate-300' : 'text-slate-600'}`}>{week.hypo}</p>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         {/* DYNAMIC HERO SECTION */}
         <section className={`${currentContent.color} rounded-[4rem] p-12 md:p-20 text-white shadow-2xl relative overflow-hidden transition-colors duration-500`}>
            <div className="absolute top-0 right-0 p-12 opacity-10 animate-pulse">
               <svg className="w-96 h-96" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
            </div>
            <div className="relative z-10 space-y-8 animate-in slide-in-from-bottom-4 duration-500 key={activeWeek}">
               <span className="bg-slate-950 text-white px-6 py-2 rounded-full text-[12px] font-black uppercase tracking-widest italic border-2 border-white/20">
                  {currentContent.phase}
               </span>
               <h3 className="text-7xl font-serif italic font-black tracking-tighter leading-tight" dangerouslySetInnerHTML={{ __html: currentContent.heroTitle }}></h3>
               <p className="text-xl font-bold italic text-white/90 leading-relaxed max-w-2xl">
                  {currentContent.heroDesc}
               </p>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                  <div className="p-8 bg-slate-950 rounded-[3rem] border-2 border-white/10 shadow-xl">
                     <h4 className="text-white/50 font-black uppercase text-xs tracking-[0.3em] mb-4 italic">{currentContent.strategyTitle}</h4>
                     <p className="text-2xl font-black italic tracking-tighter mb-4 text-white">{currentContent.strategyScript}</p>
                  </div>
                  <div className="p-8 bg-white text-slate-950 rounded-[3rem] border-4 border-slate-950 shadow-xl">
                     <h4 className="text-slate-400 font-black uppercase text-xs tracking-[0.3em] mb-4 italic">{currentContent.logisticsTitle}</h4>
                     <p className="text-2xl font-black italic tracking-tighter mb-4">{currentContent.logisticsScript}</p>
                  </div>
               </div>
            </div>
         </section>

         {/* PLAN B ITEMIZATION - ONLY FOR WEEK 4 */}
         {activeWeek === 4 && (
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 animate-in fade-in zoom-in duration-500">
               {[
                  { title: 'Ambang Baru', val: '1.0M', desc: 'Menarik Segmen Menengah' },
                  { title: 'Biaya Baru', val: '150k', desc: 'Menutup Biaya Paket Mahal' },
                  { title: 'Peluang Emas', val: '1:10', desc: 'Probabilitas Lebih Tinggi' },
                  { title: 'Likuidasi', val: 'Cepat', desc: 'Tidak Ada Stok Mati Tersisa' }
               ].map((item, i) => (
                  <div key={i} className="bg-white p-10 rounded-[4rem] border-4 border-slate-950 shadow-xl text-center hover:scale-[1.02] transition-transform duration-300">
                     <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest italic mb-2">{item.title}</p>
                     <p className="text-4xl font-black text-slate-950 italic tracking-tighter mb-4">{item.val}</p>
                     <p className="text-[11px] font-black text-rose-500 uppercase italic tracking-tighter">{item.desc}</p>
                  </div>
               ))}
            </section>
         )}

         {/* DYNAMIC RULES */}
         <section className="bg-slate-950 p-12 md:p-20 rounded-[4rem] shadow-2xl border-4 border-slate-900 transition-all duration-500">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
               <div className="flex-1 space-y-8 text-white">
                  <h3 className="text-4xl font-serif font-black italic tracking-tighter leading-tight">Rules of Engagement <br /> <span className="text-white/50">{currentContent.theme}</span></h3>
                  <div className="space-y-6">
                     {currentContent.rules.map((rule, idx) => (
                        <div key={idx} className="flex gap-6 items-start">
                           <div className={`w-12 h-12 ${activeWeek === 4 ? 'bg-rose-500' : 'bg-emerald-500'} text-white rounded-2xl flex items-center justify-center shrink-0 font-black italic shadow-lg`}>{rule.id}</div>
                           <p className="text-lg font-bold italic leading-tight text-slate-300">
                              <strong>Rule #{rule.id}:</strong> {rule.text}
                           </p>
                        </div>
                     ))}
                  </div>
               </div>
               <div className="w-full lg:max-w-md bg-white p-12 rounded-[4rem] border-8 border-slate-900 shadow-2xl text-center italic">
                  <IconUrgent />
                  <h4 className="text-2xl font-black uppercase tracking-tighter mt-6 mb-4 italic">Phase Mantra</h4>
                  <p className="text-3xl font-serif font-black italic text-slate-950 leading-tight whitespace-pre-line">{currentContent.mantra}</p>
                  <p className="mt-8 text-xs font-black text-slate-400 uppercase tracking-widest italic">Marketing x Warehouse Sync 2026</p>
               </div>
            </div>
         </section>
      </div>
   );
};

export default MarketingView;
