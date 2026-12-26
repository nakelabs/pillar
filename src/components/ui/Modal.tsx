import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { PRODUCTS } from '../../data';
import { NavItem, ProductId, ProductItem } from '../../types';

interface ModalProps {
  productModal: ProductItem | null;
  navModal: NavItem | null;
  onClose: () => void;
  onSelectEcosystemProduct: (id: ProductId) => void;
}

export const Modal: React.FC<ModalProps> = ({
  productModal,
  navModal,
  onClose,
  onSelectEcosystemProduct
}) => {
  const [email, setEmail] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const isOpen = Boolean(productModal || navModal);

  useEffect(() => {
    setEmail('');
    setSubmittedEmail(null);
  }, [productModal?.id, navModal?.id]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubmittedEmail(trimmed);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          onClick={onClose}
          className="fixed inset-0 z-40 flex items-center justify-center px-6 bg-[#06090B]/75 backdrop-blur-[5px]"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0E1519] border border-white/12 border-t-2 border-t-[#24B36B] w-full max-w-md p-6 sm:p-8 text-left text-white relative"
          >
            {/* Modal close button */}
            <div className="flex items-center justify-end mb-4">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="text-white/45 hover:text-white transition-colors cursor-pointer p-1 -mr-1 focus-visible:outline-1 focus-visible:outline-[#24B36B]"
              >
                <X className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>

            {/* Product Waitlist / Access Modal */}
            {productModal && (
              <div>
                {submittedEmail ? (
                  <div className="py-2">
                    <div className="w-7 h-7 border border-[#24B36B] bg-[#0F1F18] flex items-center justify-center mb-4">
                      <Check
                        className="w-4 h-4 text-[#24B36B]"
                        strokeWidth={2}
                      />
                    </div>
                    <h2 className="font-sans text-xl font-medium tracking-[-0.02em] text-white mb-2">
                      You&apos;re on the list
                    </h2>
                    <p className="font-sans text-sm leading-relaxed text-white/65 mb-6">
                      We have registered{' '}
                      <span className="text-white font-medium">
                        {submittedEmail}
                      </span>{' '}
                      for {productModal.name}. We will reach out directly as
                      access opens.
                    </p>
                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full bg-[#24B36B] text-[#090D0F] font-mono text-[11px] font-semibold tracking-[0.1em] uppercase py-3 hover:bg-[#1D955A] hover:text-white transition-colors cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <div>
                    <h2 className="font-sans text-xl font-medium tracking-[-0.02em] text-white mb-2">
                      {productModal.modalHeading}
                    </h2>
                    <p className="font-sans text-sm leading-relaxed text-white/65 mb-6">
                      {productModal.modalBody}
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-3">
                      <div>
                        <label htmlFor="pillar-email" className="sr-only">
                          Email address
                        </label>
                        <input
                          id="pillar-email"
                          type="email"
                          required
                          autoFocus
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full border border-white/15 focus:border-[#24B36B] px-3.5 py-2.5 text-sm font-sans text-white placeholder:text-white/35 bg-[#090D0F] outline-none transition-colors"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-[#24B36B] text-[#090D0F] font-mono text-[11px] font-semibold tracking-[0.1em] uppercase py-3 hover:bg-[#1D955A] hover:text-white transition-colors cursor-pointer"
                      >
                        {productModal.ctaType === 'waitlist'
                          ? 'Join Waitlist'
                          : 'Request Access'}
                      </button>
                    </form>
                  </div>
                )}
              </div>
            )}

            {/* Top Navigation Info Modal */}
            {navModal && (
              <div>
                <h2 className="font-sans text-xl font-medium tracking-[-0.02em] text-white mb-3">
                  {navModal.title}
                </h2>

                <div className="space-y-3">
                  {navModal.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="font-sans text-sm leading-relaxed text-white/65"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {navModal.id === 'ecosystem' && (
                  <div className="mt-6 border-t border-white/10 divide-y divide-white/10">
                    {PRODUCTS.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => onSelectEcosystemProduct(product.id)}
                        className="w-full py-3 flex items-center justify-between text-left group cursor-pointer"
                      >
                        <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-white group-hover:text-[#24B36B] transition-colors">
                          {product.label}
                        </span>
                        <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-white/40">
                          {product.status}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {navModal.contact && (
                  <p className="mt-6 pt-4 border-t border-white/10 font-mono text-[11px] tracking-[0.08em] text-white/45">
                    CONTACT:{' '}
                    <span className="text-white">{navModal.contact}</span>
                  </p>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
