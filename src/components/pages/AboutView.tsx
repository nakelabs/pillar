import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { ABOUT_CONTENT, PRODUCTS } from '../../data';
import { ProductId } from '../../types';

interface AboutViewProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (id: ProductId) => void;
  onNavigateEcosystem: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  onNavigateEcosystem
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed inset-0 z-40 bg-[#090D0F] text-white overflow-y-auto select-text"
          role="dialog"
          aria-modal="true"
          aria-label="About Pillar"
        >
          {/* Unified sticky top bar */}
          <header className="sticky top-0 z-20 bg-[#090D0F]/90 backdrop-blur-md border-b border-white/10">
            <div className="max-w-6xl mx-auto px-6 sm:px-10 py-5 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={onClose}
                className="font-mono text-[11px] tracking-[0.1em] uppercase text-white/60 hover:text-white transition-colors cursor-pointer shrink-0 focus-visible:outline-1 focus-visible:outline-[#24B36B] focus-visible:outline-offset-4"
              >
                ← PILLAR
              </button>

              <nav
                aria-label="Page Switcher"
                className="flex items-center gap-6 sm:gap-8"
              >
                <span className="relative font-mono text-[11px] tracking-[0.1em] uppercase text-white font-semibold py-1">
                  ABOUT
                  <span className="absolute left-0 right-0 -bottom-[21px] h-[2px] bg-[#24B36B]" />
                </span>
                <button
                  type="button"
                  onClick={onNavigateEcosystem}
                  className="font-mono text-[11px] tracking-[0.1em] uppercase text-white/45 hover:text-white transition-colors cursor-pointer py-1"
                >
                  ECOSYSTEM
                </button>
              </nav>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close About Pillar"
                className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.1em] uppercase text-white/55 hover:text-white transition-colors cursor-pointer p-1 -mr-1 shrink-0 focus-visible:outline-1 focus-visible:outline-[#24B36B]"
              >
                <span className="hidden sm:inline">CLOSE</span>
                <X className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>
          </header>

          {/* Editorial content */}
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-6xl mx-auto px-6 sm:px-10"
          >
            {/* Hero band */}
            <section className="pt-16 sm:pt-24 pb-14 border-b border-white/10">
              <h1 className="font-sans text-[32px] sm:text-[48px] md:text-[58px] leading-[1.06] tracking-[-0.035em] font-medium text-white max-w-4xl">
                {ABOUT_CONTENT.lead}
              </h1>
            </section>

            {/* Spread 01: Origin */}
            <section className="py-16 sm:py-24 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
              <div className="lg:col-span-4 flex flex-col justify-between gap-10">
                <h2 className="font-sans text-2xl sm:text-3xl tracking-[-0.025em] font-medium text-white">
                  {ABOUT_CONTENT.originHeading}
                </h2>

                <blockquote className="border-l-2 border-[#24B36B] pl-5 py-0.5 font-sans text-[17px] leading-[1.55] tracking-[-0.01em] text-white">
                  {ABOUT_CONTENT.loopCallout}
                </blockquote>
              </div>

              <div className="lg:col-span-8 space-y-6">
                {ABOUT_CONTENT.originParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="font-sans text-[16px] sm:text-[18px] leading-[1.8] text-white/75 max-w-2xl"
                  >
                    {paragraph}
                  </p>
                ))}
                <p className="font-sans text-[16px] sm:text-[18px] leading-[1.8] text-white/75 max-w-2xl pt-2">
                  {ABOUT_CONTENT.loopClosing}
                </p>
              </div>
            </section>

            {/* Full-width 3-column connected loop matrix */}
            <section className="border-b border-white/10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
              {ABOUT_CONTENT.loopItems.map((item) => {
                const productName =
                  PRODUCTS.find((p) => p.id === item.id)?.name ?? item.label;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectProduct(item.id)}
                    className="py-10 md:py-12 md:px-8 first:md:pl-0 last:md:pr-0 text-left group cursor-pointer flex flex-col justify-between gap-6 focus-visible:outline-1 focus-visible:outline-[#24B36B]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className="font-sans text-lg font-medium tracking-[-0.015em] text-white group-hover:text-[#24B36B] transition-colors">
                          {productName}
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 text-white/35 group-hover:text-[#24B36B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                          strokeWidth={1.75}
                        />
                      </div>

                      <p className="font-sans text-[15px] sm:text-[16px] leading-[1.68] text-white/75 group-hover:text-white transition-colors">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </section>

            {/* Spread 02: Team */}
            <section className="py-16 sm:py-24 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
              <div className="lg:col-span-4">
                <h2 className="font-sans text-2xl sm:text-3xl tracking-[-0.025em] font-medium text-white">
                  {ABOUT_CONTENT.teamHeading}
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-6">
                {ABOUT_CONTENT.teamParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="font-sans text-[16px] sm:text-[18px] leading-[1.8] text-white/75 max-w-2xl"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>

            {/* Closing manifesto & footer */}
            <footer className="py-16 sm:py-24">
              <p className="font-sans text-[24px] sm:text-[32px] leading-[1.3] tracking-[-0.025em] font-medium text-white max-w-3xl mb-10">
                {ABOUT_CONTENT.closingStatement}
              </p>

              <div className="flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onNavigateEcosystem}
                  className="inline-flex items-center gap-2.5 bg-[#24B36B] hover:bg-[#1D955A] text-[#090D0F] hover:text-white font-mono text-[11px] font-semibold tracking-[0.1em] uppercase px-5 py-3 transition-colors cursor-pointer"
                >
                  <span>Explore the Ecosystem</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="font-mono text-[11px] tracking-[0.1em] uppercase text-white/60 hover:text-white transition-colors cursor-pointer"
                >
                  ← Return to Pillar
                </button>
              </div>
            </footer>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
