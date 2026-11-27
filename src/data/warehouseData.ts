export const STITCH_LOGO_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDe1K4Jan89ETKLbN7Spr1Qz07xWZPCDEGEGZRKk0dUOizAmBrdjRvrZH7i_H1Alt53AKq4Mr4fw8-S7si9h3pVtKNqatgqL8u4hSIko4uiQggCkpl1WbYoHsaNvHvHYofoixIVomn2xjWrig26yBCoFVEh8J-8bKE3AiBowAk4_I49XTH3N8UOr00tv2F-IlANYjvWVHbJoGwDKQx_NVFKg_4ju5oXy8Ov8e71ikN6D1-DKVta996p';

export const STITCH_FACILITY_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDxbRzS3diM2v1chBkn6bTbnI7orYO5zKeQl6v0y1b4uJt2gpVj9tLjB0zDFCEhmDuwPN8atmVMBjnLTiHtr2OyCL3kOFqdiOobFk08R_KZ5-f-xTxn0EzUptS3PbLMV4wJ2owOJVUd6I76WqsOcyOSdIF4hf03k6rNENdvObjSeLNuz4B_PMc2VBM-4wjRAtOFG4nmMsKM4Zv6rCjvga4R4U4pusp8jwPlRxn5DGM';

export const FALLBACK_FACILITY_URL =
  '/src/assets/images/hoa_khanh_warehouse_facility_1795756972820.jpg';

export interface StatItem {
  value: string;
  description: string;
}

export const STATS_BAR: StatItem[] = [
  {
    value: '2,000 m²',
    description: 'Racked warehouse: 4-tier selective pallet & mezzanine racks',
  },
  {
    value: '7 Billion VND',
    description: 'Initial capital investment',
  },
  {
    value: '100%',
    description: 'Certified PCCC automatic fire safety & cargo insurance coverage',
  },
  {
    value: 'Hoa Khanh IZ',
    description: 'Da Nang: direct links to Tien Sa Port & National Highway 1A',
  },
];

export const ABOUT_FEATURES = [
  {
    title: 'Flexible Storage',
    description: 'Rent by floor area (m²) or volume (m³/CBM).',
  },
  {
    title: '3PL Shared Warehousing',
    description: 'Share storage space and equipment to cut operating costs.',
  },
  {
    title: 'Smart Operations',
    description: 'Real-time 24/7 inventory tracking with WMS software (FEFO/FIFO rules).',
  },
  {
    title: 'Value-Added Services (VAS)',
    description: 'Forklift handling, loading/unloading, labeling, kitting, and shrink-wrapping.',
  },
];

export const LOCATION_CARDS = [
  {
    type: 'badge' as const,
    icon: 'truck' as const,
    badge: '24/7 Access',
    title: 'Direct Road Access',
    description:
      'Right next to National Highway 1A and Hai Van Pass Bypass. Heavy trucks and containers can enter 24/7 with no time or weight limits.',
  },
  {
    type: 'metric' as const,
    metric: '~18 km',
    title: 'Seaports',
    description: 'To Tien Sa Port and Lien Chieu Deep-Water Port via dedicated ring roads.',
  },
  {
    type: 'metric' as const,
    metric: '~12 km',
    title: 'International Airport',
    description: 'To Da Nang International Airport (20 mins).',
  },
  {
    type: 'metric' as const,
    metric: '~10 km',
    title: 'City Center',
    description: 'To Da Nang City Center (15 mins).',
  },
  {
    type: 'metric' as const,
    metric: '~6 km',
    title: 'Railway Freight',
    description: 'To Kim Lien Cargo Station / Da Nang Railway Station (10 mins).',
  },
  {
    type: 'badge' as const,
    icon: 'factory' as const,
    badge: 'Regional Hub',
    title: 'Nearby Industrial Zones',
    description:
      'Easy access to Hoa Cam IZ (15 km), Dien Nam - Dien Ngoc IZ (30 km), Thua Thien Hue, and Quang Nam provinces.',
  },
];

export const CORE_SERVICES = [
  {
    icon: 'layers' as const,
    title: '3PL Shared Warehousing & Distribution',
    description:
      'Eliminate initial setup costs (CapEx). No long-term building leases or extra hiring needed. WABS handles receiving, loading, 4-tier racking, FEFO/FIFO tracking, labeling, kitting, and stock audits. Track stock 24/7 on our Client Web Portal.',
  },
  {
    icon: 'lock' as const,
    title: 'Custom Dedicated Storage Zones',
    description:
      'Private, secure storage zones designed to your required size. Ideal for omnichannel e-commerce brands, distributors, or high-value goods needing high privacy, 24/7 AI camera security, and private access.',
  },
  {
    icon: 'warehouse' as const,
    title: 'Rent by Space (m²) or Volume (m³/CBM)',
    description:
      'Rent space from small spots to large zones (50 m² to 500+ m² or by CBM) inside our 2,000 m² facility. Equipped with 4-tier Selective Pallet racking, Mezzanine racks, certified automatic fire safety (PCCC), and 100% cargo insurance.',
  },
  {
    icon: 'truck' as const,
    title: 'Direct-to-Retail Fulfillment',
    description:
      'Streamlined order dispatch directly to retail stores or end consumers, bypassing middle-tier wholesale depots (disintermediation).',
  },
];

export const HANDLING_TIERS = [
  { value: '1', label: 'Standard ambient storage' },
  { value: '1.15', label: 'Fragile / high-value goods' },
  { value: '1.2', label: 'Forklift-intensive (pallet in/out)' },
  { value: '1.3', label: 'FEFO / batch & expiry control' },
  { value: '1.5', label: 'Kitting, re-packing & labeling (VAS)' },
];

export const CARGO_PRESETS = [
  { name: 'EUR Pallet', l: 120, w: 80, h: 100, q: 50 },
  { name: 'ISO Pallet', l: 120, w: 100, h: 140, q: 30 },
  { name: 'Export Carton', l: 60, w: 40, h: 40, q: 250 },
];

export const TARGET_SOLUTIONS = [
  {
    title: 'FMCG Companies',
    description:
      'Scalable space for seasonal demand spikes. Add capacity for Tet and peak season, release it afterwards.',
  },
  {
    title: 'Manufacturing & Industrial Plants',
    description:
      'Raw material and finished goods buffer storage next to the plants of Hoa Khanh.',
  },
  {
    title: 'Import-Export Enterprises',
    description:
      'Strategic port-adjacent storage near Tien Sa Port for faster turnaround and lower drayage.',
  },
  {
    title: 'Omnichannel & Cross-Border E-Commerce',
    description: 'Regional fulfillment hubs for fast delivery across Central Vietnam.',
  },
];

export const SAFETY_PILLARS = [
  {
    icon: 'flame' as const,
    title: 'Certified PCCC Sprinklers',
    description: 'Certified automatic sprinkler systems (PCCC) across the facility.',
  },
  {
    icon: 'video' as const,
    title: '24/7 AI Security Cameras',
    description: 'Round-the-clock AI-assisted monitoring of docks, aisles and perimeter.',
  },
  {
    icon: 'clipboard' as const,
    title: 'Periodic Stock Audits',
    description: 'Scheduled inventory audits reconciled against the WMS.',
  },
  {
    icon: 'shield' as const,
    title: '100% Cargo Insurance',
    description: 'Coverage for goods in storage and handling.',
  },
];

export interface PortalInventoryRow {
  sku: string;
  productName: string;
  zone: string;
  rule: 'FEFO' | 'FIFO';
  batchCode: string;
  expiryDate: string;
  units: number;
  cbm: number;
  status: 'In Stock' | 'Priority Dispatch' | 'Audit Verified';
}

export const DEMO_PORTAL_INVENTORY: PortalInventoryRow[] = [
  {
    sku: 'FMCG-DN-1042',
    productName: 'Beverage Multipack Case (24 × 330ml)',
    zone: 'Zone A · Rack B2-L1',
    rule: 'FEFO',
    batchCode: 'BATCH-2609A',
    expiryDate: '2027-04-18',
    units: 420,
    cbm: 26.4,
    status: 'In Stock',
  },
  {
    sku: 'FMCG-DN-1108',
    productName: 'Packaged Instant Noodle Cartons',
    zone: 'Zone A · Rack B2-L3',
    rule: 'FEFO',
    batchCode: 'BATCH-2608C',
    expiryDate: '2027-01-12',
    units: 680,
    cbm: 34.0,
    status: 'Priority Dispatch',
  },
  {
    sku: 'IND-HK-3015',
    productName: 'Polymer Granules 25kg Palletized Bags',
    zone: 'Zone C · Selective 4-Tier',
    rule: 'FIFO',
    batchCode: 'LOT-HK-884',
    expiryDate: 'N/A',
    units: 44,
    cbm: 52.8,
    status: 'Audit Verified',
  },
  {
    sku: 'ECOM-CT-7710',
    productName: 'Small Household Appliances (VAS Kitted)',
    zone: 'Zone M · Mezzanine Deck',
    rule: 'FIFO',
    batchCode: 'LOT-EC-192',
    expiryDate: 'N/A',
    units: 310,
    cbm: 29.3,
    status: 'In Stock',
  },
];
