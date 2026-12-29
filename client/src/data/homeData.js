import productSupplement from '../assets/product-supplement.webp';
import productBpMonitor from '../assets/product-bp-monitor.webp';
import productSkincare from '../assets/product-skincare.webp';
import productFirstAid from '../assets/product-first-aid.webp';

export const POPULAR_SEARCHES = [
  'Vitamin D3',
  'Blood Pressure',
  'Skincare',
  'First Aid',
];

export const HOME_CATEGORIES = [
  {
    id: 'vitamins',
    name: 'Vitamins',
    subtitle: 'Daily Wellness',
    icon: 'Pill',
  },
  {
    id: 'devices',
    name: 'Devices',
    subtitle: 'Home Diagnostics',
    icon: 'Activity',
  },
  {
    id: 'skincare',
    name: 'Skincare',
    subtitle: 'Derma Essentials',
    icon: 'Sparkles',
  },
  {
    id: 'first-aid',
    name: 'First Aid',
    subtitle: 'Bandages & Kits',
    icon: 'PlusSquare',
  },
  {
    id: 'cold-flu',
    name: 'Cold & Flu',
    subtitle: 'Seasonal Relief',
    icon: 'Thermometer',
  },
  {
    id: 'rx-reference',
    name: 'Rx Reference',
    subtitle: 'In-Store Only',
    icon: 'FileCheck2',
  },
];

export const FEATURED_DEMO_PRODUCTS = [
  {
    id: 'vitamin-d3-k2-2000-iu',
    name: 'Vitamin D3 + K2 2000 IU',
    brandLine: 'NATURWELL • OTC DEMO',
    category: 'vitamins',
    price: 18.5,
    availability: 'In Stock (Demo)',
    prescriptionRequired: false,
    badgeLabel: 'Demo Product',
    image: productSupplement,
    imageAlt: 'Amber glass Vitamin D3 + K2 supplement bottle on stone pedestal',
  },
  {
    id: 'smart-arm-blood-pressure-monitor',
    name: 'Smart Arm Blood Pressure Monitor',
    brandLine: 'CARDIOCARE • DEMO',
    category: 'devices',
    price: 64.0,
    availability: 'In Stock (Demo)',
    prescriptionRequired: false,
    badgeLabel: 'Demo Product',
    image: productBpMonitor,
    imageAlt: 'Digital upper-arm blood pressure monitor with arm cuff',
  },
  {
    id: 'ceramide-barrier-repair-lotion',
    name: 'Ceramide Barrier Repair Lotion',
    brandLine: 'DERMAPURE • OTC DEMO',
    category: 'skincare',
    price: 24.0,
    availability: 'In Stock (Demo)',
    prescriptionRequired: false,
    badgeLabel: 'Demo Product',
    image: productSkincare,
    imageAlt: 'White pump bottle of Ceramide Barrier Repair Lotion with green cap',
  },
  {
    id: 'amoxicillin-500mg-reference',
    name: 'Amoxicillin 500mg (Reference)',
    brandLine: 'RX CATALOG • DEMO',
    category: 'rx-reference',
    price: null,
    priceLabel: 'In-Store Rx',
    availability: 'In-Store Verification',
    prescriptionRequired: true,
    badgeLabel: 'Rx Required',
    image: productSupplement,
    imageAlt: 'Illustrative demo reference bottle for Amoxicillin 500mg',
  },
];

export const POPULAR_HEALTHCARE_PRODUCTS = [
  {
    id: 'compact-clinical-first-aid-kit',
    name: 'Compact Clinical First Aid Kit',
    brandLine: 'MEDISHIELD • DEMO',
    category: 'first-aid',
    price: 28.0,
    availability: 'In Stock (Demo)',
    prescriptionRequired: false,
    badgeLabel: 'Demo Product',
    image: productFirstAid,
    imageAlt: 'Compact white clinical first aid kit box with green cross emblem',
  },
  {
    id: 'isotonic-nasal-relief-spray',
    name: 'Isotonic Nasal Relief Spray',
    brandLine: 'BREATHECARE • DEMO',
    category: 'cold-flu',
    price: 12.5,
    availability: 'In Stock (Demo)',
    prescriptionRequired: false,
    badgeLabel: 'Demo Product',
    image: productSkincare,
    imageAlt: 'Isotonic nasal relief spray bottle in clean studio light',
  },
  {
    id: 'infrared-forehead-thermometer',
    name: 'Infrared Forehead Thermometer',
    brandLine: 'THERMOSURE • DEMO',
    category: 'devices',
    price: 38.0,
    availability: 'In Stock (Demo)',
    prescriptionRequired: false,
    badgeLabel: 'Demo Product',
    image: productBpMonitor,
    imageAlt: 'Clinical home diagnostic measurement monitor on neutral surface',
  },
  {
    id: 'salbutamol-inhaler-reference',
    name: 'Salbutamol Inhaler (Reference)',
    brandLine: 'RX CATALOG • DEMO',
    category: 'rx-reference',
    price: null,
    priceLabel: 'In-Store Rx',
    availability: 'In-Store Verification',
    prescriptionRequired: true,
    badgeLabel: 'Rx Required',
    image: productFirstAid,
    imageAlt: 'Illustrative pharmacy reference box for Salbutamol Inhaler',
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    id: 'pharmacists',
    title: 'Licensed Pharmacists',
    description:
      'Direct guidance on over-the-counter options and safe everyday usage.',
    icon: 'ClipboardCheck',
  },
  {
    id: 'sourcing',
    title: 'Verified Sourcing',
    description:
      'Temperature-monitored storage and authentic manufacturer supply chains.',
    icon: 'BadgeCheck',
  },
  {
    id: 'pickup',
    title: 'Fast Pickup Prep',
    description:
      'Check item availability online before visiting the counter for quick pickup.',
    icon: 'Zap',
  },
  {
    id: 'rx-safety',
    title: 'Strict Rx Safety',
    description:
      'Regulated medicines are never dispensed online without valid prescription verification.',
    icon: 'ShieldCheck',
  },
];

export const PHARMACY_SERVICES = [
  {
    id: 'bp-screening',
    tag: 'WALK-IN CARE',
    title: 'Blood Pressure Screening',
    description:
      'Quick calibrated readings with a printed tracking summary for your doctor.',
    ctaLabel: 'Book Visit',
    to: '/services#bp-screening',
  },
  {
    id: 'wellness-review',
    tag: 'CONSULTATION',
    title: 'Wellness & Supplement Review',
    description:
      '15-minute pharmacist review of vitamins, minerals, and daily routines.',
    ctaLabel: 'Schedule',
    to: '/services#wellness-review',
  },
  {
    id: 'device-calibration',
    tag: 'DIAGNOSTICS',
    title: 'Device Calibration',
    description:
      'Hands-on setup help for home blood pressure cuffs and digital thermometers.',
    ctaLabel: 'Learn More',
    to: '/services#device-calibration',
  },
  {
    id: 'prescription-guidance',
    tag: 'IN-STORE RX',
    title: 'Prescription Guidance',
    description:
      'Clarity on refills, dosing schedules, and valid prescription checks at our counter.',
    ctaLabel: 'Ask Counter',
    to: '/prescription',
  },
];

export const PATIENT_EXPERIENCE_HIGHLIGHTS = [
  {
    id: 'demo-visitor-a',
    quote:
      '"Sample layout preview: clear labeling on OTC vitamins and quick pharmacist answers at the counter."',
    author: 'Demo Visitor A',
    label: 'Illustrative Example',
  },
  {
    id: 'demo-visitor-b',
    quote:
      '"Sample layout preview: clean store layout, easy category filtering, and helpful pharmacy counter hours."',
    author: 'Demo Visitor B',
    label: 'Illustrative Example',
  },
  {
    id: 'demo-visitor-c',
    quote:
      '"Sample layout preview: transparent guidance on which items need an in-store prescription check."',
    author: 'Demo Visitor C',
    label: 'Illustrative Example',
  },
];
