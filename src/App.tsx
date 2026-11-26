import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Plus,
  LayoutGrid,
  List,
  ChevronDown,
  Check,
  Clock,
} from 'lucide-react';
import {
  CATEGORIES,
  Category,
  CartItem,
  FAQS,
  Product,
  PRODUCTS,
  formatRupiah,
} from './data/products';
import { Navbar } from './components/Navbar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutSection } from './components/CheckoutSection';

const EASE = [0.2, 0.7, 0, 1] as const;

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('Semua');
  const [viewMode, setViewMode] = useState<'index' | 'grid'>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'grid' : 'index'
  );
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [toast, setToast] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('top');

  // Pre-seed 1 bestseller item so visitors immediately feel the live checkout experience
  const [cart, setCart] = useState<CartItem[]>([
    {
      key: `${PRODUCTS[0].id}-M-${PRODUCTS[0].colors[0].name}`,
      product: PRODUCTS[0],
      size: 'M',
      color: PRODUCTS[0].colors[0].name,
      quantity: 1,
    },
  ]);

  // Track active section for crisp app-like mobile bottom nav highlight
  useEffect(() => {
    const ids = ['top', 'katalog', 'galeri', 'bayar'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const filteredProducts =
    selectedCategory === 'Semua'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const spotlightProduct = PRODUCTS[1]; // Jaket Workwear Twill
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const triggerToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  const handleAddToCart = (
    product: Product,
    size: string,
    color: string,
    goToCheckout = false
  ) => {
    const key = `${product.id}-${size}-${color}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { key, product, size, color, quantity: 1 }];
    });

    if (goToCheckout) {
      document.getElementById('bayar')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      triggerToast(`${product.name} (${size}) ditambahkan ke tas belanja.`);
    }
  };

  const handleQuickAdd = (product: Product) => {
    handleAddToCart(product, product.sizes[1] || product.sizes[0], product.colors[0].name, false);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => setCart([]);

  return (
    <div className="min-h-screen bg-[#fbfbf7] text-[#111318] pb-20 md:pb-0">
      <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      {/* HERO — Balanced Editorial Proportion (Mobile + Desktop) */}
      <header
        id="top"
        className="relative isolate overflow-hidden bg-[#fbfbf7] text-[#111318] py-10 sm:py-14 lg:py-20"
      >
        {/* Subtle rotating cobalt reticle */}
        <svg
          viewBox="0 0 400 400"
          className="pointer-events-none absolute right-[-18%] md:right-[-6%] top-8 md:top-1/2 md:-translate-y-1/2 w-[82vw] md:w-[52vw] max-w-[620px] opacity-75"
          aria-hidden="true"
        >
          <g className="animate-reticle">
            <circle cx="200" cy="200" r="190" fill="none" stroke="#c9d2f6" strokeWidth="1" />
            <circle cx="200" cy="200" r="130" fill="none" stroke="#c9d2f6" strokeWidth="1" />
            <path d="M10 200h380M200 10v380" stroke="#c9d2f6" strokeWidth="1" />
          </g>
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 min-w-0">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: EASE }}
                className="font-label mb-5 flex items-center gap-2.5 text-[#4a4f5c]"
              >
                <span className="inline-block w-2 h-2 rounded-full bg-[#1f3fd1]" />
                Edisi Koleksi 04 · Produksi Mandiri
              </motion.p>

              <h1
                className="font-display leading-[0.95]"
                style={{ fontSize: 'clamp(46px, 6.8vw, 108px)' }}
              >
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
                    className="block"
                  >
                    Gaya rapi,
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.85, delay: 0.18, ease: EASE }}
                    className="block"
                  >
                    <em className="text-[#1f3fd1] italic">harga</em> pas.
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
                className="mt-6 max-w-md text-sm sm:text-base md:text-lg leading-[1.65] text-[#4a4f5c]"
              >
                Pakaian pria harian siap kirim, harga langsung tanpa perantara.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
                className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
              >
                <a
                  href="#katalog"
                  className="group font-label bg-[#111318] text-[#fbfbf7] px-7 py-4 inline-flex items-center justify-center gap-3 hover:bg-[#1f3fd1] active:scale-[0.99] transition-all"
                >
                  Jelajahi Katalog
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#bayar"
                  className="font-label border border-[#111318] px-7 py-4 inline-flex items-center justify-center hover:bg-[#111318] hover:text-[#fbfbf7] transition-colors"
                >
                  Checkout Langsung
                </a>
              </motion.div>

              {/* Compact Editorial Value Bar */}
              <div className="mt-9 pt-6 border-t border-[#111318]/15 grid grid-cols-3 gap-4 max-w-lg">
                <div>
                  <p className="font-display text-2xl sm:text-3xl text-[#111318] tabular-price">
                    15.00
                  </p>
                  <p className="text-[11px] text-[#4a4f5c] mt-0.5">Kirim hari sama</p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl text-[#1f3fd1] tabular-price">
                    50%
                  </p>
                  <p className="text-[11px] text-[#4a4f5c] mt-0.5">Lebih efisien</p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl text-[#111318] tabular-price">
                    7 Hari
                  </p>
                  <p className="text-[11px] text-[#4a4f5c] mt-0.5">Garansi tukar</p>
                </div>
              </div>
            </div>

            {/* Balanced Editorial Hero Card */}
            <div className="lg:col-span-5">
              <motion.figure
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
                onClick={() => setActiveProduct(PRODUCTS[0])}
                className="group cursor-pointer border border-[#111318] bg-[#f2f1eb] overflow-hidden max-w-md mx-auto lg:ml-auto lg:mr-0"
              >
                <div className="aspect-[4/4.6] overflow-hidden">
                  <img
                    src="/images/mens-hero-lookbook.jpg"
                    alt="DaFashion Menswear Edisi Katalog Musim Ini"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="px-4 py-3.5 bg-[#fbfbf7] border-t border-[#111318] flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-label text-[#1f3fd1]">Pilihan Utama · Terlaris</p>
                    <p className="font-display text-xl mt-0.5 truncate">Kemeja Linen Camp-Collar</p>
                  </div>
                  <span className="font-display tabular-price text-xl shrink-0">Rp169.000</span>
                </figcaption>
              </motion.figure>
            </div>
          </div>
        </div>
      </header>

      {/* MARQUEE TICKER — Sleek Editorial Divider */}
      <section
        className="bg-[#111318] text-[#fbfbf7] overflow-hidden py-4 md:py-5 border-y border-[#111318]"
        aria-label="Keunggulan DaFashion"
      >
        <div className="animate-marquee font-display italic text-xl sm:text-2xl md:text-3xl gap-12 whitespace-nowrap">
          <span>
            Harga langsung produksi &nbsp;·&nbsp; Pengiriman hari yang sama &nbsp;·&nbsp; Transaksi aman di website &nbsp;·&nbsp; Garansi tukar 7 hari &nbsp;·&nbsp;
          </span>
          <span>
            Harga langsung produksi &nbsp;·&nbsp; Pengiriman hari yang sama &nbsp;·&nbsp; Transaksi aman di website &nbsp;·&nbsp; Garansi tukar 7 hari &nbsp;·&nbsp;
          </span>
        </div>
      </section>

      {/* KATALOG MUSIM INI */}
      <section id="katalog" className="bg-[#fbfbf7] text-[#111318] py-14 md:py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-between items-end gap-4">
            <div>
              <p className="font-label text-[#1f3fd1]">Koleksi Pria · Stok Tersedia</p>
              <h2 className="font-display mt-2" style={{ fontSize: 'clamp(32px, 4.4vw, 60px)' }}>
                Katalog Musim Ini
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <p className="hidden sm:block font-label text-[#4a4f5c]">
                {filteredProducts.length} produk · harga final
              </p>
              <div className="inline-flex border border-[#111318]">
                <button
                  type="button"
                  onClick={() => setViewMode('index')}
                  className={`p-2.5 transition-colors cursor-pointer ${viewMode === 'index'
                      ? 'bg-[#111318] text-[#fbfbf7]'
                      : 'hover:bg-[#e8ecfb]'
                    }`}
                  aria-label="Tampilan indeks editorial"
                  title="Indeks Editorial"
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`p-2.5 transition-colors cursor-pointer ${viewMode === 'grid'
                      ? 'bg-[#111318] text-[#fbfbf7]'
                      : 'hover:bg-[#e8ecfb]'
                    }`}
                  aria-label="Tampilan grid foto"
                  title="Grid Foto"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Scrollable Category Pills on mobile */}
          <div className="mt-6 md:mt-8 -mx-4 px-4 sm:mx-0 sm:px-0 flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 font-label px-4 py-2.5 border transition-colors cursor-pointer ${active
                      ? 'border-[#1f3fd1] bg-[#1f3fd1] text-white'
                      : 'border-[#111318]/25 bg-[#fbfbf7] hover:border-[#111318]'
                    }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* MODE 1: Crisp Editorial Index List */}
          {viewMode === 'index' ? (
            <ol className="mt-7 md:mt-9 border-t border-[#111318]">
              {filteredProducts.map((product) => {
                const isHovered = hoveredId === product.id;
                return (
                  <li
                    key={product.id}
                    onMouseEnter={() => setHoveredId(product.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className="group grid grid-cols-[56px_1fr_auto] md:grid-cols-[44px_68px_1.3fr_1.1fr_130px_auto] gap-3.5 md:gap-5 items-center py-4 md:py-5 border-b border-[#111318]/20 hover:bg-[#e8ecfb]/45 transition-colors px-2 -mx-2"
                  >
                    <span className="hidden md:block font-display text-2xl text-[#1f3fd1] tabular-price">
                      {product.code}
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveProduct(product)}
                      className="w-[56px] h-[70px] md:w-[68px] md:h-[84px] overflow-hidden border border-[#111318]/20 bg-[#f2f1eb] shrink-0 cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className={`h-full w-full object-cover object-top transition-transform duration-500 ${isHovered ? 'scale-110' : 'scale-100'
                          }`}
                      />
                    </button>

                    <div
                      onClick={() => setActiveProduct(product)}
                      className="cursor-pointer min-w-0"
                    >
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="md:hidden font-label text-[10px] text-[#1f3fd1]">
                          {product.code}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl md:text-[28px] group-hover:text-[#1f3fd1] transition-colors leading-snug">
                          {product.name}
                        </h3>
                        {product.badge && (
                          <span className="hidden sm:inline font-label text-[9px] px-2 py-0.5 border border-[#1f3fd1] text-[#1f3fd1]">
                            {product.badge}
                          </span>
                        )}
                      </div>
                      <p className="md:hidden text-xs text-[#4a4f5c] mt-0.5 truncate">
                        {product.tagline}
                      </p>
                      <p className="md:hidden font-display tabular-price text-lg mt-1 text-[#111318]">
                        {formatRupiah(product.price)}{' '}
                        <span className="font-sans text-[11px] text-[#4a4f5c] line-through">
                          {formatRupiah(product.compareAtPrice)}
                        </span>
                      </p>
                    </div>

                    <p className="hidden md:block text-sm text-[#4a4f5c] leading-relaxed">
                      {product.tagline}
                    </p>

                    <div className="hidden md:block text-right">
                      <p className="font-display tabular-price text-2xl">
                        {formatRupiah(product.price)}
                      </p>
                      <p className="text-[11px] text-[#4a4f5c] line-through tabular-price">
                        {formatRupiah(product.compareAtPrice)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="hidden md:inline-flex font-label px-3.5 py-2.5 border border-[#111318]/30 hover:border-[#111318] transition-colors cursor-pointer"
                      >
                        Detail
                      </button>
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(product)}
                        className="h-10 w-10 md:h-[38px] md:w-[38px] flex items-center justify-center bg-[#111318] text-[#fbfbf7] hover:bg-[#1f3fd1] active:scale-95 transition-all cursor-pointer"
                        aria-label={`Tambah ${product.name} ke tas`}
                        title="Tambah cepat ke tas"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ol>
          ) : (
            /* MODE 2: Clean Proportioned Editorial Grid */
            <div className="mt-7 md:mt-9 grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="group border border-[#111318] bg-[#fbfbf7] flex flex-col"
                >
                  <div
                    onClick={() => setActiveProduct(product)}
                    className="relative aspect-[4/5] overflow-hidden bg-[#f2f1eb] cursor-pointer border-b border-[#111318]"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-2.5 left-2.5 font-label text-[9px] sm:text-[10px] bg-[#fbfbf7]/95 border border-[#111318] px-2 py-0.5">
                      {product.code}
                    </span>
                    {product.badge && (
                      <span className="absolute top-2.5 right-2.5 font-label text-[9px] sm:text-[10px] bg-[#1f3fd1] text-white px-2 py-0.5">
                        {product.badge}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleQuickAdd(product);
                      }}
                      className="sm:hidden absolute bottom-2.5 right-2.5 h-9 w-9 bg-[#111318]/95 text-[#fbfbf7] flex items-center justify-center active:scale-90 transition-transform cursor-pointer"
                      aria-label={`Tambah ${product.name}`}
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-3 sm:p-4 md:p-5 flex-1 flex flex-col justify-between gap-3">
                    <div onClick={() => setActiveProduct(product)} className="cursor-pointer">
                      <h3 className="font-display text-lg sm:text-xl md:text-2xl leading-snug group-hover:text-[#1f3fd1] transition-colors">
                        {product.name}
                      </h3>
                      <p className="hidden sm:block mt-1 text-xs md:text-sm text-[#4a4f5c] line-clamp-2">
                        {product.tagline}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-[#111318]/15 flex items-end justify-between gap-2">
                      <div>
                        <span className="font-display tabular-price text-lg sm:text-xl md:text-2xl block leading-none">
                          {formatRupiah(product.price)}
                        </span>
                        <span className="text-[11px] text-[#4a4f5c] line-through tabular-price mt-1 block">
                          {formatRupiah(product.compareAtPrice)}
                        </span>
                      </div>
                      <div className="hidden sm:flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setActiveProduct(product)}
                          className="font-label px-3 py-2 border border-[#111318] hover:bg-[#111318] hover:text-white transition-colors cursor-pointer"
                        >
                          Detail
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuickAdd(product)}
                          className="font-label px-3 py-2 bg-[#1f3fd1] text-white hover:bg-[#1630a8] transition-colors cursor-pointer"
                        >
                          + Tas
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SOROTAN EDISI — Balanced 6/6 Cobalt-Wash Split */}
      <section
        id="sorotan"
        className="bg-[#e8ecfb] text-[#111318] py-14 md:py-20 lg:py-24 border-y border-[#111318]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-8 lg:gap-12 items-center">
          <figure
            onClick={() => setActiveProduct(spotlightProduct)}
            className="md:col-span-6 group relative aspect-[4/3] overflow-hidden border border-[#111318] bg-[#c9d2f6] cursor-pointer"
          >
            <img
              src={spotlightProduct.image}
              alt={spotlightProduct.name}
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <figcaption className="absolute bottom-3 left-3 font-label bg-[#111318] text-[#fbfbf7] px-3 py-1.5">
              Produk Unggulan · No. {spotlightProduct.code}
            </figcaption>
          </figure>

          <div className="md:col-span-6 min-w-0">
            <p className="font-label text-[#1f3fd1]">Produk Unggulan</p>
            <h2
              className="font-display mt-2.5 leading-[1.02]"
              style={{ fontSize: 'clamp(30px, 3.8vw, 52px)' }}
            >
              Jaket twill, efisiensi harga hingga 50%.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-[1.7] text-[#4a4f5c]">
              Dirancang dari kanvas twill 12oz dengan konstruksi bahu kokoh setara standar ritel premium. Ditawarkan seharga{' '}
              <strong className="text-[#111318] tabular-price">
                {formatRupiah(spotlightProduct.price)}
              </strong>{' '}
              melalui distribusi langsung dari workshop kami tanpa perantara.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => setActiveProduct(spotlightProduct)}
                className="font-label bg-[#111318] text-[#fbfbf7] px-6 py-3.5 hover:bg-[#1f3fd1] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                Lihat Detail &amp; Ukuran <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleQuickAdd(spotlightProduct)}
                className="font-label border border-[#111318] px-6 py-3.5 hover:bg-[#111318] hover:text-white transition-colors cursor-pointer"
              >
                Tambah Cepat (M)
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* JANJI — Disciplined Editorial Scale */}
      <section id="janji" className="bg-[#fbfbf7] text-[#111318] py-14 md:py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p
            className="font-display text-[#1f3fd1] select-none leading-[0.88]"
            style={{ fontSize: 'clamp(64px, 11vw, 144px)' }}
          >
            Kilat.
          </p>
          <div className="grid md:grid-cols-12 gap-8 lg:gap-12 mt-6 md:mt-8 pt-7 md:pt-9 border-t border-[#111318]">
            <h2
              className="md:col-span-5 font-display leading-[1.02]"
              style={{ fontSize: 'clamp(28px, 3.4vw, 46px)' }}
            >
              Dua komitmen, tanpa syarat tersembunyi.
            </h2>
            <div className="md:col-span-7 min-w-0 text-sm sm:text-base leading-[1.7] space-y-5 text-[#4a4f5c]">
              <p>
                <strong className="text-[#111318]">Harga transparan langsung dari produksi.</strong>{' '}
                Kami memangkas rantai distribusi dan biaya ritel konvensional agar Anda memperoleh standar kain dan jahitan terbaik dengan harga lebih efisien.
              </p>
              <p>
                <strong className="text-[#111318]">Pengiriman terproses di hari yang sama.</strong>{' '}
                Setiap pesanan yang terkonfirmasi sebelum pukul 15.00 WIB melalui inspeksi kualitas dan diserahkan ke kurir pada hari yang sama.
              </p>
              <div className="pt-1 flex items-center gap-2 text-xs sm:text-sm text-[#1f3fd1] font-medium">
                <Clock className="w-4 h-4 shrink-0" />
                <span>Batas pengiriman hari yang sama: 15.00 WIB · Senin–Sabtu</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ALUR PERJALANAN PAKET — Sleek Obsidian Band */}
      <section id="alur" className="bg-[#111318] text-[#fbfbf7] py-14 md:py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-label text-[#8fa3ff]">Standar Layanan Pengiriman</p>
          <h2
            className="font-display mt-2"
            style={{ fontSize: 'clamp(30px, 4vw, 54px)' }}
          >
            Proses pesanan Anda
          </h2>

          <svg viewBox="0 0 1000 56" className="mt-8 md:mt-10 w-full" aria-hidden="true">
            <line x1="20" y1="28" x2="980" y2="28" stroke="#2c3140" strokeWidth="2" />
            <motion.path
              d="M20 28H980"
              stroke="#8fa3ff"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.4, ease: EASE }}
            />
            <circle cx="20" cy="28" r="8" fill="#8fa3ff" />
            <circle cx="500" cy="28" r="8" fill="#8fa3ff" />
            <circle cx="980" cy="28" r="8" fill="#8fa3ff" />
          </svg>

          <div className="grid grid-cols-3 gap-4 md:gap-8 mt-4">
            <div>
              <span className="font-display text-lg sm:text-2xl md:text-3xl block">01. Pesan</span>
              <span className="text-[11px] sm:text-xs md:text-sm text-[#c8ccd6] mt-1 block">
                Pilih ukuran &amp; selesaikan pembayaran
              </span>
            </div>
            <div className="text-center">
              <span className="font-display text-lg sm:text-2xl md:text-3xl block">02. Inspeksi</span>
              <span className="text-[11px] sm:text-xs md:text-sm text-[#c8ccd6] mt-1 block">
                Kontrol kualitas &amp; pengemasan rapi
              </span>
            </div>
            <div className="text-right">
              <span className="font-display text-lg sm:text-2xl md:text-3xl block">03. Kirim</span>
              <span className="text-[11px] sm:text-xs md:text-sm text-[#c8ccd6] mt-1 block">
                Resi dikirim otomatis via WhatsApp
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* GALERI LOOKBOOK — Pixel-Aligned Editorial Collage */}
      <section id="galeri" className="bg-[#fbfbf7] text-[#111318] py-14 md:py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-between items-end gap-4 mb-7 md:mb-10">
            <div>
              <p className="font-label text-[#1f3fd1]">Editorial Lookbook · Edisi 04</p>
              <h2 className="font-display mt-2" style={{ fontSize: 'clamp(30px, 4.2vw, 56px)' }}>
                Siluet dalam keseharian
              </h2>
            </div>
            <p className="font-label text-[#4a4f5c]">Pilih foto untuk melihat detail produk</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5">
            <figure
              onClick={() => setActiveProduct(PRODUCTS[0])}
              className="group relative aspect-[4/5] md:aspect-auto md:h-full overflow-hidden border border-[#111318] col-span-2 row-span-2 cursor-pointer bg-[#f2f1eb]"
            >
              <img
                src="/images/mens-hero-lookbook.jpg"
                alt="Lookbook Kemeja Linen Camp-Collar"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-[#111318]/85 via-[#111318]/30 to-transparent text-[#fbfbf7] flex justify-between items-end gap-3">
                <div>
                  <span className="font-label text-[#c9d2f6]">Look 01</span>
                  <p className="font-display text-2xl sm:text-3xl mt-0.5">
                    Kemeja Linen Camp-Collar
                  </p>
                </div>
                <span className="font-display tabular-price text-xl sm:text-2xl shrink-0">
                  Rp169.000
                </span>
              </figcaption>
            </figure>

            {[PRODUCTS[3], PRODUCTS[2], PRODUCTS[4], PRODUCTS[5]].map((prod) => (
              <figure
                key={prod.id}
                onClick={() => setActiveProduct(prod)}
                className="group relative aspect-[4/5] overflow-hidden border border-[#111318] cursor-pointer bg-[#f2f1eb]"
              >
                <img
                  src={prod.image}
                  alt={prod.name}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#111318]/85 via-[#111318]/25 to-transparent text-[#fbfbf7]">
                  <p className="font-display text-lg leading-tight">{prod.name}</p>
                  <p className="text-[11px] text-[#c9d2f6] tabular-price mt-0.5">
                    {formatRupiah(prod.price)}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* DIRECT CHECKOUT SECTION */}
      <CheckoutSection
        items={cart}
        onUpdateQty={handleUpdateQty}
        onQuickAdd={handleQuickAdd}
        onClearCart={handleClearCart}
      />

      {/* FAQ */}
      <section
        id="faq"
        className="bg-[#fbfbf7] text-[#111318] py-14 md:py-20 lg:py-24 border-t border-[#111318]"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-label text-[#1f3fd1]">Informasi &amp; Bantuan</p>
          <h2 className="font-display mt-2" style={{ fontSize: 'clamp(30px, 4vw, 52px)' }}>
            Pertanyaan yang Sering Diajukan
          </h2>

          <div className="mt-8 md:mt-10 border-t border-[#111318]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="border-b border-[#111318]/20">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-xl sm:text-2xl leading-snug">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#1f3fd1] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
                        }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 pr-6 text-[#4a4f5c] leading-relaxed text-sm md:text-base">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#111318] text-[#fbfbf7] border-t border-[#111318]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-14 grid md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <p className="font-display text-3xl md:text-4xl">DaFashion</p>
            <p className="mt-3 text-sm text-[#c8ccd6] max-w-sm leading-relaxed">
              Label busana pria independen berbasis di Bandung. Dirancang dengan proporsi modern untuk iklim tropis, didistribusikan langsung dari produksi, dan dikirim cepat ke seluruh Indonesia.
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="font-label text-[#8fa3ff] mb-3">Navigasi</p>
            <ul className="space-y-2 text-sm text-[#c8ccd6]">
              <li><a href="#katalog" className="hover:text-white">Katalog Musim Ini</a></li>
              <li><a href="#sorotan" className="hover:text-white">Produk Unggulan</a></li>
              <li><a href="#janji" className="hover:text-white">Komitmen Layanan</a></li>
              <li><a href="#bayar" className="hover:text-white">Checkout Langsung</a></li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="font-label text-[#8fa3ff] mb-3">Workshop &amp; Layanan</p>
            <ul className="space-y-2 text-sm text-[#c8ccd6]">
              <li>Jl. Cihampelas Studio No. 48, Bandung</li>
              <li>Senin – Sabtu · 09.00 – 18.00 WIB</li>
              <li>halo@dafashion.id · +62 812-3456-7890</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap justify-between items-center gap-3 text-xs text-[#c8ccd6]">
            <span>© {new Date().getFullYear()} DaFashion Studio. Hak cipta dilindungi.</span>
            <span className="font-label text-[#8fa3ff]">Menswear Catalogue Edition</span>
          </div>
        </div>
      </footer>

      {/* App-style Sticky Mobile Bottom Bar */}
      <MobileBottomNav
        cartCount={cartCount}
        activeSection={activeSection}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Product Detail Sheet / Modal */}
      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-up (mobile) / Slide-over (desktop) Cart Drawer */}
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
      />

      {/* Minimalist Editorial Toast — sits cleanly above MobileBottomNav */}
      {toast && (
        <div className="fixed bottom-20 md:bottom-6 inset-x-4 md:inset-x-auto md:right-6 z-50 bg-[#111318] text-[#fbfbf7] border border-[#1f3fd1] px-4 py-3 shadow-xl flex items-center gap-3">
          <Check className="w-4 h-4 text-[#8fa3ff] shrink-0" />
          <span className="text-sm">{toast}</span>
        </div>
      )}
    </div>
  );
}
