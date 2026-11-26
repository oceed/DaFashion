import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ArrowRight, Truck } from 'lucide-react';
import { CartItem, formatRupiah } from '../data/products';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
}

const FREE_SHIPPING_THRESHOLD = 300000;

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
}: CartDrawerProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end md:items-stretch md:justify-end bg-[#111318]/60 backdrop-blur-[2px]"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Tas Belanja"
        >
          <motion.div
            initial={{ y: '100%', x: 0 }}
            animate={{ y: 0, x: 0 }}
            exit={{ y: '100%', x: 0 }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="w-full md:max-w-md bg-[#fbfbf7] text-[#111318] h-[86svh] md:h-full border-t md:border-t-0 md:border-l border-[#111318] flex flex-col rounded-t-2xl md:rounded-none overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile drag handle */}
            <div className="md:hidden flex justify-center pt-2.5 pb-1 shrink-0">
              <span className="w-10 h-1 rounded-full bg-[#111318]/25" />
            </div>

            <div className="px-5 md:px-6 py-4 md:py-5 border-b border-[#111318] flex items-center justify-between">
              <div>
                <p className="font-label text-[#1f3fd1]">Tas Belanja</p>
                <h3 className="font-display text-2xl md:text-3xl mt-0.5">Ringkasan Pilihan</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="h-9 w-9 md:h-10 md:w-10 border border-[#111318] flex items-center justify-center hover:bg-[#111318] hover:text-white transition-colors cursor-pointer"
                aria-label="Tutup tas belanja"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free shipping indicator */}
            <div className="px-5 md:px-6 py-3 bg-[#e8ecfb] border-b border-[#111318]/15">
              <div className="flex items-center gap-2 text-xs font-medium text-[#111318]">
                <Truck className="w-4 h-4 text-[#1f3fd1] shrink-0" />
                {remaining === 0 ? (
                  <span>Pesanan Anda memenuhi syarat <strong>Gratis Ongkir Ekspres</strong>.</span>
                ) : (
                  <span>
                    Tambahkan <strong className="tabular-price">{formatRupiah(remaining)}</strong> lagi
                    untuk memperoleh Gratis Ongkir Ekspres.
                  </span>
                )}
              </div>
              <div className="mt-2 h-1 w-full bg-[#c9d2f6]">
                <div
                  className="h-full bg-[#1f3fd1] transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 md:px-6 py-3 divide-y divide-[#111318]/15">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-14">
                  <p className="font-display text-3xl text-[#111318]">Tas belanja kosong.</p>
                  <p className="mt-2 text-sm text-[#4a4f5c] max-w-xs">
                    Jelajahi katalog koleksi pria kami untuk menambahkan produk pilihan Anda.
                  </p>
                  <a
                    href="#katalog"
                    onClick={onClose}
                    className="mt-6 font-label bg-[#111318] text-[#fbfbf7] px-6 py-3.5 hover:bg-[#1f3fd1] transition-colors"
                  >
                    Lihat Katalog
                  </a>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.key} className="py-4 flex gap-3.5">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-24 object-cover border border-[#111318]/20 bg-[#f2f1eb] shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <h4 className="font-display text-xl md:text-2xl leading-tight">
                            {item.product.name}
                          </h4>
                          <p className="text-xs text-[#4a4f5c] mt-1">
                            {item.color} · Ukuran {item.size}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(item.key)}
                          className="text-[#4a4f5c] hover:text-[#111318] p-1.5 cursor-pointer"
                          aria-label={`Hapus ${item.product.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[#111318]/30">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            className="p-2 hover:bg-[#111318] hover:text-white transition-colors cursor-pointer"
                            aria-label="Kurangi jumlah"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs font-semibold tabular-price">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            className="p-2 hover:bg-[#111318] hover:text-white transition-colors cursor-pointer"
                            aria-label="Tambah jumlah"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="font-display tabular-price text-xl">
                          {formatRupiah(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="px-5 md:px-6 pt-4 pb-safe md:py-5 border-t border-[#111318] bg-[#fbfbf7] space-y-3">
                <div className="flex justify-between items-baseline">
                  <span className="font-label text-[#4a4f5c]">Subtotal</span>
                  <span className="font-display tabular-price text-3xl">
                    {formatRupiah(subtotal)}
                  </span>
                </div>
                <a
                  href="#bayar"
                  onClick={onClose}
                  className="w-full py-4 bg-[#1f3fd1] text-white font-label flex items-center justify-center gap-2 hover:bg-[#1630a8] active:scale-[0.99] transition-all"
                >
                  Lanjut ke Checkout <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
