import { Home, LayoutGrid, Compass, ShoppingBag, CreditCard } from 'lucide-react';

interface MobileBottomNavProps {
  cartCount: number;
  activeSection: string;
  onOpenCart: () => void;
}

export function MobileBottomNav({
  cartCount,
  activeSection,
  onOpenCart,
}: MobileBottomNavProps) {
  const navItemClass = (isActive: boolean) =>
    `flex flex-col items-center justify-center gap-1 py-2 min-w-[56px] transition-colors ${
      isActive ? 'text-[#1f3fd1]' : 'text-[#4a4f5c] active:text-[#111318]'
    }`;

  return (
    <nav
      aria-label="Navigasi cepat mobile"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#fbfbf7]/95 backdrop-blur-md border-t border-[#111318] pb-safe"
    >
      <div className="grid grid-cols-5 items-center max-w-md mx-auto px-2 pt-1">
        <a href="#top" className={navItemClass(activeSection === 'top')}>
          <Home className="w-[19px] h-[19px]" strokeWidth={activeSection === 'top' ? 2.2 : 1.75} />
          <span className="text-[10px] font-medium tracking-wide">Beranda</span>
        </a>

        <a href="#katalog" className={navItemClass(activeSection === 'katalog')}>
          <LayoutGrid
            className="w-[19px] h-[19px]"
            strokeWidth={activeSection === 'katalog' ? 2.2 : 1.75}
          />
          <span className="text-[10px] font-medium tracking-wide">Katalog</span>
        </a>

        <a href="#galeri" className={navItemClass(activeSection === 'galeri')}>
          <Compass
            className="w-[19px] h-[19px]"
            strokeWidth={activeSection === 'galeri' ? 2.2 : 1.75}
          />
          <span className="text-[10px] font-medium tracking-wide">Lookbook</span>
        </a>

        <button
          type="button"
          onClick={onOpenCart}
          className="relative flex flex-col items-center justify-center gap-1 py-2 min-w-[56px] text-[#4a4f5c] active:text-[#111318] cursor-pointer"
        >
          <span className="relative">
            <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.75} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#1f3fd1] text-white text-[9px] font-bold flex items-center justify-center tabular-price">
                {cartCount}
              </span>
            )}
          </span>
          <span className="text-[10px] font-medium tracking-wide">Tas</span>
        </button>

        <a href="#bayar" className={navItemClass(activeSection === 'bayar')}>
          <CreditCard
            className="w-[19px] h-[19px]"
            strokeWidth={activeSection === 'bayar' ? 2.2 : 1.75}
          />
          <span className="text-[10px] font-medium tracking-wide">Checkout</span>
        </a>
      </div>
    </nav>
  );
}

