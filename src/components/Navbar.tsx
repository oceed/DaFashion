import { ShoppingBag } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const navLinks = [
    { href: '#katalog', label: 'Katalog' },
    { href: '#sorotan', label: 'Sorotan' },
    { href: '#janji', label: 'Janji' },
    { href: '#galeri', label: 'Lookbook' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-[#fbfbf7]/95 backdrop-blur-md text-[#111318] border-b border-[#111318]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 group">
          <svg
            viewBox="0 0 32 32"
            className="h-7 w-7 md:h-8 md:w-8 transition-transform duration-500 group-hover:rotate-45"
            aria-hidden="true"
          >
            <circle cx="16" cy="16" r="14.5" fill="none" stroke="#1f3fd1" strokeWidth="1.75" />
            <path
              d="M10.5 9.5h4.2c3.8 0 6.8 2.8 6.8 6.5s-3 6.5-6.8 6.5h-4.2V9.5z"
              fill="none"
              stroke="#111318"
              strokeWidth="1.8"
            />
            <path d="M14.5 16h6.5" stroke="#1f3fd1" strokeWidth="1.8" />
          </svg>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl md:text-3xl tracking-tight">DaFashion</span>
            <span className="hidden sm:inline font-label text-[9px] text-[#4a4f5c]">Menswear</span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-8 font-label">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="editorial-link py-1">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex items-center gap-2 border border-[#111318] px-3 py-2 md:px-3.5 md:py-2.5 font-label hover:bg-[#111318] hover:text-[#fbfbf7] active:scale-[0.98] transition-all cursor-pointer"
            aria-label="Buka tas belanja"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Tas</span>
            <span className="tabular-price font-semibold">({cartCount})</span>
          </button>

          <a
            href="#bayar"
            className="font-label bg-[#1f3fd1] text-white px-3.5 py-2.5 md:px-5 md:py-3 hover:bg-[#1630a8] active:scale-[0.98] transition-all"
          >
            Checkout
          </a>
        </div>
      </div>
    </nav>
  );
}
