/**
 * WEDWEBSTUDIO SITE CONFIGURATION FILE
 * 
 * Edit this file to easily customize site settings, contact details, prices,
 * and add multiple live demo links for your wedding website templates.
 */

export const SITE_CONFIG = {
  // Brand Information
  brandName: "WedWebStudio",
  tagline: "India's Most Beautiful Wedding Websites Starting at ₹1500",
  
  // WhatsApp & Contact Details
  whatsappNumber: "919653915659",
  whatsappDefaultMessage: "Hi, I'm interested in getting a wedding website. Please share the details.",
  contactEmail: "concierge@wedwebstudio.in",
  contactPhone: "+91 9653915659",
  
  // Main Live Demo Link
  defaultDemoUrl: "https://demo.wedwebstudio.in/",

  // Trust Badges displayed across the site
  trustBadges: [
    "Delivered within 24 Hours",
    "100% Mobile Optimized",
    "Unlimited Edits",
    "Custom Domain Ready"
  ],

  // Compact Trust Cards
  trustCards: [
    { title: "Fast Delivery", subtitle: "Your complete wedding website ready within 24 hours." },
    { title: "Unlimited Edits", subtitle: "Free revisions for event timings, photos, and guest details." },
    { title: "Mobile Optimized", subtitle: "Flawless responsive performance on every smartphone & tablet." },
    { title: "Custom Domain Support", subtitle: "Personalized wedding domain (e.g. www.aaravanddiya.com)." },
    { title: "Secure Hosting", subtitle: "High-speed cloud hosting with optional VIP passcode privacy." }
  ]
};

/**
 * DEMO WEBSITES & TEMPLATE COLLECTION
 * 
 * To add a new demo website:
 * 1. Add a new object to this array.
 * 2. Set `demoUrl` to your new website link (e.g., "https://royal.wedwebstudio.in" or "https://demo.wedwebstudio.in/theme-2").
 */
export const DEMO_TEMPLATES = [
  {
    id: 'royal-palace',
    name: 'Royal Palace Jaipur',
    category: 'Royal',
    tagline: 'Regal grandeur with intricate gold foil aesthetics & palace motifs.',
    demoUrl: 'https://demo.wedwebstudio.in/',
    heroImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80',
    colorScheme: ['#C8A96A', '#1B1B1B', '#FAF8F5'],
    popular: true,
    features: ['Royal Mandap Design', 'Multi-day Event Timeline', 'Palace Map Navigation', 'Guest Blessing Wall']
  },
  {
    id: 'minimal-romance',
    name: 'Minimalist Ivory',
    category: 'Minimal',
    tagline: 'Modern high-fashion editorial feel with clean typography & subtle motion.',
    demoUrl: 'https://demo.wedwebstudio.in/',
    heroImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80',
    colorScheme: ['#1B1B1B', '#666666', '#FAF8F5'],
    popular: false,
    features: ['Editorial Layout', 'Instant WhatsApp RSVP', 'Minimal Photo Gallery', 'Background Audio Player']
  },
  {
    id: 'floral-romance',
    name: 'Udaipur Garden Bloom',
    category: 'Floral',
    tagline: 'Soft pastel watercolours, delicate botanicals & floating petals.',
    demoUrl: 'https://demo.wedwebstudio.in/',
    heroImage: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=80',
    colorScheme: ['#D9A5A5', '#FAF8F5', '#886262'],
    popular: true,
    features: ['Floral Motion', 'Love Story Timeline', 'Accommodation Details', 'Dress Code Guide']
  },
  {
    id: 'traditional-heritage',
    name: 'Heritage Marigold',
    category: 'Traditional',
    tagline: 'Vibrant celebratory warmth with royal vermillion & brass accents.',
    demoUrl: 'https://demo.wedwebstudio.in/',
    heroImage: 'https://images.unsplash.com/photo-1545232979-fbf34fc30907?auto=format&fit=crop&w=1000&q=80',
    colorScheme: ['#B85042', '#E7E8D1', '#A77044'],
    popular: false,
    features: ['Traditional Music', 'Custom QR Code', 'RSVP Dietary Filter', 'Gift Registry Link']
  },
  {
    id: 'luxury-velvet',
    name: 'Midnight Gold',
    category: 'Luxury',
    tagline: 'Sleek dark-mode elegance for evening galas & cocktail receptions.',
    demoUrl: 'https://demo.wedwebstudio.in/',
    heroImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
    colorScheme: ['#141414', '#C8A96A', '#333333'],
    popular: true,
    features: ['Glow Accents', 'Live Stream Link', 'VIP RSVP Passcode', 'Interactive Venue Map']
  },
  {
    id: 'modern-riviera',
    name: 'Goa Coastal Sun',
    category: 'Modern',
    tagline: 'Effortless destination vibe with warm sunlight & ocean hues.',
    demoUrl: 'https://demo.wedwebstudio.in/',
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    colorScheme: ['#3A6073', '#F2ECE4', '#C8A96A'],
    popular: false,
    features: ['Flight & Hotel Info', 'Schedule Reminder', 'Live Weather Forecast', 'Guest Photo Pool']
  }
];

/**
 * PRICING TIERS
 */
export const PRICING_TIERS = [
  {
    id: 'starter',
    name: 'Starter',
    subtitle: 'Essential single-event digital invitation for quick announcements.',
    priceINR: '₹1,500',
    priceUSD: '$20',
    delivery: '24 Hour Delivery',
    popular: false,
    features: [
      'Single Page Wedding Website',
      'Live Event Countdown Timer',
      'Google Maps Venue Navigation',
      'WhatsApp One-Click Sharing',
      '100% Mobile Friendly View',
      '24 Hour Express Delivery',
      'Active for 6 Months'
    ],
    ctaText: 'Book on WhatsApp'
  },
  {
    id: 'premium',
    name: 'Premium',
    subtitle: 'Our most popular multi-event digital wedding website suite.',
    priceINR: '₹4,000',
    priceUSD: '$50',
    delivery: '24 Hour Delivery',
    popular: true,
    badge: 'MOST POPULAR',
    features: [
      'Everything in Starter +',
      'Multi-Day Event Timeline & Dress Codes',
      'Interactive RSVP with Google Sheet Sync',
      'High-Res Photo & Video Gallery',
      'Interactive Love Story Timeline',
      'Hotel & Accommodation Details',
      'Background Music Player',
      'Custom Printable QR Code',
      'Unlimited Edits & 1 Year Active Hosting'
    ],
    ctaText: 'Get My Wedding Website'
  },
  {
    id: 'royal',
    name: 'Royal',
    subtitle: 'Bespoke custom design with custom domain & concierge support.',
    priceINR: '₹8,000',
    priceUSD: '$99',
    delivery: '24-48 Hour Delivery',
    popular: false,
    features: [
      'Everything in Premium +',
      '100% Custom Bespoke Design',
      'Custom Domain Setup (.com / .in)',
      'VIP Passcode Protection for Guests',
      'Live Stream YouTube / Zoom Integration',
      'Guest Photo Upload Pool & Blessing Wall',
      'Dedicated WhatsApp Concierge Support',
      'Lifetime Archival Hosting'
    ],
    ctaText: 'Book on WhatsApp'
  }
];

/**
 * REAL WEDDING PORTFOLIO WITH SPECIFIC DEMO LINKS
 */
export const PORTFOLIO_ITEMS = [
  {
    id: 'portfolio-1',
    couple: 'Ananya & Vikram',
    venue: 'Umaid Bhawan Palace, Jodhpur',
    guests: '450 Guests',
    theme: 'Royal Palace Gold',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    testimonial: 'WedWebStudio created our dream website! Our guests loved the interactive maps and multi-day itinerary.',
    demoUrl: 'https://demo.wedwebstudio.in/'
  },
  {
    id: 'portfolio-2',
    couple: 'Rohan & Meera',
    venue: 'Taj Lake Palace, Udaipur',
    guests: '300 Guests',
    theme: 'Floral Romance',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
    testimonial: 'Delivered in 24 hours. Every guest complimented the background music and RSVP form.',
    demoUrl: 'https://demo.wedwebstudio.in/'
  },
  {
    id: 'portfolio-3',
    couple: 'Karan & Tanya',
    venue: 'Taj Falaknuma, Hyderabad',
    guests: '600 Guests',
    theme: 'Midnight Gold',
    image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80',
    testimonial: 'Super convenient for our international guests coming to Hyderabad.',
    demoUrl: 'https://demo.wedwebstudio.in/'
  },
  {
    id: 'portfolio-4',
    couple: 'Dev & Natasha',
    venue: 'Alila Fort Bishangarh, Jaipur',
    guests: '250 Guests',
    theme: 'Minimalist Ivory',
    image: 'https://images.unsplash.com/photo-1545232979-fbf34fc30907?auto=format&fit=crop&w=800&q=80',
    testimonial: 'Clean, elegant, and fast. Highly recommended!',
    demoUrl: 'https://demo.wedwebstudio.in/'
  }
];

/**
 * HELPER UTILITIES
 */
export const getWhatsAppLink = (customMessage) => {
  const msg = customMessage || SITE_CONFIG.whatsappDefaultMessage;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
};
