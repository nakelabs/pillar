export type ProductId = 'buy' | 'kobo' | 'jobs';

export type ProductStatus = 'LIVE' | 'EARLY ACCESS' | 'COMING SOON';

export interface ProductItem {
  id: ProductId;
  label: string;
  name: string;
  status: ProductStatus;
  description: string;
  ctaLabel: string;
  ctaType: 'info' | 'waitlist';
  modalHeading: string;
  modalBody: string;
  url: string;
  previewImage: string;
}

export interface NavItem {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  contact?: string;
}

export interface AboutLoopItem {
  id: ProductId;
  label: string;
  description: string;
}

export interface AboutContent {
  eyebrow: string;
  lead: string;
  originHeading: string;
  originParagraphs: string[];
  loopCallout: string;
  loopItems: AboutLoopItem[];
  loopClosing: string;
  teamHeading: string;
  teamParagraphs: string[];
  closingStatement: string;
  footerLocation: string;
}

export type EcosystemFlowId = 'trade' | 'work' | 'capital';

export interface EcosystemProductItem {
  id: ProductId;
  name: string;
  subtitle: string;
  status: ProductStatus;
  metricTag: string;
  description: string;
}

export interface EcosystemLoopFlow {
  id: EcosystemFlowId;
  index: string;
  title: string;
  fromId: ProductId;
  toId: ProductId;
  signalLabel: string;
  description: string;
}

export interface EcosystemContent {
  eyebrow: string;
  headline: string;
  intro: string;
  independentHeading: string;
  products: EcosystemProductItem[];
  togetherHeading: string;
  togetherIntro: string;
  flows: EcosystemLoopFlow[];
}
