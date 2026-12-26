import React, { useCallback, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AboutView,
  Centerpiece,
  EcosystemView,
  Modal,
  ProductDock,
  TopNav
} from './components';
import { PRODUCTS, TOP_NAV_ITEMS } from './data';
import { useEscapeKey } from './hooks';
import { NavItem, ProductId } from './types';

export const App: React.FC = () => {
  const [activeProductId, setActiveProductId] = useState<ProductId | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [ecosystemOpen, setEcosystemOpen] = useState(false);
  const [activeNavModal, setActiveNavModal] = useState<NavItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === activeProductId) ?? null,
    [activeProductId]
  );

  const handleEscape = useCallback(() => {
    if (activeNavModal) {
      setActiveNavModal(null);
      return;
    }

    if (aboutOpen) {
      setAboutOpen(false);
      return;
    }

    if (ecosystemOpen) {
      setEcosystemOpen(false);
      return;
    }

    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
      return;
    }

    setActiveProductId(null);
  }, [activeNavModal, aboutOpen, ecosystemOpen, mobileMenuOpen]);

  useEscapeKey(handleEscape);

  const handleReset = () => {
    setActiveProductId(null);
  };

  const handleSelectNavItem = (item: NavItem) => {
    if (item.id === 'about') {
      setActiveNavModal(null);
      setEcosystemOpen(false);
      setAboutOpen(true);
      return;
    }

    if (item.id === 'ecosystem') {
      setActiveNavModal(null);
      setAboutOpen(false);
      setEcosystemOpen(true);
      return;
    }

    setAboutOpen(false);
    setEcosystemOpen(false);
    setActiveNavModal(item);
  };

  const handleSelectEcosystemProduct = (id: ProductId) => {
    setActiveNavModal(null);
    setAboutOpen(false);
    setEcosystemOpen(false);
    setActiveProductId(id);
  };

  return (
    <div
      onClick={handleReset}
      className="relative h-[100dvh] w-full overflow-hidden flex flex-col justify-between bg-[#0D1316] text-white select-none"
    >
      {/* Full-bleed atmospheric mountain background */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <motion.img
          src="/hero-mountain.png"
          alt=""
          className="w-full h-full object-cover object-center"
          initial={{ scale: 1.06, opacity: 0 }}
          animate={{ scale: [1.04, 1.1, 1.04], opacity: 1 }}
          transition={{
            opacity: { duration: 0.9, ease: 'easeOut' },
            scale: { duration: 28, repeat: Infinity, ease: 'easeInOut' }
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F12]/70 via-[#0A0F12]/35 to-[#0A0F12]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,15,18,0.48)_0%,rgba(10,15,18,0.12)_58%,rgba(10,15,18,0.55)_100%)]" />
      </div>
      <TopNav
        items={TOP_NAV_ITEMS}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
        onSelectNavItem={handleSelectNavItem}
      />

      <Centerpiece activeProduct={activeProduct} onReset={handleReset} />

      <ProductDock
        products={PRODUCTS}
        activeProductId={activeProductId}
        onHoverSelect={(id) => setActiveProductId(id)}
        onClickSelect={(id) => setActiveProductId(id)}
        onHoverClear={handleReset}
      />

      <AboutView
        isOpen={aboutOpen}
        onClose={() => setAboutOpen(false)}
        onSelectProduct={handleSelectEcosystemProduct}
        onNavigateEcosystem={() => {
          setAboutOpen(false);
          setEcosystemOpen(true);
        }}
      />

      <EcosystemView
        isOpen={ecosystemOpen}
        onClose={() => setEcosystemOpen(false)}
        onSelectProduct={handleSelectEcosystemProduct}
        onNavigateAbout={() => {
          setEcosystemOpen(false);
          setAboutOpen(true);
        }}
      />

      <Modal
        productModal={null}
        navModal={activeNavModal}
        onClose={() => setActiveNavModal(null)}
        onSelectEcosystemProduct={handleSelectEcosystemProduct}
      />
    </div>
  );
};

export default App;
