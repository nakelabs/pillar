import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ProductId, ProductItem } from '../../types';

interface ProductDockProps {
  products: ProductItem[];
  activeProductId: ProductId | null;
  onHoverSelect: (id: ProductId) => void;
  onClickSelect: (id: ProductId) => void;
  onHoverClear?: () => void;
}

const PreviewCard: React.FC<{ product: ProductItem }> = ({ product }) => (
  <a
    href={product.url}
    target="_blank"
    rel="noopener noreferrer"
    onClick={(e) => e.stopPropagation()}
    aria-label={`Visit ${product.name}`}
    className="group block w-[244px] sm:w-[272px] overflow-hidden rounded-xl border border-white/18 bg-[#0D1418]/92 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.68)] hover:border-[#24B36B]/70 transition-colors focus-visible:outline-1 focus-visible:outline-[#24B36B]"
  >
    <div className="relative overflow-hidden">
      <img
        src={product.previewImage}
        alt={`${product.name} preview`}
        className="w-full aspect-[16/10] object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
      />

      {/* Bottom dark gradient scrim holding the title and clickable visit arrow */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090D0F]/92 via-[#090D0F]/45 to-transparent pt-8 pb-2.5 px-3 flex items-center justify-between gap-2">
        <span className="font-sans text-[12px] font-medium text-white truncate">
          {product.name}
        </span>

        <span className="w-7 h-7 rounded-full bg-[#24B36B] text-[#090D0F] flex items-center justify-center shrink-0 group-hover:bg-white transition-colors">
          <ArrowUpRight
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2.2}
          />
        </span>
      </div>
    </div>
  </a>
);

export const ProductDock: React.FC<ProductDockProps> = ({
  products,
  activeProductId,
  onHoverSelect,
  onClickSelect,
  onHoverClear
}) => {
  const activeProduct = products.find((p) => p.id === activeProductId) ?? null;

  return (
    <footer
      className="relative w-full pb-8 sm:pb-10 px-6 shrink-0 z-20"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Mobile centered preview card above the dock so it never clips off-screen */}
      <div className="sm:hidden flex justify-center">
        <AnimatePresence mode="wait">
          {activeProduct && (
            <motion.div
              key={`mobile-preview-${activeProduct.id}`}
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.97 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 z-30"
            >
              <PreviewCard product={activeProduct} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <nav
        aria-label="Pillar Ecosystem"
        className="flex items-center justify-center flex-wrap gap-6 sm:gap-10 md:gap-12"
      >
        {products.map((product) => {
          const isActive = activeProductId === product.id;

          return (
            <div
              key={product.id}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') {
                  onHoverSelect(product.id);
                }
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') {
                  onHoverClear?.();
                }
              }}
              className="relative flex flex-col items-center"
            >
              {/* Desktop floating preview card directly above the hovered/active item */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="hidden sm:block absolute bottom-full left-1/2 -translate-x-1/2 pb-3 z-30"
                  >
                    <PreviewCard product={product} />
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="button"
                aria-pressed={isActive}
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
            </div>
          );
        })}
      </nav>
    </footer>
  );
};
