import React from 'react';
import { motion } from 'framer-motion';
import { ProductId, ProductItem } from '../../types';

interface ProductDockProps {
  products: ProductItem[];
  activeProductId: ProductId | null;
  onHoverSelect: (id: ProductId) => void;
  onClickSelect: (id: ProductId) => void;
}

export const ProductDock: React.FC<ProductDockProps> = ({
  products,
  activeProductId,
  onHoverSelect,
  onClickSelect
}) => {
  return (
    <footer
      className="relative w-full pb-8 sm:pb-10 px-6 shrink-0 z-20"
      onClick={(e) => e.stopPropagation()}
    >
      <nav
        aria-label="Pillar Ecosystem"
        className="flex items-center justify-center flex-wrap gap-6 sm:gap-10 md:gap-12"
      >
        {products.map((product) => {
          const isActive = activeProductId === product.id;

          return (
            <button
              key={product.id}
              type="button"
              aria-pressed={isActive}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') {
                  onHoverSelect(product.id);
                }
              }}
              onFocus={() => onHoverSelect(product.id)}
              onClick={(e) => {
                e.stopPropagation();
                onClickSelect(product.id);
              }}
              className={`relative font-mono text-[11px] md:text-[12px] tracking-[0.08em] uppercase transition-colors duration-150 cursor-pointer py-1 focus-visible:outline-1 focus-visible:outline-[#24B36B] focus-visible:outline-offset-4 ${
                isActive
                  ? 'font-bold text-white'
                  : 'font-normal text-white/65 hover:text-[#24B36B] hover:font-bold'
              }`}
            >
              {product.label}
              {isActive && (
                <motion.span
                  layoutId="dock-active-underline"
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="absolute left-0 right-0 -bottom-1 h-[2px] bg-[#24B36B]"
                />
              )}
            </button>
          );
        })}
      </nav>
    </footer>
  );
};
