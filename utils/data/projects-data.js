import ayla from '/public/image/ayla.jpg';
import crefin from '/public/image/crefin.jpg';
import realEstate from '/public/image/real-estate.jpg';
import travel from '/public/image/travel.jpg';
import screen from '/public/image/screen.png';

export const projectsData = [
  {
    id: 1,
    name: 'Bango Pure – Carbon Sustainability Platform',
    tagline: 'Enterprise Green Tech & Carbon Footprint Management',
    description: 'An enterprise sustainability portal engineered for Bango Pure to calculate, track, and offset industrial carbon emissions. Designed with high-performance interactive dashboards, ESG reporting tools, carbon credit transaction tracking, and dynamic visual analytics to accelerate zero-emission goals.',
    tools: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Chart.js', 'REST APIs'],
    role: 'Senior Frontend Developer',
    category: 'Green Tech & Enterprise',
    highlights: [
      'Interactive carbon footprint calculator and live emissions monitoring',
      'ESG compliance reports generation and carbon credit transaction ledger',
      'High-performance data visualization with responsive analytics graphs',
      'Scalable TypeScript architecture with modular Zustand state stores'
    ],
    code: '',
    demo: '',
    image: screen,
  },
  {
    id: 2,
    name: 'Learn Local – School & Ambassador Platform',
    tagline: 'EdTech & Ambassador Management Ecosystem',
    description: 'A comprehensive multi-role school management platform connecting school ambassadors, attendees, and parents. Features modular architecture for attendee profiles, family details, experiences, digital wallet, and an educational resource library with sub-second page performance.',
    tools: ['React.js', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'JWT Auth', 'Custom Hooks'],
    role: 'Frontend Developer',
    category: 'EdTech & Management',
    highlights: [
      'Dynamic role-based dashboards for Ambassador, Attendee, and Parent panels',
      'Complete JWT auth cycle with OTP verification, session management, and password recovery',
      'Reusable UI component system with custom hooks for centralized business logic',
      'Lazy loading and route-based code splitting for optimized loading speeds'
    ],
    code: '',
    demo: '',
    image: ayla,
  },
  {
    id: 3,
    name: 'Halal Table – UK Restaurant Management Suite',
    tagline: 'FoodTech & Operational SaaS for UK Restaurants',
    description: 'A full-scale restaurant management system tailored for UK Halal-certified dining establishments. Built dual dedicated panels for Admin and Vendors, handling restaurant onboarding, approval workflows, dynamic menus CRUD, opening/closing schedule slots, and real-time customer messaging.',
    tools: ['React.js', 'Material UI (MUI)', 'React Hook Form', 'Firebase Realtime', 'JWT Auth'],
    role: 'Frontend Developer',
    category: 'SaaS & Operations',
    highlights: [
      'Dual dedicated portals for Admin approval workflows and Vendor restaurant controls',
      'Firebase integration for real-time customer support chat and instant order alerts',
      'Dynamic menu and cuisine CRUD with fine-grained operating hours customization',
      'Clean architecture separating features/admin and features/vendor concerns'
    ],
    code: '',
    demo: '',
    image: realEstate,
  },
  {
    id: 4,
    name: 'Total Wireless – Social E-Commerce Hub',
    tagline: 'Social Commerce & Digital Marketplace',
    description: 'An innovative social-driven e-commerce platform integrated directly with Facebook, Instagram, and TikTok. Allows merchants to set up digital storefronts, list inventory, and publish promotional reels straight to social channels to supercharge organic discoverability and conversions.',
    tools: ['React.js', 'Redux', 'Tailwind CSS', 'Social APIs (TikTok/FB/IG)', 'REST APIs'],
    role: 'Frontend Developer',
    category: 'E-Commerce & Social',
    highlights: [
      'Social media API integrations for streamlined OAuth login and multi-platform reel broadcasting',
      'Admin portal for centralized user management, scheduled content, and moderation',
      'Optimized media pipeline delivering high-definition video previews without layout shift',
      'Responsive mobile-first storefront with fluid cart and checkout flow'
    ],
    code: '',
    demo: '',
    image: travel,
  },
  {
    id: 5,
    name: 'Lotus Pro – Luxury E-Commerce & Booking Platform',
    tagline: 'Modern Furniture Sales & Availability Engine',
    description: 'A high-end furniture retail and booking platform offering dynamic pricing matrices, real-time inventory queries, multi-currency support, and Stripe checkout. Includes synchronized Admin, Vendor, and Customer panels plus a companion responsive web app.',
    tools: ['React.js', 'Redux Toolkit', 'Stripe Payments', 'Firebase Chat', 'MUI', 'Tailwind CSS'],
    role: 'Frontend Developer',
    category: 'E-Commerce & FinTech',
    highlights: [
      'Dynamic booking and tiered pricing flows with real-time stock availability verification',
      'Secure Stripe payment integration supporting cards, digital wallets, and automated receipts',
      'Real-time customer-vendor communication via integrated Firebase chat channels',
      'Comprehensive inventory management, order tracking, and sales analytics dashboard'
    ],
    code: '',
    demo: '',
    image: crefin,
  }
];
