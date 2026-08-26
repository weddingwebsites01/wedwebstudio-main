/**
 * WEDWEBSTUDIO SITE CONFIGURATION FILE
 * 
 * Edit this file to easily customize site settings, contact details, prices,
 * and live demo links for your wedding website templates.
 */

export const SITE_CONFIG = {
  // Brand Information
  brandName: "WedWebStudio",
  tagline: "Your Wedding Deserves More Than a Digital Invitation.",
  supportingText: "Beautiful, interactive wedding websites designed around your story.",
  startingPriceBadge: "Starting at ₹1,999 / $25 USD",
  
  // WhatsApp & Contact Details
  whatsappNumber: "919653915659",
  whatsappDefaultMessage: "Hi, I'm interested in getting a wedding website. Please share the details.",
  contactEmail: "concierge@wedwebstudio.in",
  contactPhone: "+91 9653915659",
  
  // Default Demo Link
  defaultDemoUrl: "https://demo.wedwebstudio.in",
};

/**
 * THE 4 MAIN SALES DEMO WEBSITES
 * Replaced thumbnails with newly added images:
 * - demo.wedwebstudio.in -> /demo.webp
 * - kresort.wedwebstudio.in -> /kresort.png
 * - moon.wedwebstudio.in -> /moon.png (Renamed from Moon to "Modern Starlight")
 * - storybook.wedwebstudio.in -> /storybook.jpg
 */
export const DEMO_WEBSITES = [
  {
    id: 'elegant',
    name: 'Classic Elegant',
    subtitle: 'Classic & refined single or multi-event design with subtle gold accents.',
    demoUrl: 'https://demo.wedwebstudio.in',
    heroImage: '/demo.webp',
    badge: 'Classic Favorite'
  },
  {
    id: 'luxury',
    name: 'Royal Resort',
    subtitle: 'High-fashion aesthetic for grand resort & palace wedding celebrations.',
    demoUrl: 'https://kresort.wedwebstudio.in',
    heroImage: '/kresort.png',
    badge: 'Resort & Palace'
  },
  {
    id: 'modern',
    name: 'Modern Starlight',
    subtitle: 'Sleek, romantic dark-mode theme with glowing starlight aesthetics.',
    demoUrl: 'https://moon.wedwebstudio.in',
    heroImage: '/moon.png',
    badge: 'Modern Dark Mode'
  },
  {
    id: 'storybook',
    name: 'Editorial Storybook',
    subtitle: 'Charming editorial layout showcasing your love story & event timeline.',
    demoUrl: 'https://storybook.wedwebstudio.in',
    heroImage: '/storybook.jpg',
    badge: 'Love Story'
  }
];

/**
 * EXACT PRICING TIERS (WITH BOTH INR & USD FOR WORLDWIDE CLIENTS)
 */
export const PRICING_TIERS = [
  {
    id: 'elegant',
    name: 'Elegant',
    subtitle: 'Essential single or multi-event wedding website for quick announcements.',
    priceINR: '₹1,999',
    priceUSD: '$25 USD',
    delivery: '24 Hour Delivery',
    popular: false,
    features: [
      'Personalized Wedding Website',
      'Live Event Countdown Timer',
      'Google Maps Venue Navigation',
      'WhatsApp One-Click Sharing',
      '100% Mobile Friendly View',
      '24 Hour Express Delivery',
      'Active for 6 Months'
    ],
    ctaText: 'Create My Wedding Website ❤️'
  },
  {
    id: 'personalized',
    name: 'Personalized',
    subtitle: 'Our most popular multi-event interactive wedding website suite.',
    priceINR: '₹4,999',
    priceUSD: '$65 USD',
    delivery: '24 Hour Delivery',
    popular: true,
    badge: 'MOST POPULAR',
    features: [
      'Everything in Elegant +',
      'Multi-Day Event Timeline & Dress Codes',
      'Interactive RSVP with Instant Sync',
      'High-Res Photo & Video Gallery',
      'Interactive Love Story Timeline',
      'Hotel & Accommodation Details',
      'Background Music Player',
      'Custom Printable QR Code',
      'Unlimited Edits & 1 Year Active Hosting'
    ],
    ctaText: 'Create My Wedding Website ❤️'
  },
  {
    id: 'luxury',
    name: 'Luxury',
    subtitle: 'Bespoke tailor-made design with custom domain & white-glove support.',
    priceINR: '₹9,500',
    priceUSD: '$120 USD',
    delivery: '24-48 Hour Delivery',
    popular: false,
    features: [
      'Everything in Personalized +',
      '100% Custom Bespoke Design',
      'Custom Domain Setup (.com / .in)',
      'VIP Passcode Protection for Guests',
      'Live Stream YouTube / Zoom Integration',
      'Guest Photo Upload Pool & Blessing Wall',
      'Dedicated WhatsApp Support',
      'Lifetime Archival Hosting'
    ],
    ctaText: 'Create My Wedding Website ❤️'
  }
];

/**
 * ESSENTIAL FAQ QUESTIONS
 */
export const ESSENTIAL_FAQS = [
  {
    q: 'Can I use my own photos?',
    a: 'Yes! You can share your pre-wedding photos, couple pictures, and event banners. We optimize them beautifully for your website.'
  },
  {
    q: 'Will it work on mobile?',
    a: '100% yes. All our wedding websites are engineered specifically for smartphones, ensuring flawless speed and touch responsiveness on iPhone & Android.'
  },
  {
    q: 'Can I pay in USD or international currencies?',
    a: 'Yes! We accept payments worldwide in USD ($), INR (₹), GBP (£), EUR (€), and AED via credit/debit card or international transfer.'
  },
  {
    q: 'Can I share it with my guests?',
    a: 'Yes! You receive a clean website link and a high-resolution QR code that you can share instantly on WhatsApp, Instagram, or print inside physical boxes.'
  },
  {
    q: 'Can I add multiple wedding events?',
    a: 'Absolutely. You can include separate sections or tabs for Haldi, Mehendi, Sangeet, Pheras, Reception, and Cocktail events with timings and dress codes.'
  },
  {
    q: 'What happens after I order?',
    a: 'Once you message us on WhatsApp, we take your event details and photos. Your customized live website draft is ready within 24 hours!'
  }
];

/**
 * HELPER UTILITY FOR WHATSAPP LINK
 */
export const getWhatsAppLink = (customMessage) => {
  const msg = customMessage || SITE_CONFIG.whatsappDefaultMessage;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
};
