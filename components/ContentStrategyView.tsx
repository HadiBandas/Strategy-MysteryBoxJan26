import React, { useState } from 'react';

interface BananaAIPrompts {
    hero: string;
    product: string;
    lifestyle: string;
    cta: string;
}

interface PlacementStrategy {
    title: string;
    dimensions: string;
    type: string;
    // Brief Detail - CONCISE
    audience: string;
    location: string;
    goal: string;
    tone: string;
    // Content
    headline: string;
    subheadline: string;
    cta: string;
    visualNote: string;
    // Banana AI Prompts
    prompts: BananaAIPrompts;
}

const strategies: PlacementStrategy[] = [
    {
        title: 'Standing Poster',
        dimensions: '48.5cm x 68.5cm',
        type: 'Portrait',
        // Brief Detail
        audience: 'Wanita 25-45 tahun, pemburu value branded fashion',
        location: 'Entrance, koridor utama, dekat eskalator',
        goal: 'Stop traffic dalam 3 detik, pancing rasa penasaran',
        tone: 'Eksklusif, misterius, premium',
        // Content
        headline: 'BLIND DATE — MYSTERY BOX',
        subheadline: 'Beli minimal Rp 1.500.000 — Tambah Mystery Box Rp 100.000',
        cta: 'Dapatkan Sekarang • Stok Terbatas',
        visualNote: 'Black box terbuka dengan Golden Ticket, emas, fashion items. Background beige gradient dengan gold confetti.',
        // Banana AI Prompts
        prompts: {
            hero: 'Premium retail promotional poster, elegant black matte gift box with lid open at 45 degree angle, inside visible: golden Lucky Golden Ticket with Heritage logo, small gold bar, folded burgundy t-shirt with price tag Rp 100.000 ribbon, dark blue denim jeans folded neatly, box sitting on beige marble pedestal, warm cream gradient background, golden confetti particles floating, soft studio lighting, luxury fashion outlet aesthetic, commercial advertisement photography, 8k resolution, portrait orientation',
            product: 'Product flat lay photography, open black premium gift box top-down view, Heritage logo embossed on lid, inside contents arranged beautifully: golden Lucky Golden Ticket certificate, 0.5 gram gold bar in case, premium folded clothing items, warm beige fabric background, soft diffused lighting, e-commerce product photography style, clean minimal composition, 4k quality',
            lifestyle: 'Lifestyle photography at fashion retail store, Indonesian woman customer mid-30s elegant casual style, receiving black mystery box from friendly cashier, genuine curious excited expression, bright modern outlet store interior, soft natural lighting, authentic retail moment, commercial lifestyle photography, warm color grading',
            cta: 'Retail promotional banner design, dark emerald green gradient background, bold white text "Dapatkan Sekarang • Stok Terbatas", QR code on right side, disclaimer text below: No Refund • No Exchange • Syarat & Ketentuan berlaku, clean professional signage style, white and gold accents'
        }
    },
    {
        title: 'Poster Lift',
        dimensions: '57.5cm x 40cm',
        type: 'Portrait',
        // Brief Detail
        audience: 'Transit passengers, captive 15-45 detik',
        location: 'Interior lift, eye-level 150cm',
        goal: 'Edukasi value proposition singkat',
        tone: 'Informatif, persuasif, FOMO',
        // Content
        headline: 'BELANJA PINTAR, BONUS KEJUTAN',
        subheadline: 'Belanja Rp 1.5jt, tebus Mystery Box hanya Rp 100rb. Isi dijamin senilai Rp 500rb++',
        cta: 'Tanya Kasir Lantai Dasar',
        visualNote: 'Focus pada value equation. Box tertutup dengan ribbon Rp 100.000. Text readable dari 50cm.',
        // Banana AI Prompts
        prompts: {
            hero: 'Elevator poster design, centered black premium gift box sealed with burgundy ribbon, price tag showing Rp 100.000, soft beige cream background, Heritage Factory Outlet logo top center, minimal clean layout with text space, warm ambient lighting effect, professional retail signage aesthetic, portrait format, 4k resolution',
            product: 'Close-up product shot, sealed black mystery box with Heritage embossed logo, burgundy silk ribbon wrapped elegantly, small gold accent price tag Rp 100.000, sitting on cream colored surface, soft shadow beneath, commercial product photography, clean white gradient background, sharp focus, premium packaging emphasis',
            lifestyle: 'Happy Indonesian couple at mall elevator, woman holding black Heritage mystery box proudly, man looking curious and interested, casual smart fashion style, mall interior background blurred, natural candid moment, warm lighting, lifestyle commercial photography, aspirational imagery',
            cta: 'Directional badge design, rounded rectangle shape, text "Tanya Kasir • Lantai Dasar" with subtle pointing hand icon, dark emerald green background, white bold typography, gold thin border, glass effect, compact elevator-appropriate size, digital render'
        }
    },
    {
        title: 'Hanging Poster',
        dimensions: '81.5cm x 53.5cm',
        type: 'Portrait',
        // Brief Detail
        audience: 'Pengunjung dari kejauhan 5-15 meter',
        location: 'Digantung di ceiling atrium, koridor',
        goal: 'Visibilitas tinggi, arahkan traffic',
        tone: 'Bold, commanding, curiosity-driving',
        // Content
        headline: 'MYSTERY BOX HERITAGE',
        subheadline: '17 Emas Antam Tersembunyi',
        cta: '→ AREA KASIR UTAMA',
        visualNote: 'Warna kontras tinggi, headline sangat besar. Readable dari 10+ meter.',
        // Banana AI Prompts
        prompts: {
            hero: 'Bold promotional hanging banner design, large black mystery box with dramatic golden spotlight from above, rays of light emanating outward, number "17" displayed prominently with gold bars icons, deep black and gold color scheme on cream background, high contrast for distance viewing, large scale retail signage aesthetic, text placeholder at top, 4k portrait orientation',
            product: 'Dramatic hero shot, black Heritage mystery box with lid slightly lifted, golden glow emanating from inside, 17 small gold bar symbols floating around in circle, theatrical lighting creating mystery effect, dark background with gold accent lighting, luxury reveal moment, commercial key visual style',
            lifestyle: 'Wide angle retail scene, shoppers walking toward Heritage Mystery Box area following golden floor lighting, excitement on faces, family with shopping bags, mall atrium environment, warm inviting atmosphere, storytelling commercial photography, movement captured',
            cta: 'Large wayfinding arrow design, bold text "AREA KASIR UTAMA" with prominent right arrow, high visibility gold on dark green gradient, reflective metallic finish effect, designed for long distance viewing, clean geometric shape, professional retail navigation signage'
        }
    },
    {
        title: 'Visual Roll Banner',
        dimensions: '60cm x 160cm',
        type: 'Portrait',
        // Brief Detail
        audience: 'High-intent visitor di area promosi',
        location: 'Entrance zona Mystery Box, dekat kasir',
        goal: 'Jelaskan mekanisme dalam 3 langkah',
        tone: 'Informatif, terstruktur, encouraging',
        // Content
        headline: 'CARA MAIN',
        subheadline: '1. Belanja Min. Rp 1.5jt  →  2. Tebus Box Rp 100rb  →  3. Buka & Menangkan!',
        cta: 'No Refund • No Exchange • S&K Berlaku',
        visualNote: 'Step-by-step dengan icon. Hierarki vertikal dari atas ke bawah.',
        // Banana AI Prompts
        prompts: {
            hero: 'Vertical roll-up banner design, step by step infographic layout: top section shows Heritage logo and headline, middle shows 3 numbered steps with icons (shopping bag, box, gift reveal), bottom shows call to action, warm beige gradient background, clean modern layout, professional retail banner aesthetic, portrait 60x160cm ratio, 4k resolution',
            product: 'Three panel product sequence, Panel 1: shopping bags with Rp 1.500.000 label, Panel 2: sealed black mystery box with Rp 100.000 tag, Panel 3: opened box with golden ticket and fashion items visible, white background, instructional photography style, clean commercial visuals, educational product demonstration',
            lifestyle: 'Photo sequence composite, Frame 1: customer shopping with basket, Frame 2: paying at cashier receiving box, Frame 3: opening box revealing golden ticket with surprise expression, Indonesian female customer mid-30s, bright retail environment, authentic journey photography, step-by-step narrative',
            cta: 'Disclaimer footer banner design, text "No Refund • No Exchange • Syarat & Ketentuan berlaku", subtle dark gray on light cream, small professional legal text styling, Heritage logo watermark faded in background, clean minimal design, appropriate for promotional material compliance'
        }
    },
    {
        title: 'Visual POP Counter',
        dimensions: 'A4',
        type: 'Portrait & Landscape',
        // Brief Detail
        audience: 'Customer di kasir, siap bayar',
        location: 'Meja kasir, tent card, area packing',
        goal: 'Last-minute add-on, impulse trigger',
        tone: 'Persuasif halus, friendly, helpful',
        // Content
        headline: 'SUDAH DAPAT BOX-NYA?',
        subheadline: 'Nilai isi dijamin min. Rp 500rb. Peluang dapat Emas 1:10!',
        cta: 'Tanya Kasir Sekarang',
        visualNote: 'Close-up box. Compact, eye-catching. Scannable dalam 2 detik.',
        // Banana AI Prompts
        prompts: {
            hero: 'A4 point of purchase counter display design, black Heritage mystery box prominently featured, golden ticket peeking out, price tag Rp 100.000 clearly visible, speech bubble style text area, warm cream background, compact informative layout, eye-catching retail POP material, tent card appropriate design, 4k quality',
            product: 'Ultra close-up product detail shot, Heritage mystery box partially open, golden Lucky Golden Ticket visible inside, gold bar glimpse, premium box texture and embossed logo detail, macro photography style, luxury packaging emphasis, tactile quality visible, commercial detail photography',
            lifestyle: 'Cashier counter scene, friendly female cashier presenting mystery box to curious Indonesian family customer, box positioned on counter at eye level, warm helpful interaction, bright modern retail lighting, authentic point of sale moment, commercial retail photography',
            cta: 'Friendly action prompt badge, text "Tanya Kasir Sekarang" with small chat icon, emerald green pill-shaped button style, gold sparkle accent, approachable non-aggressive design, point of purchase appropriate, clean vector render with subtle glow effect'
        }
    },
    {
        title: 'TV Display',
        dimensions: '1920 x 1080',
        type: 'Landscape (16:9)',
        // Brief Detail
        audience: 'Semua pengunjung dalam jangkauan TV',
        location: 'Digital signage, TV di area toko/mall',
        goal: 'Build hype, create buzz, FOMO via motion',
        tone: 'Dynamic, exciting, social proof',
        // Content
        headline: 'SIAPA BERIKUTNYA?',
        subheadline: '17 Golden Ticket tersebar. Sudah X yang beruntung!',
        cta: '#BlindDateMysteryBox',
        visualNote: 'Motion graphic ready. Show unboxing reactions. Loop animation 10-15 detik.',
        // Banana AI Prompts
        prompts: {
            hero: 'TV screen digital signage keyframe, dynamic composition showing black mystery box center with golden particle explosion effect, winner counter "12/17 CLAIMED" displayed, Heritage logo top corner, warm beige and gold cinematic color grading, motion blur suggesting animation, broadcast quality graphics, 1920x1080 landscape, video thumbnail style',
            product: 'Motion graphics still frame, mystery box lid flying open dramatically, golden ticket emerging with sparkle trail, fashion items floating upward (shirts, jeans), celebratory confetti burst, dark background with gold rim lighting, dynamic advertising visual, 16:9 format, video production quality',
            lifestyle: 'Video testimonial thumbnail, compilation style split screen showing 4 different happy Indonesian customers holding golden tickets, genuine excited expressions, each in different Heritage store locations, celebrate moment captures, social proof imagery, broadcast commercial quality, 16:9 widescreen',
            cta: 'Social media hashtag graphic, "#BlindDateMysteryBox" in trendy bold typography, gold gradient text effect, dark emerald background, floating gold confetti, Instagram-worthy aesthetic, shareable promotional graphic, young contemporary design style, 16:9 format'
        }
    },
    {
        title: 'Roll Banner Lebar',
        dimensions: '60cm x 160cm',
        type: 'Portrait',
        // Brief Detail
        audience: 'Pengunjung memasuki zona khusus',
        location: 'Gateway zona Mystery Box, area display',
        goal: 'Create sense of exclusive zone entry',
        tone: 'Atmospheric, prestigious, welcoming VIP',
        // Content
        headline: 'ZONA MYSTERY BOX',
        subheadline: 'Area Eksklusif Pelanggan Heritage',
        cta: 'Selamat Datang →',
        visualNote: 'Branding dominan. Gateway feel. Premium zone ambiance.',
        // Banana AI Prompts
        prompts: {
            hero: 'Premium zone entrance banner design, large Heritage logo at top, "ZONA MYSTERY BOX" headline in elegant serif font, rich dark emerald and gold color scheme, decorative border elements suggesting VIP entrance, subtle luxury texture background, atmospheric gradient, professional retail zone signage, tall vertical format 60x160cm, 4k resolution',
            product: 'Artistic display arrangement, multiple Heritage mystery boxes arranged like museum exhibition on black pedestals of varying heights, dramatic spotlighting from above creating golden halos, premium showcase aesthetic, boutique display style, dark atmospheric background, luxury brand presentation',
            lifestyle: 'Atmospheric retail environment photo, elegant entrance to mystery box zone area with rope barriers in gold, warm golden ambient lighting, premium fashion retail interior, VIP area aesthetic, aspirational shopping experience, editorial commercial photography, sophisticated mood',
            cta: 'Elegant welcome badge design, text "Selamat Datang" with subtle right arrow, muted gold on dark green, ornate but minimal border detail, brass engraved quality appearance, premium brand zone entrance appropriate, sophisticated understated luxury design'
        }
    }
];

const ContentStrategyView: React.FC = () => {
    const [expandedCard, setExpandedCard] = useState<number | null>(null);
    const [copiedPrompt, setCopiedPrompt] = useState<string | null>(null);

    const handleCopyPrompt = (promptKey: string, promptValue: string) => {
        navigator.clipboard.writeText(promptValue);
        setCopiedPrompt(promptKey);
        setTimeout(() => setCopiedPrompt(null), 2000);
    };

    const toggleExpand = (index: number) => {
        setExpandedCard(expandedCard === index ? null : index);
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">

            {/* Header Section */}
            <div className="bg-gradient-to-r from-amber-50 to-white p-6 rounded-2xl border border-amber-200 shadow-lg">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                            Content Strategy <span className="text-amber-600">— Visual Brief</span>
                        </h2>
                        <p className="text-slate-500 text-sm mt-1">
                            7 Placements • 28 AI Prompts • Copy-Ready
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <span className="px-3 py-1.5 bg-amber-100 text-amber-700 text-xs font-bold rounded-lg">Heritage Style</span>
                        <span className="px-3 py-1.5 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-lg">Beige + Gold</span>
                    </div>
                </div>
            </div>

            {/* Strategy Cards */}
            <div className="space-y-4">
                {strategies.map((item, index) => {
                    const isExpanded = expandedCard === index;

                    return (
                        <div
                            key={index}
                            className={`bg-white rounded-2xl border shadow-md transition-all duration-300 overflow-hidden
                                ${isExpanded ? 'border-amber-400 ring-2 ring-amber-100' : 'border-slate-200 hover:border-slate-300'}`}
                        >
                            {/* Card Header */}
                            <div
                                onClick={() => toggleExpand(index)}
                                className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-50/50"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-sm">
                                        {index + 1}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900">{item.title}</h3>
                                        <p className="text-xs text-slate-400">{item.dimensions} • {item.type}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-xs font-medium text-slate-500 hidden sm:block">{item.goal}</span>
                                    <div className={`p-1.5 rounded-lg ${isExpanded ? 'bg-amber-100 rotate-180' : 'bg-slate-100'} transition-all`}>
                                        <svg className={`w-4 h-4 ${isExpanded ? 'text-amber-600' : 'text-slate-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            {/* Expanded Content */}
                            {isExpanded && (
                                <div className="border-t border-slate-100 animate-in slide-in-from-top-2 duration-300">

                                    {/* Brief + Copy Row */}
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4 bg-slate-50/50">

                                        {/* Brief Detail - Compact */}
                                        <div className="space-y-2">
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Brief</p>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div className="p-2 bg-white rounded-lg border border-slate-100">
                                                    <span className="text-[10px] text-slate-400 block">Audience</span>
                                                    <span className="text-slate-700 text-xs">{item.audience}</span>
                                                </div>
                                                <div className="p-2 bg-white rounded-lg border border-slate-100">
                                                    <span className="text-[10px] text-slate-400 block">Lokasi</span>
                                                    <span className="text-slate-700 text-xs">{item.location}</span>
                                                </div>
                                                <div className="p-2 bg-white rounded-lg border border-slate-100">
                                                    <span className="text-[10px] text-slate-400 block">Goal</span>
                                                    <span className="text-slate-700 text-xs">{item.goal}</span>
                                                </div>
                                                <div className="p-2 bg-white rounded-lg border border-slate-100">
                                                    <span className="text-[10px] text-slate-400 block">Tone</span>
                                                    <span className="text-slate-700 text-xs">{item.tone}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Copywriting - Compact */}
                                        <div className="space-y-2">
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Copywriting</p>
                                            <div className="p-3 bg-slate-900 rounded-xl text-white">
                                                <p className="font-black text-lg leading-tight">{item.headline}</p>
                                                <p className="text-slate-300 text-sm mt-1">{item.subheadline}</p>
                                            </div>
                                            <div className="flex gap-2">
                                                <span className="flex-1 px-3 py-2 bg-emerald-600 text-white text-xs font-bold rounded-lg text-center">{item.cta}</span>
                                            </div>
                                            <p className="text-[10px] text-slate-400 italic">{item.visualNote}</p>
                                        </div>
                                    </div>

                                    {/* Banana AI Prompts */}
                                    <div className="p-4 bg-amber-50/50 border-t border-amber-100">
                                        <div className="flex items-center gap-2 mb-3">
                                            <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider">🎨 Banana AI Prompts</span>
                                            <span className="text-[9px] text-slate-400">Click to copy</span>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                                            {Object.entries(item.prompts).map(([key, value]) => (
                                                <div
                                                    key={key}
                                                    onClick={() => handleCopyPrompt(`${index}-${key}`, value)}
                                                    className={`p-3 rounded-xl border cursor-pointer transition-all hover:scale-[1.02] group/prompt
                                                        ${copiedPrompt === `${index}-${key}`
                                                            ? 'bg-emerald-100 border-emerald-400'
                                                            : 'bg-white border-amber-200 hover:border-amber-400'}`}
                                                >
                                                    <div className="flex items-center justify-between mb-1">
                                                        <span className="text-[10px] font-bold text-amber-700 uppercase">
                                                            {key === 'hero' && '🖼️ Hero'}
                                                            {key === 'product' && '📦 Product'}
                                                            {key === 'lifestyle' && '👥 Lifestyle'}
                                                            {key === 'cta' && '🔘 CTA'}
                                                        </span>
                                                        {copiedPrompt === `${index}-${key}` ? (
                                                            <span className="text-[9px] text-emerald-600 font-bold">✓ Copied</span>
                                                        ) : (
                                                            <svg className="w-3 h-3 text-slate-300 group-hover/prompt:text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                                            </svg>
                                                        )}
                                                    </div>
                                                    <p className="text-[10px] text-slate-500 leading-relaxed line-clamp-3">{value}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Footer */}
            <div className="text-center py-4">
                <p className="text-[10px] text-slate-400 uppercase tracking-widest">
                    Heritage Factory Outlet • Blind Date Mystery Box 2026
                </p>
            </div>
        </div>
    );
};

export default ContentStrategyView;
