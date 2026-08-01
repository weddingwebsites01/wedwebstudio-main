import {
  SITE_CONFIG,
  DEMO_TEMPLATES,
  PRICING_TIERS,
  PORTFOLIO_ITEMS,
  getWhatsAppLink
} from '../config/siteConfig';

export {
  SITE_CONFIG,
  DEMO_TEMPLATES as TEMPLATES_DATA,
  PRICING_TIERS,
  PORTFOLIO_ITEMS,
  getWhatsAppLink
};

export const FEATURES_LIST = SITE_CONFIG.trustCards ? [
  {
    id: 'rsvp',
    icon: 'CheckCircle2',
    title: 'Instant RSVP Management',
    desc: 'Seamless guest confirmation with dietary preferences, plus-one management, and real-time Google Sheet sync.'
  },
  {
    id: 'countdown',
    icon: 'Clock',
    title: 'Live Event Countdown',
    desc: 'An elegant real-time timer building anticipation for your sacred vows down to the precise second.'
  },
  {
    id: 'maps',
    icon: 'MapPin',
    title: 'Google Maps Navigation',
    desc: 'Direct 1-click GPS navigation links for palace venues, hotels, and after-party spots.'
  },
  {
    id: 'gallery',
    icon: 'Image',
    title: 'HD Photo Gallery',
    desc: 'Curated high-res pre-wedding shoot gallery plus a live guest photo upload pool for wedding day captures.'
  },
  {
    id: 'story',
    icon: 'Heart',
    title: 'Interactive Love Story',
    desc: 'Share your journey from first glance to proposal with an interactive visual timeline.'
  },
  {
    id: 'schedule',
    icon: 'Calendar',
    title: 'Multi-Day Event Timeline',
    desc: 'Dedicated itinerary for Haldi, Mehendi, Sangeet, Pheras, and Reception with dress code reminders.'
  },
  {
    id: 'accommodation',
    icon: 'Building2',
    title: 'Hotel & Travel Details',
    desc: 'Help outstation guests with room allocations, airport pickup contacts, and local city guides.'
  },
  {
    id: 'music',
    icon: 'Music',
    title: 'Background Audio Player',
    desc: 'Autoplay romantic instrumental ragas or custom acoustic melodies as guests view your invitation.'
  },
  {
    id: 'qr',
    icon: 'QrCode',
    title: 'Printable QR Code',
    desc: 'High-resolution custom vector QR code to print inside physical box invitations & sweet boxes.'
  },
  {
    id: 'responsive',
    icon: 'Smartphone',
    title: '100% Mobile Friendly',
    desc: 'Engineered for smooth performance on every iPhone & Android device with zero lag.'
  },
  {
    id: 'domain',
    icon: 'Globe',
    title: 'Custom Domain Setup',
    desc: 'Personalized domain (e.g. www.aaravanddiya.com) active for 1 full year.'
  },
  {
    id: 'messages',
    icon: 'MessageSquareHeart',
    title: 'Digital Blessing Wall',
    desc: 'Collect heartfelt messages, audio wishes, and blessings from family and friends worldwide.'
  }
] : [];

export const COMPARISON_TABLE = [
  { feature: 'Multi-Day Event Timeline (Haldi, Sangeet, Wedding)', paper: '❌ Cluttered Text', pdf: '⚠️ Basic Static Text', web: '✅ Interactive Tabs & Dress Codes' },
  { feature: 'Interactive RSVP & Guest Tracking', paper: '❌ Manual Calls Required', pdf: '❌ Manual Messages', web: '✅ 1-Click Instant RSVP & Sheet Sync' },
  { feature: 'Live Venue Google Maps Navigation', paper: '❌ Confusing Printed Map', pdf: '⚠️ Static Link', web: '✅ 1-Click Turn-By-Turn Navigation' },
  { feature: 'Photo & Video Gallery', paper: '❌ Impossible', pdf: '❌ Low Resolution', web: '✅ High-Res Album & Video Stream' },
  { feature: 'Instant WhatsApp Sharing', paper: '❌ Postal Delay / Lost Cards', pdf: '⚠️ Large File Attachment', web: '✅ Instant Link & Elegant Card Preview' },
  { feature: 'Background Music & Motion', paper: '❌ Static Paper', pdf: '❌ Static Document', web: '✅ Romantic Ambient Ragas' },
  { feature: 'Real-time Updates & Time Changes', paper: '❌ Re-printing Required', pdf: '❌ Re-sending File Required', web: '✅ Live Instant Update Anytime' },
  { feature: 'Digital Blessing Wall & Guestbook', paper: '❌ Physical Book Only', pdf: '❌ Not Supported', web: '✅ Global Wishes & Audio Notes' },
  { feature: 'Environmental Impact', paper: '❌ Paper Waste', pdf: '✅ Eco-Friendly', web: '✅ 100% Eco-Friendly' }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Pooja & Siddharth',
    location: 'Mumbai & London',
    venue: 'Oberoi Udaivilas, Udaipur',
    quote: 'We had 400 guests coming from 8 countries. WedWebStudio made RSVP management and accommodation details effortless. The design looked modern, elegant, and high-end!',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    rating: 5
  },
  {
    id: 2,
    name: 'Riddhi & Varun',
    location: 'Delhi NCR',
    venue: 'Rambagh Palace, Jaipur',
    quote: 'Delivered in less than 24 hours! Every single relative messaged us saying it was the most beautiful invitation they had ever seen. 10/10 recommendation.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    rating: 5
  },
  {
    id: 3,
    name: 'Shloka & Armaan',
    location: 'Bengaluru & Singapore',
    venue: 'JW Marriott Resort, Goa',
    quote: 'The team customized our Mandap animation and added background sitar music. It created an emotional bridge for guests before the big day.',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
    rating: 5
  }
];

export const FAQ_ITEMS = [
  {
    q: 'How fast will my wedding website be ready?',
    a: 'Our Starter and Premium wedding websites are delivered within 24 hours after receiving your photos and event details.'
  },
  {
    q: 'Can guests RSVP directly on the website?',
    a: 'Yes! Guests can submit their RSVP status, dietary preferences, and plus-one counts with 1 click. You get instant updates synced to a private Google Sheet or WhatsApp notification.'
  },
  {
    q: 'How do I share the website with my guests?',
    a: 'You will receive a custom link and a downloadable high-res QR code image. You can share it directly on WhatsApp, Email, or print the QR code inside physical invite boxes.'
  },
  {
    q: 'Can we password protect our website for privacy?',
    a: 'Absolutely. We offer passcode protection so only guests with your secret pin can view venue locations, phone numbers, and private photo galleries.'
  },
  {
    q: 'How long will our wedding website stay active online?',
    a: 'Starter packages are active for 6 months. Premium packages stay live for 1 full year after your wedding date. Royal packages include lifetime archival hosting.'
  },
  {
    q: 'Can we request changes after the website is delivered?',
    a: 'Yes! We offer unlimited text and timing revisions until your wedding day. If an event timing shifts by 30 minutes, simply message us on WhatsApp and we update it live instantly.'
  }
];

export const BLOG_POSTS = [
  {
    id: 'digital-invite-etiquette',
    title: 'Digital Wedding Invitation Etiquette: The Modern Indian Couple Guide',
    excerpt: 'How to transition gracefully from physical cards to interactive digital suites without offending traditional elders.',
    date: 'July 2026',
    readTime: '4 min read',
    tag: 'Etiquette',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'top-destination-venues',
    title: 'Top 10 Palaces in Rajasthan for Destination Weddings 2026',
    excerpt: 'A curated breakdown of Umaid Bhawan, Udaivilas, Rambagh Palace, and Fort Bishangarh with navigation logistics.',
    date: 'June 2026',
    readTime: '6 min read',
    tag: 'Venues',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'rsvp-management-hacks',
    title: 'How to Get 95% RSVP Response Rates for 400+ Wedding Guests',
    excerpt: 'Simple digital strategies using automated WhatsApp reminders and multi-event dietary preference forms.',
    date: 'June 2026',
    readTime: '5 min read',
    tag: 'Planning',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80'
  }
];
