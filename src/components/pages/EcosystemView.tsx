import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring
} from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { ECOSYSTEM_CONTENT } from '../../data';
import { EcosystemFlowId, ProductId } from '../../types';
import { ProductSpecVisual } from './ecosystem/ProductSpecVisual';
import { SystemLoopDiagram } from './ecosystem/SystemLoopDiagram';

interface EcosystemViewProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (id: ProductId) => void;
  onNavigateAbout: () => void;
}

type ArchitectureMode = 'connected' | 'standalone';

interface EcosystemOverlayContentProps {
  onClose: () => void;
  onSelectProduct: (id: ProductId) => void;
  onNavigateAbout: () => void;
}

const EcosystemOverlayContent: React.FC<EcosystemOverlayContentProps> = ({
  onClose,
  onSelectProduct,
  onNavigateAbout
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: scrollRef });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001
  });

  const [selectedProductId, setSelectedProductId] = useState<ProductId>('buy');
  const [mode, setMode] = useState<ArchitectureMode>('connected');
  const [activeFlowId, setActiveFlowId] = useState<EcosystemFlowId>('trade');
  const [autoCycle, setAutoCycle] = useState(true);

  useEffect(() => {
    if (mode !== 'connected' || !autoCycle) return;

    const order: EcosystemFlowId[] = ['trade', 'work', 'capital'];
    const timer = window.setInterval(() => {
      setActiveFlowId((prev) => order[(order.indexOf(prev) + 1) % order.length]);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [mode, autoCycle]);

  const activeProduct =
    ECOSYSTEM_CONTENT.products.find((p) => p.id === selectedProductId) ??
    ECOSYSTEM_CONTENT.products[0];

  const activeFlow =
    ECOSYSTEM_CONTENT.flows.find((f) => f.id === activeFlowId) ??
    ECOSYSTEM_CONTENT.flows[0];

  const handleSelectFlow = (flowId: EcosystemFlowId) => {
    setMode('connected');
    setAutoCycle(false);
    setActiveFlowId(flowId);
  };

  return (
    <motion.div
      ref={scrollRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="fixed inset-0 z-40 bg-[#090D0F] text-white overflow-y-auto select-text"
      role="dialog"
      aria-modal="true"
      aria-label="The Pillar Ecosystem"
    >
      {/* Unified sticky top bar + emerald scroll progress hairline */}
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
            <button
              type="button"
              onClick={onNavigateAbout}
              className="font-mono text-[11px] tracking-[0.1em] uppercase text-white/45 hover:text-white transition-colors cursor-pointer py-1"
            >
              ABOUT
            </button>
            <span className="relative font-mono text-[11px] tracking-[0.1em] uppercase text-white font-semibold py-1">
              ECOSYSTEM
              <span className="absolute left-0 right-0 -bottom-[21px] h-[2px] bg-[#24B36B]" />
            </span>
          </nav>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Ecosystem"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.1em] uppercase text-white/55 hover:text-white transition-colors cursor-pointer p-1 -mr-1 shrink-0 focus-visible:outline-1 focus-visible:outline-[#24B36B]"
          >
            <span className="hidden sm:inline">CLOSE</span>
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        <motion.div
          style={{ scaleX }}
          className="h-[2px] w-full bg-[#24B36B] origin-left"
        />
      </header>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-6xl mx-auto px-6 sm:px-10"
      >
        {/* Hero band */}
        <section className="pt-16 sm:pt-24 pb-14 border-b border-white/10">
          <h1 className="font-sans text-[32px] sm:text-[48px] md:text-[58px] leading-[1.06] tracking-[-0.035em] font-medium text-white max-w-4xl">
            {ECOSYSTEM_CONTENT.headline}
          </h1>

          <p className="font-sans text-[16px] sm:text-[18px] leading-[1.75] text-white/70 max-w-2xl mt-6">
            {ECOSYSTEM_CONTENT.intro}
          </p>
        </section>

        {/* Section 01: Independent by Design */}
        <section className="py-16 sm:py-24 border-b border-white/10">
          <div className="mb-10">
            <h2 className="font-sans text-2xl sm:text-3xl tracking-[-0.025em] font-medium text-white">
              {ECOSYSTEM_CONTENT.independentHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left vertical selector rail */}
            <div className="lg:col-span-4 border-t border-b border-white/10 divide-y divide-white/10">
              {ECOSYSTEM_CONTENT.products.map((product) => {
                const isActive = selectedProductId === product.id;

                return (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => setSelectedProductId(product.id)}
                    className="relative w-full py-6 pl-5 pr-2 text-left group cursor-pointer flex items-center justify-between gap-4 focus-visible:outline-1 focus-visible:outline-[#24B36B]"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="eco-active-rail"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 34
                        }}
                        className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#24B36B]"
                      />
                    )}

                    <span
                      className={`block font-sans text-xl sm:text-2xl tracking-[-0.02em] font-medium transition-colors ${
                        isActive
                          ? 'text-white'
                          : 'text-white/50 group-hover:text-white'
                      }`}
                    >
                      {product.name}
                    </span>

                    {product.status !== 'LIVE' && (
                      <span
                        className={`font-mono text-[10px] tracking-[0.1em] uppercase shrink-0 ${
                          isActive ? 'text-[#24B36B]' : 'text-white/35'
                        }`}
                      >
                        {product.status}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right 3D frosted glassmorphism showcase card */}
            <div className="lg:col-span-8 relative overflow-hidden rounded-2xl border border-white/12 bg-white/[0.03] backdrop-blur-xl p-7 sm:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)]">
              {/* Ambient glass refraction orbs */}
              <div
                className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#24B36B]/[0.14] blur-[90px]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-28 -left-24 w-64 h-64 rounded-full bg-white/[0.04] blur-[80px]"
                aria-hidden="true"
              />
              {/* Top specular glass rim highlight */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
                aria-hidden="true"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProduct.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10"
                >
                  <h3 className="font-sans text-2xl sm:text-3xl tracking-[-0.025em] font-medium text-white mb-6">
                    {activeProduct.name}
                  </h3>

                  <div className="mb-7">
                    <ProductSpecVisual productId={activeProduct.id} />
                  </div>

                  <p className="font-sans text-[15px] sm:text-[16px] leading-[1.75] text-white/75 mb-7 max-w-xl">
                    {activeProduct.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(activeProduct.id)}
                    className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.1em] uppercase text-white underline underline-offset-4 decoration-[#24B36B] decoration-2 hover:text-[#24B36B] transition-colors cursor-pointer"
                  >
                    <span>Inspect {activeProduct.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Section 02: Stronger Together */}
        <section className="py-16 sm:py-24 border-b border-white/10">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-6">
            <h2 className="font-sans text-2xl sm:text-3xl tracking-[-0.025em] font-medium text-white">
              {ECOSYSTEM_CONTENT.togetherHeading}
            </h2>

            {/* Understated frosted pill mode toggle */}
            <div className="inline-flex rounded-full border border-white/12 bg-white/[0.03] p-1">
              {(
                [
                  { key: 'connected', label: 'Connected' },
                  { key: 'standalone', label: 'Standalone' }
                ] as const
              ).map((tab) => {
                const active = mode === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      setMode(tab.key);
                      if (tab.key === 'connected') setAutoCycle(true);
                    }}
                    className={`relative rounded-full px-4 py-1.5 font-mono text-[10px] tracking-[0.08em] uppercase transition-colors cursor-pointer ${
                      active
                        ? 'text-white'
                        : 'text-white/45 hover:text-white/80'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="eco-mode-toggle"
                        transition={{
                          type: 'spring',
                          stiffness: 460,
                          damping: 36
                        }}
                        className="absolute inset-0 rounded-full bg-white/12 border border-white/15"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="font-sans text-[16px] sm:text-[17px] leading-[1.75] text-white/65 max-w-2xl mb-12">
            {ECOSYSTEM_CONTENT.togetherIntro}
          </p>

          {/* Clean 12-column editorial split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: vertical hairline step list */}
            <div className="lg:col-span-5 border-t border-b border-white/10 divide-y divide-white/10">
              {ECOSYSTEM_CONTENT.flows.map((flow) => {
                const isActive =
                  mode === 'connected' && activeFlow.id === flow.id;

                return (
                  <button
                    key={flow.id}
                    type="button"
                    onClick={() => handleSelectFlow(flow.id)}
                    className={`relative w-full py-6 pl-5 pr-2 text-left cursor-pointer transition-opacity duration-200 focus-visible:outline-1 focus-visible:outline-[#24B36B] ${
                      mode === 'standalone' || isActive
                        ? 'opacity-100'
                        : 'opacity-50 hover:opacity-100'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        key={`flow-progress-${flow.id}-${autoCycle}`}
                        className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#24B36B] origin-top"
                        initial={{ scaleY: autoCycle ? 0 : 1 }}
                        animate={{ scaleY: 1 }}
                        transition={{
                          duration: autoCycle ? 5 : 0.25,
                          ease: 'linear'
                        }}
                      />
                    )}

                    <h3 className="font-sans text-[17px] sm:text-lg font-medium tracking-[-0.015em] text-white mb-2">
                      {flow.title}
                    </h3>

                    <p className="font-sans text-[14px] leading-[1.68] text-white/65">
                      {flow.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right: orthogonal frosted-glass bus schematic */}
            <div className="lg:col-span-7">
              <SystemLoopDiagram
                mode={mode}
                activeFlow={activeFlow}
                onSelectFlow={handleSelectFlow}
              />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 sm:py-14 flex flex-wrap items-center justify-end gap-6">
          <button
            type="button"
            onClick={onNavigateAbout}
            className="font-mono text-[11px] tracking-[0.1em] uppercase text-white/65 hover:text-[#24B36B] transition-colors cursor-pointer"
          >
            About Pillar →
          </button>
          <button
            type="button"
            onClick={onClose}
            className="font-mono text-[11px] tracking-[0.1em] uppercase text-white underline underline-offset-4 decoration-[#24B36B] decoration-2 hover:text-[#24B36B] transition-colors cursor-pointer"
          >
            ← Return to Pillar
          </button>
        </footer>
      </motion.div>
    </motion.div>
  );
};

export const EcosystemView: React.FC<EcosystemViewProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  onNavigateAbout
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <EcosystemOverlayContent
          onClose={onClose}
          onSelectProduct={onSelectProduct}
          onNavigateAbout={onNavigateAbout}
        />
      )}
    </AnimatePresence>
  );
};
