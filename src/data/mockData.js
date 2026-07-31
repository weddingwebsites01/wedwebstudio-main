export const TEMPLATES_DATA = [
  {
    id: 'royal-palace',
    name: 'Royal Palace Jaipur',
    category: 'Royal',
    tagline: 'Regal grandeur with intricate gold foil aesthetics & palace motifs.',
    heroImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80',
    mobileImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80',
    colorScheme: ['#C8A96A', '#1B1B1B', '#FAF8F5'],
    popular: true,
    features: ['Royal Mandap Animation', 'Multi-day Event Tabs', 'Palace Map Navigation', 'Guest Blessing Wall']
  },
  {
    id: 'minimal-romance',
    name: 'Minimalist Ivory',
    category: 'Minimal',
    tagline: 'Modern high-fashion editorial feel with clean typography & subtle motion.',
    heroImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80',
    mobileImage: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=600&q=80',
    colorScheme: ['#1B1B1B', '#666666', '#FAF8F5'],
    popular: false,
    features: ['Editorial Layout', 'Instant WhatsApp RSVP', 'Minimal Photo Gallery', 'Spotify Audio Player']
  },
  {
    id: 'floral-romance',
    name: 'Udaipur Garden Bloom',
    category: 'Floral',
    tagline: 'Soft pastel watercolours, delicate botanicals & floating petals.',
    heroImage: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=80',
    mobileImage: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=600&q=80',
    colorScheme: ['#D9A5A5', '#FAF8F5', '#886262'],
    popular: true,
    features: ['Petal Rain Animation', 'Love Story Timeline', 'Accommodation Booking', 'Dress Code Guide']
  },
  {
    id: 'traditional-heritage',
    name: 'Heritage Marigold',
    category: 'Traditional',
    tagline: 'Vibrant celebratory warmth with royal vermillion & brass accents.',
    heroImage: 'https://images.unsplash.com/photo-1545232979-fbf34fc30907?auto=format&fit=crop&w=1000&q=80',
    mobileImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=80',
    colorScheme: ['#B85042', '#E7E8D1', '#A77044'],
    popular: false,
    features: ['Traditional Music Stems', 'Custom QR Card', 'RSVP Dietary Filter', 'Gift Registry Link']
  },
  {
    id: 'luxury-velvet',
    name: 'Midnight Gold',
    category: 'Luxury',
    tagline: 'Sleek dark-mode luxury for evening galas & cocktail receptions.',
    heroImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
    mobileImage: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=600&q=80',
    colorScheme: ['#141414', '#C8A96A', '#333333'],
    popular: true,
    features: ['Glow Effects', 'Live Stream Link', 'VIP RSVP Passcode', 'Interactive Venue 3D']
  },
  {
    id: 'modern-riviera',
    name: 'Goa Coastal Sun',
    category: 'Modern',
    tagline: 'Effortless luxury destination vibe with warm sunlight & ocean hues.',
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    mobileImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80',
    colorScheme: ['#3A6073', '#F2ECE4', '#C8A96A'],
    popular: false,
    features: ['Flight & Hotel Concierge', 'Schedule Reminder', 'Live Weather Forecast', 'Guest Photo Pool']
  }
];

export const FEATURES_LIST = [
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
    title: 'Google Maps & Navigation',
    desc: 'Direct 1-click GPS navigation links for palace venues, hotels, and after-party spots.'
  },
  {
    id: 'gallery',
    icon: 'Image',
    title: 'HD Photo & Video Pool',
    desc: 'Curated high-res pre-wedding shoot gallery plus a live guest upload pool for wedding day captures.'
  },
  {
    id: 'story',
    icon: 'Heart',
    title: 'Interactive Love Story',
    desc: 'Share your journey from first glance to the proposal with an interactive visual timeline.'
  },
  {
    id: 'schedule',
    icon: 'Calendar',
    title: 'Multi-Day Event Itinerary',
    desc: 'Dedicated tabs for Haldi, Mehendi, Sangeet, Pheras, and Reception with dress code reminders.'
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
    title: 'Printable Luxury QR Cards',
    desc: 'High-resolution custom vector QR code to print inside physical box invitations & sweet boxes.'
  },
  {
    id: 'responsive',
    icon: 'Smartphone',
    title: '100% Mobile Optimized',
    desc: 'Engineered for smooth performance on every iPhone & Android device with zero lag.'
  },
  {
    id: 'domain',
    icon: 'Globe',
    title: 'Custom Domain Setup',
    desc: 'Personalized premium domain (e.g. www.aaravanddiya.com) active for 1 full year.'
  },
  {
    id: 'messages',
    icon: 'MessageSquareHeart',
    title: 'Digital Blessing Wall',
    desc: 'Collect heartfelt messages, audio wishes, and blessings from family and friends worldwide.'
  }
];

export const PRICING_TIERS = [
  {
    id: 'basic',
    name: 'Digital Save-The-Date',
    subtitle: 'Perfect for single-event celebrations & quick digital announcements.',
    priceINR: '₹7,999',
    priceUSD: '$99',
    delivery: '24 Hours Delivery',
    popular: false,
    features: [
      'Single Page Luxury Invitation',
      'Event Countdown Timer',
      'Venue Google Maps Integration',
      'WhatsApp One-Click Sharing',
      'Basic Mobile Responsive View',
      'Active for 6 Months',
      '1 Round of Revisions'
    ],
    ctaText: 'Get Save-The-Date'
  },
  {
    id: 'premium',
    name: 'Full Wedding Website Suite',
    subtitle: 'Our flagship multi-event luxury digital experience for modern couples.',
    priceINR: '₹18,999',
    priceUSD: '$249',
    delivery: '48 Hours Delivery',
    popular: true,
    badge: 'MOST POPULAR',
    features: [
      'Everything in Basic +',
      'Multi-Day Event Tabs (Haldi, Sangeet, Pheras, etc.)',
      'Interactive RSVP with Spreadsheet Sync',
      'High-Res Photo & Video Gallery',
      'Interactive "Our Story" Timeline',
      'Hotel & Accommodation Concierge Info',
      'Background Instrumental Music Player',
      'Guest Blessing Wall & Guestbook',
      'Custom Printable Luxury QR Code',
      'Unlimited Revisions Until Delivery',
      'Active for 1 Full Year'
    ],
    ctaText: 'Choose Premium Suite'
  },
  {
    id: 'luxury',
    name: 'Royal Bespoke Suite',
    subtitle: 'Tailor-made haute couture digital experience with custom domain & white-glove concierge.',
    priceINR: '₹34,999',
    priceUSD: '$449',
    delivery: '3-4 Days Bespoke',
    popular: false,
    features: [
      'Everything in Premium +',
      '100% Bespoke Custom Design & Animations',
      'Custom Premium Domain (e.g. www.aaravanddiya.com)',
      'Passcode Protected VIP Guest Access',
      'Live Stream YouTube / Zoom Integration',
      'Live Guest Photo Upload Pool',
      'Dedicated Wedding Concierge Support',
      'Instant WhatsApp Guest Reminders API',
      'Lifetime Hosting & Archival Download'
    ],
    ctaText: 'Book Bespoke Suite'
  }
];

export const COMPARISON_TABLE = [
  { feature: 'Multi-Event Schedule (Haldi, Sangeet, Wedding)', paper: '❌ Cluttered Text', pdf: '⚠️ Basic Static Text', web: '✅ Interactive Tabs & Dress Codes' },
  { feature: 'Interactive RSVP & Guest Tracking', paper: '❌ Manual Calls Required', pdf: '❌ Manual Messages', web: '✅ 1-Click Instant RSVP & Sheet Sync' },
  { feature: 'Live Venue GPS Maps Navigation', paper: '❌ Confusing Printed Map', pdf: '⚠️ Static Link', web: '✅ 1-Click Turn-By-Turn Navigation' },
  { feature: 'Photo & Video Gallery', paper: '❌ Impossible', pdf: '❌ Low Resolution', web: '✅ High-Res Album & Video Stream' },
  { feature: 'Instant WhatsApp & Digital Sharing', paper: '❌ Postal Delay / Lost Cards', pdf: '⚠️ Large File Attachment', web: '✅ Instant Link & Elegant Card Preview' },
  { feature: 'Background Music & Interactive Animations', paper: '❌ Static Paper', pdf: '❌ Static Document', web: '✅ Romantic Ambient Ragas & Petals' },
  { feature: 'Real-time Updates & Time Changes', paper: '❌ Re-printing Required', pdf: '❌ Re-sending File Required', web: '✅ Live Instant Update Anytime' },
  { feature: 'Guest Blessing Wall & Digital Guestbook', paper: '❌ Physical Book Only', pdf: '❌ Not Supported', web: '✅ Global Wishes & Audio Notes' },
  { feature: 'Environmental Impact', paper: '❌ Paper Waste', pdf: '✅ Eco-Friendly', web: '✅ 100% Eco-Friendly Luxury' }
];

export const PORTFOLIO_ITEMS = [
  {
    id: 'portfolio-1',
    couple: 'Ananya & Vikram',
    venue: 'Umaid Bhawan Palace, Jodhpur',
    guests: '450 Guests',
    theme: 'Royal Palace Gold',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    testimonial: 'WedWebStudio created our dream website! Our NRI guests loved the interactive maps and multi-day itinerary.',
    link: '#demo'
  },
  {
    id: 'portfolio-2',
    couple: 'Rohan & Meera',
    venue: 'Taj Lake Palace, Udaipur',
    guests: '300 Guests',
    theme: 'Floral Romance',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
    link: '#demo'
  },
  {
    id: 'portfolio-3',
    couple: 'Karan & Tanya',
    venue: 'Taj Falaknuma, Hyderabad',
    guests: '600 Guests',
    theme: 'Midnight Gold Luxury',
    image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80',
    link: '#demo'
  },
  {
    id: 'portfolio-4',
    couple: 'Dev & Natasha',
    venue: 'Alila Fort Bishangarh, Jaipur',
    guests: '250 Guests',
    theme: 'Minimalist Ivory',
    image: 'https://images.unsplash.com/photo-1545232979-fbf34fc30907?auto=format&fit=crop&w=800&q=80',
    link: '#demo'
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Pooja & Siddharth',
    location: 'Mumbai & London',
    venue: 'Oberoi Udaivilas, Udaipur',
    quote: 'We had 400 guests coming from 8 countries. WedWebStudio made RSVP management and accommodation details effortless. The design looked like an Apple product for weddings!',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5
  },
  {
    id: 2,
    name: 'Riddhi & Varun',
    location: 'Delhi NCR',
    venue: 'Rambagh Palace, Jaipur',
    quote: 'Delivered in less than 24 hours! Every single relative messaged us saying it was the most elegant invitation they had ever seen. 10/10 recommendation.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5
  },
  {
    id: 3,
    name: 'Shloka & Armaan',
    location: 'Bengaluru & Singapore',
    venue: 'JW Marriott Resort, Goa',
    quote: 'The team customized our Mandap animation and added background sitar music. It created an emotional bridge for guests before the big day.',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    rating: 5
  }
];

export const FAQ_ITEMS = [
  {
    q: 'How fast will my wedding website be ready?',
    a: 'Our Save-the-Date templates are delivered within 24 hours. Full Wedding Website Suites are delivered within 48 hours after receiving your photos and event details.'
  },
  {
    q: 'Can guests RSVP directly on the website?',
    a: 'Yes! Guests can submit their RSVP status, dietary preferences, and plus-one counts with 1 click. You get instant updates synced to a private Google Sheet or WhatsApp notification.'
  },
  {
    q: 'How do I share the website with my guests?',
    a: 'You will receive a custom link (e.g. wedweb.studio/aarav-diya) and a downloadable high-res QR code image. You can share it directly on WhatsApp, Email, or print the QR code inside physical invite boxes.'
  },
  {
    q: 'Can we password protect our website for privacy?',
    a: 'Absolutely. We offer passcode protection so only guests with your secret pin can view venue locations, phone numbers, and private photo galleries.'
  },
  {
    q: 'How long will our wedding website stay active online?',
    a: 'Our standard websites stay live for 1 full year after your wedding date. Royal Bespoke packages include lifetime archival hosting so you can relive your memories forever.'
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
    title: 'Top 10 Royal Palaces in Rajasthan for Destination Weddings 2026',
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
