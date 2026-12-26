import { ProductItem } from '../types';

export const PRODUCTS: ProductItem[] = [
  {
    id: 'buy',
    label: 'PILLAR BUY',
    name: 'Pillar Buy',
    status: 'LIVE',
    description:
      'Shop verified African merchants with instant checkout and flexible credit.',
    ctaLabel: 'Visit Pillar Buy →',
    ctaType: 'info',
    modalHeading: 'Pillar Buy is live',
    modalBody:
      'Checkout and merchant-backed credit across verified African retailers. Request merchant onboarding or buyer access below.',
    url: 'https://pillarbuy.vercel.app/',
    previewImage: '/previews/buy.jpg'
  },
  {
    id: 'kobo',
    label: 'KOBO BY PILLAR',
    name: 'Kobo by Pillar',
    status: 'EARLY ACCESS',
    description:
      'A real-time credit scoring API that banks and lenders call to vet borrowers using verified trade and income data.',
    ctaLabel: 'Visit Kobo by Pillar →',
    ctaType: 'waitlist',
    modalHeading: 'Kobo by Pillar — API Early Access',
    modalBody:
      'Kobo is a credit scoring API for banks and lenders vetting loan applicants—we do not handle money. Leave your email to request early API access.',
    url: 'https://kobo-ashen.vercel.app/',
    previewImage: '/previews/kobo.jpg'
  },
  {
    id: 'jobs',
    label: 'JOBS BY PILLAR',
    name: 'Jobs by Pillar',
    status: 'COMING SOON',
    description:
      "Connecting verified talent and payroll infrastructure across Africa's fastest-growing businesses.",
    ctaLabel: 'Visit Jobs by Pillar →',
    ctaType: 'waitlist',
    modalHeading: 'Jobs by Pillar Waitlist',
    modalBody:
      'Verified hiring and salary-linked financial infrastructure. Join the list for launch access.',
    url: 'https://jobs-taupe.vercel.app/',
    previewImage: '/previews/jobs.jpg'
  }
];
