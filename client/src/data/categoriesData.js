import categoryMedicines from '../assets/category-medicines.webp';
import productSupplement from '../assets/product-supplement.webp';
import categoryBabyCare from '../assets/category-baby-care.webp';
import productSkincare from '../assets/product-skincare.webp';
import productBpMonitor from '../assets/product-bp-monitor.webp';
import productFirstAid from '../assets/product-first-aid.webp';

export const DEPARTMENT_CATEGORIES = [
  {
    id: 'medicines',
    title: 'Medicines',
    countBadge: 'Demo & Reference',
    departmentTag: 'OTC & Rx Info',
    description:
      'Over-the-counter relief for seasonal colds, sinus care, and informational prescription references.',
    image: categoryMedicines,
    imageAlt: 'Amber dropper bottles and white-green blister packs on pale stone surface',
    to: '/products',
  },
  {
    id: 'vitamins-supplements',
    title: 'Vitamins & Supplements',
    countBadge: '2 Demo Products',
    departmentTag: 'Daily Wellness',
    description:
      'Targeted vitamin D3, omega-3, and daily micronutrient formulas vetted for everyday immunity.',
    image: productSupplement,
    imageAlt: 'Amber glass daily vitamin bottle on stone pedestal',
    to: '/products?category=vitamins',
  },
  {
    id: 'baby-care',
    title: 'Baby Care',
    countBadge: 'In-Store & Demo',
    departmentTag: 'Pediatric',
    description:
      'Gentle fragrance-free lotions, infant thermometers, and sensitive skin essentials.',
    image: categoryBabyCare,
    imageAlt: 'Gentle matte white baby care lotion bottle with folded cotton towels and thermometer',
    to: '/products?category=skincare',
  },
  {
    id: 'personal-care',
    title: 'Personal Care',
    countBadge: '2 Demo Products',
    departmentTag: 'Clinical Derma',
    description:
      'Dermatologist-tested ceramide barrier lotions, mineral sunscreens, and daily hygiene.',
    image: productSkincare,
    imageAlt: 'White skincare pump bottle with emerald cap on clean tabletop',
    to: '/products?category=skincare',
  },
  {
    id: 'healthcare-devices',
    title: 'Healthcare Devices',
    countBadge: '2 Demo Products',
    departmentTag: 'Diagnostics',
    description:
      'Calibrated arm blood pressure cuffs, infrared thermometers, and home monitoring tools.',
    image: productBpMonitor,
    imageAlt: 'Digital upper-arm blood pressure monitor with cuff',
    to: '/products?category=devices',
  },
  {
    id: 'first-aid',
    title: 'First Aid',
    countBadge: '1 Demo Product',
    departmentTag: 'Emergency Prep',
    description:
      'Sterile dressings, antiseptic wipes, and compact clinical kits for home and travel.',
    image: productFirstAid,
    imageAlt: 'Compact clinical white first aid kit box with green cross emblem',
    to: '/products?category=first-aid',
  },
];
