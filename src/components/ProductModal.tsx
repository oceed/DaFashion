import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Truck, ShieldCheck, ArrowRight } from 'lucide-react';
import { Product, formatRupiah } from '../data/products';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string, goToCheckout?: boolean) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[1] || product.sizes[0]);
      setSelectedColor(product.colors[0].name);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [product]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-[#111318]/70 backdrop-blur-[2px] md:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            className="relative w-full max-w-4xl bg-[#fbfbf7] text-[#111318] border-t md:border border-[#111318] max-h-[92svh] md:max-h-[90vh] flex flex-col md:grid md:grid-cols-[1fr_1.08fr] overflow-hidden rounded-t-2xl md:rounded-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile drag handle */}
            <div className="md:hidden flex justify-center pt-2.5 pb-1.5 bg-[#fbfbf7] shrink-0">
              <span className="w-10 h-1 rounded-full bg-[#111318]/25" />
            </div>

            <button
              type="button"
              onClick={onClose}
              className="absolute top-3.5 right-3.5 md:top-4 md:right-4 z-20 h-9 w-9 md:h-10 md:w-10 flex items-center justify-center bg-[#fbfbf7]/95 border border-[#111318] hover:bg-[#111318] hover:text-white transition-colors cursor-pointer"
              aria-label="Tutup detail produk"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Scrollable body on mobile, side-by-side on desktop */}
            <div className="overflow-y-auto flex-1 md:contents">
              <div className="relative bg-[#f2f1eb] aspect-[4/4] sm:aspect-[4/3] md:aspect-auto md:min-h-[540px] overflow-hidden border-b md:border-b-0 md:border-r border-[#111318]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-3 left-3 md:top-4 md:left-4 flex items-center gap-2">
                  <span className="font-label bg-[#111318] text-[#fbfbf7] px-2.5 py-1">
                    No. {product.code} · {product.category}
                  </span>
                  <span className="font-label bg-[#1f3fd1] text-white px-2.5 py-1">
                    Hemat{' '}
                    {Math.round(
                      ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100
                    )}
                    %
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6 md:p-9 flex flex-col justify-between gap-6 md:overflow-y-auto">
                <div>
                  <p className="font-label text-[#1f3fd1]">DaFashion · Produksi Mandiri</p>
                  <h3 className="font-display text-3xl sm:text-4xl md:text-5xl mt-1.5 leading-[0.96]">
                    {product.name}
                  </h3>

                  <div className="mt-3.5 flex items-baseline gap-3">
                    <span className="font-display tabular-price text-3xl md:text-4xl text-[#111318]">
                      {formatRupiah(product.price)}
                    </span>
                    <span className="tabular-price text-sm text-[#4a4f5c] line-through">
                      {formatRupiah(product.compareAtPrice)}
                    </span>
                    <span className="font-label text-[#1f3fd1]">Final</span>
                  </div>

                  <p className="mt-4 text-[#4a4f5c] leading-relaxed text-sm md:text-base">
                    {product.description}
                  </p>

                  <div className="mt-4 pt-3.5 border-t border-[#111318]/15 text-xs text-[#4a4f5c]">
                    <strong className="text-[#111318]">Material:</strong> {product.material}
                  </div>

                  {/* Color Selection */}
                  <div className="mt-5">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-label text-[#4a4f5c]">Warna</span>
                      <span className="text-xs font-medium">{selectedColor}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {product.colors.map((c) => {
                        const active = selectedColor === c.name;
                        return (
                          <button
                            key={c.name}
                            type="button"
                            onClick={() => setSelectedColor(c.name)}
                            className={`flex items-center gap-2 px-3 py-2.5 border text-xs transition-colors cursor-pointer min-h-[40px] ${
                              active
                                ? 'border-[#1f3fd1] bg-[#e8ecfb] text-[#111318] font-semibold'
                                : 'border-[#111318]/25 hover:border-[#111318]'
                            }`}
                          >
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-[#111318]/30"
                              style={{ backgroundColor: c.hex }}
                            />
                            {c.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Size Selection */}
                  <div className="mt-5">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-label text-[#4a4f5c]">Ukuran</span>
                      <span className="text-xs text-[#4a4f5c]">Tersedia: {product.stock} unit</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map((size) => {
                        const active = selectedSize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() => setSelectedSize(size)}
                            className={`min-w-[52px] min-h-[42px] px-4 py-2 border font-label transition-colors cursor-pointer ${
                              active
                                ? 'border-[#111318] bg-[#111318] text-[#fbfbf7]'
                                : 'border-[#111318]/25 hover:border-[#111318]'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#111318]/15 grid grid-cols-2 gap-3 text-xs text-[#4a4f5c]">
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-[#1f3fd1] shrink-0" />
                      <span>{product.shippingNote}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#1f3fd1] shrink-0" />
                      <span>Tukar ukuran 7 hari</span>
                    </div>
                  </div>
                </div>

                {/* Desktop action buttons */}
                <div className="hidden md:grid grid-cols-2 gap-3 pt-4 border-t border-[#111318]/15">
                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(product, selectedSize, selectedColor, false);
                      onClose();
                    }}
                    className="w-full py-4 border border-[#111318] font-label hover:bg-[#111318] hover:text-[#fbfbf7] transition-colors cursor-pointer"
                  >
                    Tambah ke Tas
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(product, selectedSize, selectedColor, true);
                      onClose();
                    }}
                    className="w-full py-4 bg-[#1f3fd1] text-white font-label hover:bg-[#1630a8] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Pesan Langsung <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Sticky Mobile Bottom Action Bar */}
            <div className="md:hidden shrink-0 border-t border-[#111318] bg-[#fbfbf7] px-4 pt-3 pb-safe grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, selectedSize, selectedColor, false);
                  onClose();
                }}
                className="w-full py-3.5 border border-[#111318] font-label active:bg-[#111318] active:text-[#fbfbf7] transition-colors cursor-pointer"
              >
                + Tas
              </button>
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, selectedSize, selectedColor, true);
                  onClose();
                }}
                className="w-full py-3.5 bg-[#1f3fd1] text-white font-label active:bg-[#1630a8] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                Pesan Langsung <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
