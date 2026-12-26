import { AboutContent } from '../types';

export const ABOUT_CONTENT: AboutContent = {
  eyebrow: 'ABOUT PILLAR',
  lead: 'Pillar builds the infrastructure for how Africa works, trades, and borrows.',
  originHeading: 'How the idea started',
  originParagraphs: [
    'Pillar didn’t begin as an umbrella brand. It started with a single, practical problem: connecting manufacturers and distributors directly to the retailers who keep local markets moving.',
    'While building that commerce layer—what is now Pillar Buy—we ran into the real bottleneck holding businesses back. Moving goods is only half the equation. Retailers with proven, consistent sales still couldn’t access straightforward capital to restock. At the same time, everyday earners outside the wholesale market faced the exact same wall: no reliable way to turn their actual work and income into financial trust.'
  ],
  loopCallout:
    'We realized these weren’t three separate problems. They were one connected loop.',
  loopItems: [
    {
      id: 'buy',
      label: 'PILLAR BUY',
      description: 'Pillar Buy powers direct B2B wholesale commerce.'
    },
    {
      id: 'jobs',
      label: 'JOBS BY PILLAR',
      description:
        'Jobs by Pillar connects talent to employers and verifies real income.'
    },
    {
      id: 'kobo',
      label: 'KOBO BY PILLAR',
      description:
        'Kobo by Pillar turns that verified trade and employment data into a real-time credit scoring API that banks call when vetting borrowers.'
    }
  ],
  loopClosing:
    'Instead of building isolated apps, we restructured everything under Pillar—a single ecosystem where working and trading automatically unlock access to credit.',
  teamHeading: 'Built by a small team',
  teamParagraphs: [
    'Pillar is not backed by a bloated corporate hierarchy or designed by committees. It is being engineered from the ground up in Nigeria by a small, focused team of developers.',
    'Staying small is a deliberate advantage. It keeps us close to the code and even closer to the traders, distributors, and earners using our products every day. We ship fast, cut out unnecessary bureaucracy, and build software specifically for the realities of African markets—fast, reliable, and stripped of friction.'
  ],
  closingStatement:
    'We are building the financial and commercial rails we wish already existed. One product, one loop, and one release at a time.',
  footerLocation: 'PILLAR TECHNOLOGIES — NIGERIA'
};
