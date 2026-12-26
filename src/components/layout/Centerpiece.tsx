import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DEFAULT_STATEMENT } from '../../data';
import { ProductItem } from '../../types';
import { PillarLogo } from '../brand/PillarLogo';

interface CenterpieceProps {
  activeProduct: ProductItem | null;
  onReset: () => void;
  onOpenProductModal: (product: ProductItem) => void;
}

export const Centerpiece: React.FC<CenterpieceProps> = ({
  activeProduct,
  onReset,
  onOpenProductModal
}) => {
  return (
    <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 min-h-0">
      <div
        className="flex flex-col items-center justify-center max-w-2xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onReset}
          aria-label="Pillar — Your Support"
          className="mb-6 sm:mb-7 cursor-pointer focus-visible:outline-1 focus-visible:outline-[#24B36B] focus-visible:outline-offset-4"
        >
          <PillarLogo
            variant="dark"
            className="text-[72px] sm:text-[108px] md:text-[136px] drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
          />
        </button>

        {/* Fixed min-height keeps the wordmark rock-steady during state transitions */}
        <div className="min-h-[144px] sm:min-h-[160px] flex flex-col items-center justify-start w-full">
          <AnimatePresence mode="wait">
            {activeProduct ? (
              <motion.div
                key={activeProduct.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center"
              >
                {activeProduct.status !== 'LIVE' && (
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] uppercase border border-white/25 bg-black/30 backdrop-blur-xs text-white/80 px-2.5 py-1 mb-4">
                    {activeProduct.status === 'EARLY ACCESS' && (
                      <span
                        className="w-1.5 h-1.5 bg-[#24B36B] inline-block"
                        aria-hidden="true"
                      />
                    )}
                    <span>{activeProduct.status}</span>
                  </div>
                )}

                <p className="font-sans text-lg sm:text-[22px] md:text-[24px] max-w-md md:max-w-[500px] leading-[1.38] tracking-[-0.02em] font-normal text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                  {activeProduct.description}
                </p>

                <div className="mt-5 flex flex-col items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenProductModal(activeProduct)}
                    className="font-sans text-sm md:text-[15px] font-medium text-white underline underline-offset-4 decoration-[#24B36B] decoration-2 hover:text-[#24B36B] transition-colors cursor-pointer focus-visible:outline-1 focus-visible:outline-[#24B36B] focus-visible:outline-offset-4"
                  >
                    {activeProduct.ctaLabel}
                  </button>

                  <button
                    type="button"
                    onClick={onReset}
                    className="font-mono text-[11px] tracking-[0.06em] uppercase text-white/65 hover:text-[#24B36B] transition-colors cursor-pointer focus-visible:outline-1 focus-visible:outline-[#24B36B] focus-visible:outline-offset-4"
                  >
                    ← Back to Pillar
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="default"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center"
              >
                <h1 className="font-sans text-[24px] sm:text-[28px] md:text-[32px] max-w-md md:max-w-[490px] leading-[1.28] tracking-[-0.02em] font-normal text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                  {DEFAULT_STATEMENT}
                </h1>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
};
