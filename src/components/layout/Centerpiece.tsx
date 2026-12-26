import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DEFAULT_STATEMENT } from '../../data';
import { ProductItem } from '../../types';
import { PillarLogo } from '../brand/PillarLogo';

interface CenterpieceProps {
  activeProduct: ProductItem | null;
  onReset: () => void;
}

export const Centerpiece: React.FC<CenterpieceProps> = ({
  activeProduct,
  onReset
}) => {
  return (
    <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 min-h-0">
      <div
        className="flex flex-col items-center justify-center max-w-2xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <AnimatePresence mode="wait">
          {activeProduct ? (
            <motion.div
              key={activeProduct.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center pb-40 sm:pb-48"
            >
              <span className="font-sans text-base sm:text-lg font-medium tracking-[-0.01em] text-[#6EE7B7] mb-3">
                {activeProduct.name}
              </span>

              <p className="font-sans text-xl sm:text-[26px] md:text-[28px] max-w-xl leading-[1.36] tracking-[-0.02em] font-normal text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                {activeProduct.description}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="default"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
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

              <h1 className="font-sans text-[24px] sm:text-[28px] md:text-[32px] max-w-md md:max-w-[490px] leading-[1.28] tracking-[-0.02em] font-normal text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                {DEFAULT_STATEMENT}
              </h1>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
};
