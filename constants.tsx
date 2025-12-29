
import { BoxTier, BoxItem } from './types';

export const BASELINE_JAN_25 = [
  { segment: '0-500', transactions: 8657, omzet: 1979421155, status: 'Mass' },
  { segment: '500-750', transactions: 1656, omzet: 1017297490, status: 'Mass' },
  { segment: '750-1JT', transactions: 856, omzet: 733713840, status: 'The Gap' },
  { segment: '1JT-1.5JT', transactions: 1104, omzet: 1317172990, status: 'The Gap' },
  { segment: '1.5JT-2JT', transactions: 447, omzet: 765381710, status: 'The VIP' },
  { segment: '2JT++', transactions: 437, omzet: 1298331150, status: 'The VIP' },
];

export const TOTAL_JAN_25 = {
  transactions: 13157,
  omzet: 7111318335
};

export const TIERS: BoxTier[] = [
  { id: 'T0', name: 'Ultra Gold Jackpot', qty: 17, hb: '174k - 179k', hj: '499k - 509k', ribbon: 'Gold + Black Double', ribbonColorClass: 'bg-gradient-to-r from-yellow-600 to-black text-white', description: 'Contains Gold (2x 0.25g or 15x 0.1g Antam/Lotus).' },
  { id: 'T1', name: 'Premium Single Ladies', qty: 20, hb: '75k - 100k', hj: '199k - 249k', ribbon: 'Silver', ribbonColorClass: 'bg-slate-300 text-slate-800', description: 'G-Loft Series & Premium Designer Dresses.' },
  { id: 'T2', name: 'Premium Single Men', qty: 15, hb: '75k - 93k', hj: '200k - 280k', ribbon: 'Silver', ribbonColorClass: 'bg-slate-300 text-slate-800', description: 'Emporio Armani, USPA, & Haggar Twill.' },
  { id: 'T3', name: 'Double Ladies Premium Pair', qty: 35, hb: '109k - 115k', hj: '289k - 349k', ribbon: 'Brown', ribbonColorClass: 'bg-amber-800 text-white', description: 'Jeans/Blouse + Basic Top combinations.' },
  { id: 'T4', name: 'Double Men Combo', qty: 30, hb: '86k - 101k', hj: '259k - 289k', ribbon: 'Brown', ribbonColorClass: 'bg-amber-800 text-white', description: 'Shirt + T-Shirt or Branded Duo.' },
  { id: 'T5', name: 'Double Kids Complete Set', qty: 30, hb: '71k - 106k', hj: '199k - 239k', ribbon: 'Cream', ribbonColorClass: 'bg-orange-100 text-orange-800', description: 'Gap, H&M, Old Navy complete outfits.' },
  { id: 'T6', name: 'Standard Double Value Mix', qty: 28, hb: '75k - 100k', hj: '200k - 300k', ribbon: 'Cream', ribbonColorClass: 'bg-orange-100 text-orange-800', description: 'Solid value across all departments.' }
];

export const ALL_BOX_ITEMS: BoxItem[] = [
  // === TIER 0: ULTRA GOLD (17 BOXES) ===
  // 2 units 0.25g
  ...Array(2).fill(null).map((_, i) => ({
    no: `UL-025-${String(i+1).padStart(2, '0')}`, tierId: 'T0', sku1: '443854404203', name1: 'CPD GUESS (JACKPOT 0.25g)', hb1: 90000, hj1: 279500, sku2: '427425405785', name2: 'PSD USPA BORDIR', hb2: 89000, hj2: 229500, totalHb: 179000, totalHj: 509000, location: 'SAFE-01'
  })),
  // 15 units 0.1g
  ...Array(15).fill(null).map((_, i) => ({
    no: `UL-010-${String(i+1).padStart(2, '0')}`, tierId: 'T0', sku1: '346905304845', name1: 'CPW DNM (JACKPOT 0.1g)', hb1: 79000, hj1: 249500, sku2: '302269304748', name2: 'TRD MARIPOSA', hb2: 97500, hj2: 249500, totalHb: 176500, totalHj: 499000, location: 'SAFE-02'
  })),

  // === TIER 1: PREMIUM SINGLE LADIES (20 BOXES) ===
  ...Array(10).fill(null).map((_, i) => ({
    no: `L1-${String(i+1).padStart(3, '0')}`, tierId: 'T1', sku1: '312454305071MYMOO', name1: 'BLW L/S G-LOFT TUNIC', hb1: 100000, hj1: 249500, totalHb: 100000, totalHj: 249500, location: 'M.I / 000'
  })),
  ...Array(10).fill(null).map((_, i) => ({
    no: `L1-${String(i+11).padStart(3, '0')}`, tierId: 'T1', sku1: '302854304630', name1: 'TRD DKNY HOODIE KOMB', hb1: 98000, hj1: 219500, totalHb: 98000, totalHj: 219500, location: '005 / 008'
  })),

  // === TIER 2: PREMIUM SINGLE MEN (15 BOXES) ===
  ...Array(15).fill(null).map((_, i) => ({
    no: `M1-${String(i+1).padStart(3, '0')}`, tierId: 'T2', sku1: '430425405709', name1: 'SSD EMPORIO ARMANI', hb1: 89000, hj1: 249500, totalHb: 89000, totalHj: 249500, location: 'M.I / 005'
  })),

  // === TIER 3: DOUBLE LADIES PAIR (35 BOXES) ===
  ...Array(35).fill(null).map((_, i) => ({
    no: `L3-${String(i+1).padStart(3, '0')}`, tierId: 'T3', sku1: '346905304845', name1: 'CPW DNM MDL BAGGY', hb1: 79000, hj1: 249500, sku2: '333140227302', name2: 'TSA L/S H & M MIX', hb2: 37000, hj2: 99500, totalHb: 116000, totalHj: 349000, location: '005 + 000'
  })),

  // === TIER 4: DOUBLE MEN COMBO (30 BOXES) ===
  ...Array(30).fill(null).map((_, i) => ({
    no: `M4-${String(i+1).padStart(3, '0')}`, tierId: 'T4', sku1: '418905405626', name1: 'KMD L/S CRK MIX', hb1: 60000, hj1: 179500, sku2: '434251405540', name2: 'TSD S/S GOOD FELLOW', hb2: 37000, hj2: 89500, totalHb: 97000, totalHj: 269000, location: 'M.I + 000'
  })),

  // === TIER 5: DOUBLE KIDS SET (30 BOXES) ===
  ...Array(30).fill(null).map((_, i) => ({
    no: `K5-${String(i+1).padStart(3, '0')}`, tierId: 'T5', sku1: '234140227338', name1: 'TSA S/S GAP PLS', hb1: 35000, hj1: 89500, sku2: '243140227198', name2: 'CPA JG H&M CORAK MIX', hb2: 53000, hj2: 125000, totalHb: 88000, totalHj: 214500, location: '000 + M.I'
  })),

  // === TIER 6: STANDARD VALUE MIX (28 BOXES) ===
  ...Array(28).fill(null).map((_, i) => ({
    no: `V6-${String(i+1).padStart(3, '0')}`, tierId: 'T6', sku1: '330140304673', name1: 'SSW AERO DD APL HOODIE', hb1: 65000, hj1: 169500, sku2: '333140227302', name2: 'TSA L/S H & M MIX', hb2: 37000, hj2: 99500, totalHb: 102000, totalHj: 269000, location: '000 + 000'
  }))
];
