/**
 * Configurable retail pharmacy details backed by environment variables.
 * Replace demo placeholder values via VITE_STORE_* environment variables or backend store settings.
 */
const env = import.meta.env;

export const storeConfig = {
  isDemoMode: true,
  shopName: env.VITE_STORE_NAME || 'MediCare',
  shopSubtitle: env.VITE_STORE_SUBTITLE || 'RETAIL PHARMACY',
  tagline:
    'A trusted local retail pharmacy focused on safe OTC wellness, clinical skincare, and transparent in-store pharmacist care.',
  phone: env.VITE_STORE_PHONE || '+1 (555) 014-2894',
  whatsappNumber: env.VITE_STORE_WHATSAPP || '15550142894',
  email: env.VITE_STORE_EMAIL || 'care@medicare-demo.local',
  address:
    env.VITE_STORE_ADDRESS ||
    '420 Greenway Medical Plaza, Suite 100 (Demo Placeholder Address)',
  addressNote: 'Accessible street-level entrance & dedicated pickup desk.',
  dailyHoursBanner: env.VITE_STORE_DAILY_HOURS_LABEL || 'Open Daily: 08:00 – 20:00',
  openingHours: {
    weekdayLabel: 'Monday – Saturday',
    weekdayHours: env.VITE_STORE_HOURS_WEEKDAY || '08:00 AM – 08:00 PM',
    weekendLabel: 'Sunday & Holidays',
    weekendHours: env.VITE_STORE_HOURS_WEEKEND || '09:00 AM – 05:00 PM',
    weeklyHolidays: env.VITE_STORE_WEEKLY_HOLIDAYS || 'No weekly closure (Configurable)',
  },
  demoBannerText: 'DEMO CATALOG • NO ONLINE DISPENSING',
  currencySymbol: env.VITE_STORE_CURRENCY_SYMBOL || '$',
  pickupAvailable: true,
  deliveryAvailable: false,
  deliveryEnquiryAvailable: true,
  demoCharges: {
    handlingRate: 0.05,
    pickupFee: 0,
  },
  mapQuery: env.VITE_STORE_MAP_QUERY || '',
  mapEmbedUrl: env.VITE_STORE_MAP_EMBED_URL || '',
  nearbyLandmarks: [
    {
      id: 'plaza-entrance',
      title: 'Medical Plaza Entrance',
      description:
        'Located on the Ground Floor near the main Greenway Plaza North Gate (Demo landmark).',
    },
    {
      id: 'transit-stop',
      title: 'Public Transit Stop',
      description:
        'Short walk from the nearest Greenway Transit Station stop (Configurable transit note).',
    },
    {
      id: 'customer-parking',
      title: 'Customer Parking',
      description:
        'Step-free plaza access and short-stay customer pickup bays available out front (Demo note).',
    },
  ],
  socialLinks: [],
  storeHighlights: [
    { value: '12 hrs.', label: 'Configured Daily Hours' },
    { value: '10 min', label: 'Demo Pickup Prep' },
    { value: '100%', label: 'In-Store Rx Verification' },
  ],
};

export function getWhatsAppHref(message = 'Hello MediCare Pharmacy Desk, I have an enquiry about product availability.') {
  const digits = String(storeConfig.whatsappNumber || '').replace(/\D/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getPhoneHref() {
  const raw = String(storeConfig.phone || '').replace(/[^\d+]/g, '');
  return raw ? `tel:${raw}` : null;
}

export function getMapsHref() {
  const query = storeConfig.mapQuery || storeConfig.address;
  if (!query) return null;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
