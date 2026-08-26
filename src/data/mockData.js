import {
  SITE_CONFIG,
  DEMO_WEBSITES,
  PRICING_TIERS,
  ESSENTIAL_FAQS,
  getWhatsAppLink
} from '../config/siteConfig';

export {
  SITE_CONFIG,
  DEMO_WEBSITES,
  PRICING_TIERS,
  ESSENTIAL_FAQS as FAQ_ITEMS,
  getWhatsAppLink
};

export const FEATURES_LIST = [
  {
    id: 'rsvp',
    icon: 'CheckCircle2',
    title: 'Instant RSVP Management',
    desc: 'Seamless guest confirmation with dietary preferences, plus-one management, and instant sync.'
  },
  {
    id: 'countdown',
    icon: 'Clock',
    title: 'Live Event Countdown',
    desc: 'An elegant real-time timer building anticipation for your special day.'
  },
  {
    id: 'maps',
    icon: 'MapPin',
    title: 'Google Maps Navigation',
    desc: 'Direct 1-click GPS navigation links for palace venues, resorts, and hotels.'
  },
  {
    id: 'gallery',
    icon: 'Image',
    title: 'HD Photo Gallery',
    desc: 'Curated high-res pre-wedding shoot album plus guest photo sharing.'
  },
  {
    id: 'story',
    icon: 'Heart',
    title: 'Interactive Love Story',
    desc: 'Share your journey from first glance to proposal with a visual timeline.'
  },
  {
    id: 'schedule',
    icon: 'Calendar',
    title: 'Multi-Day Event Timeline',
    desc: 'Dedicated itinerary for Haldi, Mehendi, Sangeet, Pheras, and Reception with dress codes.'
  },
  {
    id: 'music',
    icon: 'Music',
    title: 'Background Audio Player',
    desc: 'Autoplay romantic instrumental melodies as guests view your invitation.'
  },
  {
    id: 'qr',
    icon: 'QrCode',
    title: 'Printable QR Code',
    desc: 'High-resolution custom vector QR code to print inside physical invite boxes.'
  }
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

export const PORTFOLIO_ITEMS = [
  {
    id: 'portfolio-1',
    couple: 'Ananya & Vikram',
    venue: 'Umaid Bhawan Palace, Jodhpur',
    theme: 'Elegant Suite',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    demoUrl: 'https://demo.wedwebstudio.in'
  },
  {
    id: 'portfolio-2',
    couple: 'Rohan & Meera',
    venue: 'Taj Lake Palace, Udaipur',
    theme: 'Luxury Suite',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    demoUrl: 'https://kresort.wedwebstudio.in'
  },
  {
    id: 'portfolio-3',
    couple: 'Karan & Tanya',
    venue: 'Taj Falaknuma, Hyderabad',
    theme: 'Moon Suite',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
    demoUrl: 'https://moon.wedwebstudio.in'
  },
  {
    id: 'portfolio-4',
    couple: 'Dev & Natasha',
    venue: 'Alila Fort Bishangarh, Jaipur',
    theme: 'Storybook Suite',
    image: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=800&q=80',
    demoUrl: 'https://storybook.wedwebstudio.in'
  }
];
