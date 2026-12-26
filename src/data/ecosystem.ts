import { EcosystemContent } from '../types';

export const ECOSYSTEM_CONTENT: EcosystemContent = {
  eyebrow: 'THE PILLAR ECOSYSTEM',
  headline: 'Three independent products. One connected infrastructure.',
  intro:
    'Every service under Pillar is engineered to stand on its own—with no forced bundles and no lock-in. Use a single product, and it solves an immediate problem. Use more than one, and the entire system works harder for you.',
  independentHeading: 'Independent by Design',
  products: [
    {
      id: 'buy',
      name: 'Pillar Buy',
      subtitle: 'Direct B2B Wholesale Commerce',
      status: 'LIVE',
      metricTag: '01 / COMMERCE',
      description:
        'Manufacturers and distributors list inventory directly; retailers order without middlemen, opaque pricing, or fragmented supply chains. Even if you never touch another Pillar service, Pillar Buy is a faster, more transparent way to stock and run a business.'
    },
    {
      id: 'kobo',
      name: 'Kobo by Pillar',
      subtitle: 'Real-Time Credit Scoring API',
      status: 'EARLY ACCESS',
      metricTag: '02 / SCORING API',
      description:
        'A credit scoring API built for banks and lenders vetting Nigerian traders and everyday earners whose cash flow is real. Kobo does not handle money or disburse loans—it evaluates verified financial activity to return a live credit score lenders can query during underwriting.'
    },
    {
      id: 'jobs',
      name: 'Jobs by Pillar',
      subtitle: 'Verified Employment Marketplace',
      status: 'COMING SOON',
      metricTag: '03 / WORK',
      description:
        'Employers connect with vetted talent, and workers access legitimate roles with transparent compensation. On its own, it is a reliable platform for getting hired and maintaining a verified work record.'
    }
  ],
  togetherHeading: 'Stronger Together',
  togetherIntro:
    'When these services interact, they form a closed economic loop that converts everyday work and commerce into measurable financial trust.',
  flows: [
    {
      id: 'trade',
      index: '01',
      title: 'Trade unlocks capital',
      fromId: 'buy',
      toId: 'kobo',
      signalLabel: 'VERIFIED ORDERS → LIVE CREDIT SCORE',
      description:
        'Every wholesale order placed on Pillar Buy builds a verified transaction history. Kobo by Pillar converts that activity into a real-time credit score that banks can call via API when vetting retailers for restock loans.'
    },
    {
      id: 'work',
      index: '02',
      title: 'Work builds credit',
      fromId: 'jobs',
      toId: 'kobo',
      signalLabel: 'VERIFIED INCOME → LENDER API',
      description:
        'Verified employment and consistent income through Jobs by Pillar feed into Kobo by Pillar, giving banks a data-backed credit score to vet salaried loan applicants from day one.'
    },
    {
      id: 'capital',
      index: '03',
      title: 'Capital fuels growth',
      fromId: 'kobo',
      toId: 'buy',
      signalLabel: 'BANK APPROVALS → LARGER RESTOCKS',
      description:
        'As Kobo’s credit scoring API helps banks vet and approve loans with confidence, retailers return to Pillar Buy for larger restocks—accelerating inventory turnover for distributors and strengthening margins.'
    }
  ]
};
