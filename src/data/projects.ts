import type { Project, Service } from '@/types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'Jutech',
    category: 'Branding',
    image: '/images/Jutech.jpg',
    description: 'Crafted a bold, industrial brand identity for Jutech Horizon Developments, featuring a powerful hard hat logo, a refined color palette of navy blue, gray, and gold, and versatile applications across ID cards, digital mockups, and heavy-duty vehicle branding.',
  },
  {
    id: '2',
    title: '366 Days',
    category: 'Album Cover',
    image: '/images/366 Days.jpg',
    description: 'A bold, atmospheric album cover for Feychi, visualizing time, motion, and global presence through cosmic textures, a stylized Earth, and smoke typography, reflecting longevity, evolution, and artistic journey.',
  },
  {
    id: '3',
    title: 'IMABEATDUHPARTY',
    category: 'Branding',
    image: '/images/at-the-party.jpg',
    description: 'A bold brand identity for IMABEATDUHPARTY, featuring a striking red bunny mark symbolizing energy, rebellion, and underground culture.',
  },
  {
    id: '4',
    title: 'E No Sad',
    category: 'Album Cover',
    image: '/images/E No Sad.jpg',
    description: 'Created a vibrant, authentic social media visual for the track "E No Sad" by Lawly Cho ft. Yu Flazzy & Xproff, capturing the energetic and motivational vibe of the song through a realistic iMessage conversation mockup.',
  },
  {
    id: '5',
    title: 'REDMUR Digitals',
    category: 'Branding',
    image: '/images/Redmur.jpg',
    description: 'Designed a sleek, modern minimalist brand identity for Redmur, centered on a sharp, abstract symbol paired with the strong Archivio typeface. Applied across apparel, merchandise, signage, and premium packaging for a premium, unified look.',
  },
  {
    id: '6',
    title: 'Painful Love',
    category: 'Album Cover',
    image: '/images/Painful Love.jpg',
    description: 'Designed a dramatic and emotional album cover for "Painful Love" by Meechgan & Big Veey, featuring a shattered glass heart, a deep red rose, and moody lighting to powerfully convey themes of heartbreak and passion.',
  },
];

export const services: Service[] = [
  {
    id: 'branding',
    name: 'Branding',
    description: 'Comprehensive brand identity solutions',
    tiers: [
      {
        id: 'Bronze Pack',
        name: 'Bronze Pack',
        price: 150,
        usdPrice: '$150',
        description: 'Perfect for startups and small businesses',
        features: [
          '2-3 logo concept',
          '1 final logo',
          'Basic color palette',
          'Simple typography',
          'Basic guidelines (2-4 pages)',
          '3-5 mockups',
          '1-2 revisions'
        ],
      },
      {
        id: 'Silver Pack',
        name: 'Silver Pack',
        price: 350,
        usdPrice: '$350',
        description: 'Ideal for growing brands',
        features: [
          '4-6 logo concepts',
          '2-3 logo variations',
          'Full color palette',
          'Typography system',
          'Comprehensive guidelines (8-12 pages)',
          'Stationery suite',
          'Social media templates (3-5)',
          '10+ mockups',
          '3-4 revisions'
        ],
      },
      {
        id: 'Gold Pack',
        name: 'Gold Pack',
        price: 550,
        usdPrice: '$550',
        description: 'Complete brand system',
        features: [
          '8+ logo concepts',
          'Multiple lockups/submarks',
          'Advanced visuals (icons/patterns)',
          'Full brand architecture',
          'Extensive guidelines (15+ pages)',
          'Packaging/signage concepts',
          'Basic animation guidelines',
          '5+ revisions'
        ],
      },
      {
        id: 'Logo Only',
        name: 'Logo Only',
        price: 40,
        usdPrice: '$40',
        description: 'Perfect for small businesses/individuals',
        features: [
          '3 logo concept',
          '1 final logo',
          'Vector files (AI, EPS, SVG, PNG)',
          '1-2 revisions'
        ],
      },
    ],
  },
  {
    id: 'album-cover',
    name: 'Album Covers',
    description: 'Stunning artwork for your music',
    tiers: [
      {
        id: 'Basic Cover',
        name: 'Basic Cover',
        price: 20,
        usdPrice: '$20',
        description: 'Simple and effective design',
        features: [
          '1 concept design',
          'Basic photo manipulation or typography cover',
          '1 revision',
          '2-3 days delivery',
          'Standard resolution (3000x3000px)',
        ],
      },
      {
        id: 'Standard Cover (EP)',
        name: 'Standard Cover (EP)',
        price: 50,
        usdPrice: '$50',
        description: 'Enhanced visual composition',
        features: [
          '2 concepts',
          'Advanced photo manipulation or custom typography cover',
          'Typography styling (custom type treatment)',
          '3 revisions',
          '3-5 days delivery',
          'High resolution (3000x3000px)',
        ],
      },
      {
        id: 'Premium Cover',
        name: 'Premium Cover',
        price: 100,
        usdPrice: '$100',
        description: 'Cinematic advanced design',
        features: [
          '3+ concepts',
          'Full art direction (mood, story, visual theme)',
          'Advanced photo manipulation or custom illustration cover',
          'Typography styling (custom type treatment)',
          'Unlimited revisions',
          '5-7 days delivery',
          'High resolution (3000x3000px) with commercial use license',
          'Social media promo variants (2-3)'
        ],
      },
    ],
  },
];

export const navItems: { id: string; label: string; href: string }[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];
