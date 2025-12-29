
export enum ViewType {
  OVERVIEW = 'OVERVIEW',
  EXECUTIVE = 'EXECUTIVE',
  MARKETING = 'MARKETING',
  WAREHOUSE = 'WAREHOUSE',
  FINANCE = 'FINANCE',
  BLUEPRINT = 'BLUEPRINT',
  KPI = 'KPI',
  RISK = 'RISK',
  CONTENT_STRATEGY = 'CONTENT_STRATEGY'
}

export enum ScenarioType {
  PREMIUM = 'PREMIUM_PUSH', // 1.5M spend + 100k fee
  VOLUME = 'VOLUME_PIVOT'   // 1.0M spend + 150k fee
}

export interface BoxTier {
  id: string;
  name: string;
  qty: number;
  hb: string;
  hj: string;
  ribbon: string;
  ribbonColorClass: string;
  description: string;
}

export interface BoxItem {
  no: string;
  sku1: string;
  name1: string;
  hb1: number;
  hj1: number;
  sku2?: string;
  name2?: string;
  hb2?: number;
  hj2?: number;
  totalHb: number;
  totalHj: number;
  location: string;
  tierId: string;
}

export interface SKUChecklistItem {
  sku: string;
  name: string;
  qty: number;
  locations: string[];
}
