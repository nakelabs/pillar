import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NavItem } from '../../types';

interface TopNavProps {
  items: NavItem[];
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
  onSelectNavItem: (item: NavItem) => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  items,
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
  onSelectNavItem
}) => {
  return (
    <header
      className="relative w-full pt-7 sm:pt-8 px-6 shrink-0 z-20"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Desktop navigation */}
      <nav
        aria-label="Primary Navigation"
        className="hidden sm:flex items-center justify-center flex-wrap gap-6 md:gap-8"
      >
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectNavItem(item)}
            className="font-mono text-[11px] md:text-[12px] tracking-[0.08em] uppercase text-white/70 hover:text-[#24B36B] transition-colors duration-150 cursor-pointer focus-visible:outline-1 focus-visible:outline-[#24B36B] focus-visible:outline-offset-4"
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Mobile menu trigger */}
      <div className="flex sm:hidden items-center justify-center">
        <button
          type="button"
          onClick={onToggleMobileMenu}
          aria-expanded={mobileMenuOpen}
          aria-label={
            mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] uppercase text-white/80 hover:text-[#24B36B] transition-colors duration-150 cursor-pointer py-1 px-2"
        >
          {mobileMenuOpen ? (
            <>
              <X className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>CLOSE</span>
            </>
          ) : (
            <>
              <Menu className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>MENU</span>
            </>
          )}
        </button>
      </div>

      {/* Mobile full-viewport menu overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="fixed inset-0 bg-[#0D1316]/95 backdrop-blur-md text-white z-30 flex flex-col sm:hidden"
          >
            <div className="w-full pt-7 pb-5 px-6 border-b border-white/15 flex items-center justify-center">
              <button
                type="button"
                onClick={onCloseMobileMenu}
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] uppercase text-white cursor-pointer py-1 px-2"
              >
                <X className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>CLOSE</span>
              </button>
            </div>

            <nav
              aria-label="Mobile Navigation"
              className="flex-1 flex flex-col items-center justify-center gap-7 px-6"
            >
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onCloseMobileMenu();
                    onSelectNavItem(item);
                  }}
                  className="font-mono text-xs tracking-[0.1em] uppercase text-white/75 hover:text-[#24B36B] transition-colors cursor-pointer py-1"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
