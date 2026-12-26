import { NavItem } from '../types';

export const DEFAULT_STATEMENT =
  'pillar builds infrastructure for African commerce and credit';

export const TOP_NAV_ITEMS: NavItem[] = [
  {
    id: 'about',
    label: 'ABOUT',
    eyebrow: 'PILLAR TECHNOLOGIES',
    title: 'Financial rails for the African real economy.',
    paragraphs: [
      'Pillar Technologies builds foundational commerce, credit, and workforce infrastructure designed for high-trust transactions across African markets.',
      'Our systems connect merchants, consumers, and employers on unified verification and settlement layers.'
    ],
    contact: 'hello@pillar.africa'
  },
  {
    id: 'ecosystem',
    label: 'ECOSYSTEM',
    eyebrow: 'PILLAR ECOSYSTEM',
    title: 'Three interlocking products, one credit layer.',
    paragraphs: [
      'Each product in the Pillar ecosystem operates independently while sharing verified identity, payment, and underwriting primitives.'
    ]
  },
  {
    id: 'careers',
    label: 'CAREERS',
    eyebrow: 'CAREERS AT PILLAR',
    title: 'Small teams building enduring infrastructure.',
    paragraphs: [
      'We hire engineers, risk architects, and product builders in Lagos, Nairobi, London, and remote across Africa.',
      'We value clarity of thought, high ownership, and quiet execution.'
    ],
    contact: 'careers@pillar.africa'
  },
  // {
  //   id: 'investors',
  //   label: 'INVESTORS',
  //   eyebrow: 'INVESTOR RELATIONS',
  //   title: 'Long-term capital and institutional discipline.',
  //   paragraphs: [
  //     'Pillar Technologies is backed by institutional partners aligned with durable unit economics and regulated credit expansion across African corridors.'
  //   ],
  //   contact: 'ir@pillar.africa'
  // },
  // {
  //   id: 'legal',
  //   label: 'LEGAL',
  //   eyebrow: 'LEGAL & COMPLIANCE',
  //   title: 'Operating with clarity and regulatory rigor.',
  //   paragraphs: [
  //     'Pillar Technologies partners with licensed financial institutions and payment processors across operating jurisdictions.',
  //     'All commercial credit facilities are subject to local KYC, AML, and underwriting standards.'
  //   ]
  // },
  // {
  //   id: 'privacy',
  //   label: 'PRIVACY',
  //   eyebrow: 'DATA & PRIVACY',
  //   title: 'Minimal collection. Strict cryptographic stewardship.',
  //   paragraphs: [
  //     'We collect only the identity and transaction telemetry strictly required to verify users, settle payments, and underwrite credit responsibly.',
  //     'Personal records are never sold to third-party brokers.'
  //   ],
  //   contact: 'privacy@pillar.africa'
  // }
];
