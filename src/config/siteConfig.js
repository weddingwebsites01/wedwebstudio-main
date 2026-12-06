/**
 * WEDWEBSTUDIO MASTER CONFIGURATION
 */

export const SITE_CONFIG = {
  brandName: 'WedWebStudio',
  tagline: 'Hire Your Personal Developer for Your Special Day Invitation',
  websiteStartingINR: '₹1,999',
  videoStartingINR: '₹1,499',
  whatsappNumber: '919501115659',
  contactPhone: '+91 95011 15659',
  contactEmail: 'concierge@wedwebstudio.in',
  supportHours: '10:00 AM – 9:00 PM IST (Mon – Sun)',
  domain: 'https://wedwebstudio.in',
  whatsappDefaultMessage:
    "Hi WedWebStudio, I'd like to hire a personal developer for our wedding website / video invitation. Please share the details."
};

export const getWhatsAppLink = (customMessage) => {
  const msg = customMessage || SITE_CONFIG.whatsappDefaultMessage;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
};

export const trackMetaEvent = (eventName, params = {}) => {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', eventName, params);
  }
};

export const trackLead = (label, category = 'Wedding Invitation') => {
  trackMetaEvent('Lead', {
    content_name: label,
    content_category: category
  });
};

/**
 * ALL REAL WEBSITE SAMPLES
 * Standard styles tagged Rs. 1,999 – 3,999; Destination/Bespoke styles tagged Royal Bespoke • ₹9,999
 */
export const WEDDING_DESIGNS = [
  {
    id: 'champagne-gold-classic',
    name: 'Champagne Gold Classic',
    category: 'Royal & Resort',
    badge: 'Bestseller',
    priceRange: 'Rs. 1,999 – 3,999',
    subtitle: 'Our signature luxury gold wedding website with full itinerary & RSVP.',
    thumbnail: '/demo.webp',
    sampleUrl: 'https://demo.wedwebstudio.in'
  },
  {
    id: 'velvet-ribbon',
    name: 'Velvet Ribbon Reveal',
    category: 'Interactive',
    badge: 'Signature Reveal',
    priceRange: 'Rs. 1,999 – 3,999',
    subtitle: 'Tactile ribbon unwrapping reveal with crisp ceremony cards.',
    thumbnail: '/themes/ribbon.jpg',
    sampleUrl: 'http://ribbon.wedwebstudio.in/'
  },
  {
    id: 'royal-oasis-retreat',
    name: 'Royal Oasis Retreat',
    category: 'Destination Wedding',
    badge: 'Royal Bespoke • ₹9,999',
    priceRange: 'Royal Bespoke • ₹9,999',
    isBespoke: true,
    customizableNote: 'Customizable according to your wedding theme',
    subtitle: 'Destination resort-themed website with custom videos & 3D gallery.',
    thumbnail: '/themes/oasis.jpg',
    sampleUrl: 'https://nikithrajuool.wedwebstudio.in'
  },
  {
    id: 'golden-lantern-glow',
    name: 'Golden Lantern Glow',
    category: 'Interactive',
    badge: 'Evening Favorite',
    priceRange: 'Rs. 1,999 – 3,999',
    subtitle: 'Warm glowing lanterns & evening ambience for sangeet and pheras.',
    thumbnail: '/themes/lantern.jpg',
    sampleUrl: 'https://lantern-tau-ten.vercel.app/'
  },
  {
    id: 'imperial-scroll-chronicle',
    name: 'Imperial Scroll Chronicle',
    category: 'Royal & Resort',
    badge: 'Most Loved',
    priceRange: 'Rs. 1,999 – 3,999',
    subtitle: 'Unfolds like a royal parchment scroll chapter by chapter.',
    thumbnail: '/themes/scroll.jpg',
    sampleUrl: 'https://scroll.wedwebstudio.in'
  },
  {
    id: 'origami-couture-fold',
    name: 'Origami Couture Fold',
    category: 'Destination Wedding',
    badge: 'Royal Bespoke • ₹9,999',
    priceRange: 'Royal Bespoke • ₹9,999',
    isBespoke: true,
    customizableNote: 'Customizable according to your wedding theme',
    subtitle: 'Bespoke architectural fold experience tailored to your destination theme.',
    thumbnail: '/themes/origami.jpg',
    sampleUrl: 'https://origami.wedwebstudio.in'
  },
  {
    id: 'floating-sky-celebration',
    name: 'Floating Sky Celebration',
    category: 'Modern',
    badge: 'Playful Charm',
    priceRange: 'Rs. 1,999 – 3,999',
    subtitle: 'Light, joyful pastel celebration style with smooth floating motion.',
    thumbnail: '/themes/balloons.jpg',
    sampleUrl: 'https://ballons-three.vercel.app/'
  },
  {
    id: 'vrindavan-heritage',
    name: 'Vrindavan Heritage',
    category: 'Traditional',
    badge: 'Cultural Classic',
    priceRange: 'Rs. 1,999 – 3,999',
    subtitle: 'Auspicious traditional motifs & serene floral heritage framing.',
    thumbnail: '/themes/krishna.jpg',
    sampleUrl: 'https://krishna-five-blush.vercel.app/'
  },
  {
    id: 'royal-palace-resort',
    name: 'Royal Palace Resort',
    category: 'Royal & Resort',
    badge: 'Destination Hit',
    priceRange: 'Rs. 1,999 – 3,999',
    subtitle: 'Heritage palace aesthetic tailored for resort & multi-day celebrations.',
    thumbnail: '/themes/kresort.jpg',
    sampleUrl: 'https://kresort.wedwebstudio.in'
  },
  {
    id: 'maharaja-bespoke-suite',
    name: 'Maharaja Bespoke Suite',
    category: 'Destination Wedding',
    badge: 'Royal Bespoke • ₹9,999',
    priceRange: 'Royal Bespoke • ₹9,999',
    isBespoke: true,
    customizableNote: 'Customizable according to your wedding theme',
    subtitle: 'Grand palace destination suite with family videos & 3D photo gallery.',
    thumbnail: '/themes/maharaja.jpg',
    sampleUrl: 'https://rashikaran.wedwebstudio.in'
  },
  {
    id: 'ivory-heritage-union',
    name: 'Ivory Heritage Union',
    category: 'Traditional',
    badge: 'Family Classic',
    priceRange: 'Rs. 1,999 – 3,999',
    subtitle: 'Timeless ivory-and-gold family invitation with clear event cards.',
    thumbnail: '/themes/heritage.jpg',
    sampleUrl: 'https://arihantmaitri.wedwebstudio.in'
  },
  {
    id: 'modern-fusion-elegance',
    name: 'Modern Fusion Elegance',
    category: 'Modern',
    badge: 'Minimalist Chic',
    priceRange: 'Rs. 1,999 – 3,999',
    subtitle: 'Clean editorial layout ideal for modern & cross-cultural weddings.',
    thumbnail: '/storybook.jpg',
    sampleUrl: 'https://kevinvaidehi.wedwebstudio.in/'
  },
  {
    id: 'sacred-floral-mandap',
    name: 'Sacred Floral Mandap',
    category: 'Traditional',
    badge: 'Warm Floral',
    priceRange: 'Rs. 1,999 – 3,999',
    subtitle: 'Candlelit floral elegance crafted for warm family celebrations.',
    thumbnail: '/event_decor.jpg',
    sampleUrl: 'https://vasukibhakti.wedwebstudio.in'
  },
  {
    id: 'udaipur-sunset-story',
    name: 'Udaipur Sunset Story',
    category: 'Royal & Resort',
    badge: 'Romantic Dusk',
    priceRange: 'Rs. 1,999 – 3,999',
    subtitle: 'Dreamy sunset romance with smooth mobile scrolling & event maps.',
    thumbnail: '/moon.png',
    sampleUrl: 'https://purvi-weds-parth.pages.dev/'
  }
];

/**
 * VIDEO INVITATION SAMPLES — MIXED ORDER
 */
export const VIDEO_SAMPLES_2999 = [
  {
    id: 'v2999-1',
    name: 'Imperial Palace 3D Suite',
    tier: 'Royal 3D',
    tierDesc: '3D multi-event animation',
    src: '/videos/2999/invite-1.mp4',
    price: '₹2,999'
  },
  {
    id: 'v2999-2',
    name: 'Royal Multi-Event Story',
    tier: 'Royal 3D',
    tierDesc: '3D multi-event animation',
    src: '/videos/2999/invite-2.mp4',
    price: '₹2,999'
  },
  {
    id: 'v2999-3',
    name: 'Grand Udaipur Cinema Invite',
    tier: 'Royal 3D',
    tierDesc: '3D multi-event animation',
    src: '/videos/2999/invite-3.mp4',
    price: '₹2,999'
  },
  {
    id: 'v2999-4',
    name: 'Heritage Procession Reel',
    tier: 'Royal 3D',
    tierDesc: '3D multi-event animation',
    src: '/videos/2999/invite-4.mp4',
    price: '₹2,999'
  },
  {
    id: 'v2999-5',
    name: 'Signature Couture Motion',
    tier: 'Royal 3D',
    tierDesc: '3D multi-event animation',
    src: '/videos/2999/invite-5.mp4',
    price: '₹2,999'
  }
];

export const VIDEO_SAMPLES_1499 = [
  {
    id: 'v1499-1',
    name: 'Classic Royal Caricature',
    tier: 'Classic',
    tierDesc: 'HD WhatsApp video invite',
    src: '/videos/1499/invite-1.mp4',
    price: '₹1,499'
  },
  {
    id: 'v1499-2',
    name: 'Ivory Floral Save-the-Date',
    tier: 'Classic',
    tierDesc: 'HD WhatsApp video invite',
    src: '/videos/1499/invite-2.mp4',
    price: '₹1,499'
  },
  {
    id: 'v1499-3',
    name: 'Golden Mandap Motion Card',
    tier: 'Classic',
    tierDesc: 'HD WhatsApp video invite',
    src: '/videos/1499/invite-3.mp4',
    price: '₹1,499'
  },
  {
    id: 'v1499-4',
    name: 'Heritage Arch Invite',
    tier: 'Classic',
    tierDesc: 'HD WhatsApp video invite',
    src: '/videos/1499/invite-4.mp4',
    price: '₹1,499'
  },
  {
    id: 'v1499-5',
    name: 'Minimal Pastel Countdown',
    tier: 'Classic',
    tierDesc: 'HD WhatsApp video invite',
    src: '/videos/1499/invite-5.mp4',
    price: '₹1,499'
  },
  {
    id: 'v1499-6',
    name: 'Traditional Peacock Charm',
    tier: 'Classic',
    tierDesc: 'HD WhatsApp video invite',
    src: '/videos/1499/invite-6.mp4',
    price: '₹1,499'
  },
  {
    id: 'v1499-7',
    name: 'Marigold Festive Reel',
    tier: 'Classic',
    tierDesc: 'HD WhatsApp video invite',
    src: '/videos/1499/invite-7.mp4',
    price: '₹1,499'
  },
  {
    id: 'v1499-8',
    name: 'Blush Botanical Teaser',
    tier: 'Classic',
    tierDesc: 'HD WhatsApp video invite',
    src: '/videos/1499/invite-8.mp4',
    price: '₹1,499'
  },
  {
    id: 'v1499-9',
    name: 'Elegant Evening Invite',
    tier: 'Classic',
    tierDesc: 'HD WhatsApp video invite',
    src: '/videos/1499/invite-9.mp4',
    price: '₹1,499'
  }
];

export const ALL_VIDEO_SAMPLES = [
  VIDEO_SAMPLES_2999[0],
  VIDEO_SAMPLES_1499[0],
  VIDEO_SAMPLES_1499[1],
  VIDEO_SAMPLES_2999[1],
  VIDEO_SAMPLES_1499[2],
  VIDEO_SAMPLES_1499[3],
  VIDEO_SAMPLES_2999[2],
  VIDEO_SAMPLES_1499[4],
  VIDEO_SAMPLES_1499[5],
  VIDEO_SAMPLES_2999[3],
  VIDEO_SAMPLES_1499[6],
  VIDEO_SAMPLES_1499[7],
  VIDEO_SAMPLES_2999[4],
  VIDEO_SAMPLES_1499[8]
];

/**
 * WEBSITE PLANS: ₹1,999 / ₹3,999 / ₹9,999
 * All packages include "Unlimited text revisions" & "Hire your personal developer for your special day invitation"
 */
export const WEBSITE_PRICING_TIERS = [
  {
    id: 'essential-web',
    name: 'Essential Website',
    shortDesc: '1–2 Events • Maps & Countdown',
    subtitle: 'Hire your personal developer for a clean, fast 1–2 function wedding website.',
    priceINR: '₹1,999',
    priceUSD: '$59',
    delivery: '24–48 Hr Delivery',
    popular: false,
    features: [
      'Hire your personal developer for your special day invitation',
      'Any design from our Website Collection',
      '1 to 2 Ceremonies with timings & dress code',
      'Live Event Countdown + 1-Tap Google Maps Pin',
      'Mobile-first WhatsApp share link',
      'Unlimited text revisions',
      'Active hosting until 2 months after your wedding (no matter when we start)'
    ],
    ctaText: 'Book Website ₹1,999'
  },
  {
    id: 'signature-web',
    name: 'Signature Website',
    shortDesc: 'Unlimited Functions • RSVP, Gallery, Music & QR',
    subtitle: 'Hire your personal developer for a complete multi-day wedding website.',
    priceINR: '₹3,999',
    priceUSD: '$119',
    delivery: '24–48 Hr Delivery',
    popular: true,
    badge: 'MOST POPULAR',
    features: [
      'Hire your personal developer for your special day invitation',
      'Unlimited Wedding Functions & Ceremonies (Haldi, Mehendi, Sangeet, Pheras, Reception & more)',
      'Interactive Guest RSVP Form (headcount + Veg/Jain notes)',
      'HD Pre-Wedding Photo Gallery + Couple Story',
      'Background Instrumental Music Player',
      'Printable High-Res QR Code for invitation boxes',
      'Unlimited text revisions + Preview Approval before launch',
      'Active hosting until 2 months after your wedding (no matter when we start)'
    ],
    ctaText: 'Book Website ₹3,999'
  },
  {
    id: 'bespoke-web',
    name: 'Royal Bespoke Website',
    shortDesc: 'Destination Resort Theme • Videos • 3D Gallery • Unlimited Revisions',
    subtitle: 'Hire your personal developer for a destination resort-themed custom wedding website.',
    priceINR: '₹9,999',
    priceUSD: '$249',
    delivery: '48–72 Hr Delivery',
    popular: false,
    features: [
      'Hire your personal developer for your special day invitation',
      'Destination wedding & resort-themed bespoke website (customizable to your theme)',
      'Resort highlight videos, family welcome videos & custom videos included',
      'Interactive 3D Photo Gallery',
      'Personal Custom Domain (.com or .in) included',
      'Hotel stay, airport shuttle & travel concierge cards',
      'Unlimited text revisions & unlimited design revisions till satisfaction',
      'Active hosting until 2 months after your wedding (no matter when we start)'
    ],
    ctaText: 'Book Bespoke ₹9,999'
  }
];

/**
 * VIDEO INVITATION PLANS: ₹1,499 & ₹2,999
 */
export const VIDEO_PRICING_TIERS = [
  {
    id: 'classic-video',
    name: 'Classic Video Invite',
    subtitle: 'Elegant vertical HD motion invite ready to forward on WhatsApp.',
    priceINR: '₹1,499',
    priceUSD: '$39',
    delivery: '24–48 Hr Delivery',
    popular: false,
    features: [
      'Hire your personal developer for your special day invitation',
      'Choice of any ₹1,499 Classic Video sample',
      'Personalized names, dates, venues & family blessings',
      'Custom background music track of your choice',
      '1080p Full-HD WhatsApp & Instagram Reel format',
      'Unlimited text revisions before final export'
    ],
    ctaText: 'Book Video ₹1,499'
  },
  {
    id: 'royal-video',
    name: 'Royal 3D Video Invite',
    subtitle: 'Multi-scene 3D palace animation & bespoke caricature storytelling.',
    priceINR: '₹2,999',
    priceUSD: '$79',
    delivery: '48 Hr Delivery',
    popular: true,
    badge: 'ROYAL 3D',
    features: [
      'Hire your personal developer for your special day invitation',
      'Choice of any ₹2,999 Royal 3D Video sample',
      'Multi-event scenes (Haldi, Mehendi, Sangeet, Wedding)',
      'Rich 3D palace/architectural motion & couple caricatures',
      'Synced custom soundtrack + 1080p HD export',
      'Unlimited text revisions before final export'
    ],
    ctaText: 'Book Video ₹2,999'
  }
];

export const ESSENTIAL_FAQS = [
  {
    q: 'What is the difference between ₹1,999, ₹3,999, and ₹9,999 Wedding Websites?',
    a: '₹1,999 (Essential) covers 1–2 events with Google Maps & countdown. ₹3,999 (Signature) includes unlimited wedding functions, interactive RSVP, HD photo gallery, music, and a printable QR code. ₹9,999 (Royal Bespoke) is a destination resort-themed bespoke website customizable to your theme, with resort & family videos, a 3D photo gallery, custom .com/.in domain, and unlimited revisions till satisfaction.'
  },
  {
    q: 'Are text revisions really unlimited?',
    a: 'Yes! All packages—both Wedding Websites and Video Invitations—include unlimited text revisions so names, timings, and venue details are always 100% accurate.'
  },
  {
    q: 'How long does my wedding website stay live?',
    a: 'Your wedding website stays active until 2 months after your wedding function—no matter how many months in advance we start building it.'
  },
  {
    q: 'What is the difference between ₹1,499 and ₹2,999 Video Invitations?',
    a: '₹1,499 Classic Video Invites feature clean motion graphics and Save-the-Date styling. ₹2,999 Royal 3D Video Invites include multi-scene 3D palace animations, detailed multi-function sequences, and richer caricature storytelling.'
  },
  {
    q: 'Can I customize a Royal Bespoke Destination Wedding design to match my theme?',
    a: 'Yes! You hire your own personal developer for your special day invitation—we tailor colors, motifs, resort videos, and layouts to match your exact wedding theme.'
  }
];
