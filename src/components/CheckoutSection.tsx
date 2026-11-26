import { useState, FormEvent } from 'react';
import {
  Check,
  Truck,
  QrCode,
  Building2,
  Banknote,
  ArrowRight,
  Plus,
  Minus,
  Tag,
  Sparkles,
  Copy,
} from 'lucide-react';
import { CartItem, Product, PRODUCTS, formatRupiah } from '../data/products';

interface CheckoutSectionProps {
  items: CartItem[];
  onUpdateQty: (key: string, delta: number) => void;
  onQuickAdd: (product: Product) => void;
  onClearCart: () => void;
}

type ShippingOptionId = 'sameday' | 'ekspres' | 'reguler';
type PaymentMethodId = 'qris' | 'va' | 'cod';

const SHIPPING_OPTIONS: {
  id: ShippingOptionId;
  name: string;
  eta: string;
  price: number;
  freeOver?: number;
}[] = [
  {
    id: 'sameday',
    name: 'Kilat Same-Day',
    eta: 'Tiba hari ini (order < 15.00 WIB)',
    price: 18000,
    freeOver: 400000,
  },
  {
    id: 'ekspres',
    name: 'Ekspres 1–2 Hari',
    eta: 'Estimasi besok tiba · Gratis > Rp300rb',
    price: 12000,
    freeOver: 300000,
  },
  {
    id: 'reguler',
    name: 'Reguler Hemat',
    eta: 'Estimasi 2–3 hari kerja',
    price: 9000,
  },
];

const PAYMENT_METHODS: {
  id: PaymentMethodId;
  name: string;
  subtitle: string;
  icon: typeof QrCode;
}[] = [
  { id: 'qris', name: 'QRIS Instan', subtitle: 'GoPay, OVO, Dana, m-Banking', icon: QrCode },
  { id: 'va', name: 'Virtual Account', subtitle: 'BCA, Mandiri, BRI, BNI', icon: Building2 },
  { id: 'cod', name: 'COD', subtitle: 'Bayar tunai saat paket tiba', icon: Banknote },
];

interface OrderConfirmation {
  orderId: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  shippingName: string;
  paymentName: string;
  total: number;
  itemCount: number;
  summaryLines: string[];
}

export function CheckoutSection({
  items,
  onUpdateQty,
  onQuickAdd,
  onClearCart,
}: CheckoutSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [shippingId, setShippingId] = useState<ShippingOptionId>('ekspres');
  const [paymentId, setPaymentId] = useState<PaymentMethodId>('qris');
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const selectedShipping = SHIPPING_OPTIONS.find((s) => s.id === shippingId) ?? SHIPPING_OPTIONS[1];
  const isFreeShipping =
    selectedShipping.freeOver !== undefined && subtotal >= selectedShipping.freeOver;
  const shippingCost = items.length === 0 ? 0 : isFreeShipping ? 0 : selectedShipping.price;
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const grandTotal = Math.max(0, subtotal - discount + shippingCost);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (code === 'DAFASHION10' || code === 'HEMAT10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setPromoError('Kode tidak valid. Gunakan DAFASHION10 untuk potongan 10%.');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const paymentObj = PAYMENT_METHODS.find((p) => p.id === paymentId) ?? PAYMENT_METHODS[0];
    const order: OrderConfirmation = {
      orderId: `DAF-26-${randomCode}`,
      name: fullName.trim(),
      phone: phone.trim(),
      city: city.trim(),
      address: address.trim(),
      shippingName: selectedShipping.name,
      paymentName: paymentObj.name,
      total: grandTotal,
      itemCount: items.reduce((acc, i) => acc + i.quantity, 0),
      summaryLines: items.map(
        (i) => `${i.product.name} (${i.color}, ${i.size}) x${i.quantity}`
      ),
    };
    setConfirmation(order);
    onClearCart();
  };

  const handleCopyOrderId = () => {
    if (!confirmation) return;
    navigator.clipboard?.writeText(confirmation.orderId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <section
      id="bayar"
      className="bg-[#e8ecfb] text-[#111318] py-16 md:py-32 border-t border-[#111318]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap justify-between items-end gap-5 pb-8 md:pb-10 border-b border-[#111318]">
          <div>
            <p className="font-label text-[#1f3fd1]">Pembayaran Langsung · Terverifikasi</p>
            <h2 className="font-display mt-2.5" style={{ fontSize: 'clamp(38px, 6vw, 84px)' }}>
              Selesaikan pesanan Anda.
            </h2>
          </div>
          <p className="max-w-sm text-sm md:text-base text-[#4a4f5c] leading-relaxed">
            Lengkapi informasi pengiriman, pilih layanan ekspedisi, dan konfirmasi transaksi secara langsung. Nomor resi akan dikirimkan ke WhatsApp Anda.
          </p>
        </div>

        {confirmation ? (
          <div className="mt-10 bg-[#fbfbf7] border border-[#111318] p-6 sm:p-8 md:p-12 max-w-3xl mx-auto">
            <div className="flex items-center gap-3 text-[#1f3fd1]">
              <span className="h-9 w-9 rounded-full bg-[#1f3fd1] text-white flex items-center justify-center shrink-0">
                <Check className="w-5 h-5" />
              </span>
              <span className="font-label">Pesanan Dikonfirmasi · Dalam Persiapan</span>
            </div>

            <h3 className="font-display text-4xl md:text-6xl mt-5">
              Terima kasih, {confirmation.name}.
            </h3>
            <p className="mt-3 text-sm md:text-base text-[#4a4f5c] leading-relaxed">
              Pesanan Anda telah diterima dan sedang dipersiapkan oleh tim workshop DaFashion. Nomor resi serta tautan pelacakan akan dikirimkan ke{' '}
              <strong className="text-[#111318]">{confirmation.phone}</strong>.
            </p>

            <div className="mt-7 border-t border-b border-[#111318] py-5 grid sm:grid-cols-2 gap-5 text-sm">
              <div>
                <p className="font-label text-[#4a4f5c]">Nomor Pesanan</p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="font-display text-2xl tabular-price">{confirmation.orderId}</span>
                  <button
                    type="button"
                    onClick={handleCopyOrderId}
                    className="p-1.5 border border-[#111318]/25 hover:border-[#111318] cursor-pointer"
                    title="Salin nomor pesanan"
                  >
                    {copiedId ? (
                      <Check className="w-3.5 h-3.5 text-[#1f3fd1]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
              <div>
                <p className="font-label text-[#4a4f5c]">Total Pembayaran</p>
                <p className="mt-1 font-display text-2xl text-[#1f3fd1] tabular-price">
                  {formatRupiah(confirmation.total)}
                </p>
              </div>
              <div>
                <p className="font-label text-[#4a4f5c]">Pengiriman</p>
                <p className="mt-1 font-medium">{confirmation.shippingName}</p>
                <p className="text-[#4a4f5c] mt-0.5">
                  {confirmation.address}, {confirmation.city}
                </p>
              </div>
              <div>
                <p className="font-label text-[#4a4f5c]">Metode Bayar</p>
                <p className="mt-1 font-medium">{confirmation.paymentName}</p>
                <p className="text-xs text-[#4a4f5c] mt-0.5">
                  {confirmation.paymentName.includes('COD')
                    ? 'Siapkan uang pas saat kurir tiba.'
                    : 'Kode bayar aktif 24 jam · Verifikasi instan.'}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <p className="font-label text-[#4a4f5c] mb-2">
                Rincian ({confirmation.itemCount} barang)
              </p>
              <ul className="space-y-1 text-sm text-[#111318]">
                {confirmation.summaryLines.map((line) => (
                  <li key={line}>— {line}</li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  setConfirmation(null);
                  setFullName('');
                  setPhone('');
                  setCity('');
                  setAddress('');
                }}
                className="font-label bg-[#111318] text-[#fbfbf7] px-6 py-4 hover:bg-[#1f3fd1] transition-colors cursor-pointer text-center"
              >
                Buat Pesanan Baru
              </button>
              <a
                href={`https://wa.me/6281234567890?text=${encodeURIComponent(
                  `Halo DaFashion, saya sudah checkout pesanan ${confirmation.orderId} (${confirmation.summaryLines.join(', ')}) total ${formatRupiah(confirmation.total)}.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="font-label border border-[#111318] px-6 py-4 hover:bg-[#111318] hover:text-white transition-colors text-center"
              >
                Kirim Bukti via WhatsApp ↗
              </a>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-8 md:mt-12 grid lg:grid-cols-[1.2fr_0.9fr] gap-6 md:gap-10 items-start"
          >
            {/* Left column: Form details */}
            <div className="bg-[#fbfbf7] border border-[#111318] p-5 sm:p-7 md:p-10 space-y-8 md:space-y-10">
              {/* Step 1: Recipient */}
              <div>
                <div className="flex items-center gap-3 pb-3.5 border-b border-[#111318]/15">
                  <span className="font-display text-2xl text-[#1f3fd1]">01</span>
                  <h3 className="font-display text-2xl md:text-3xl">Data Penerima</h3>
                </div>

                <div className="mt-5 grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-label text-[#4a4f5c] mb-1.5" htmlFor="co-name">
                      Nama Lengkap *
                    </label>
                    <input
                      id="co-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Contoh: Raka Mahendra"
                      className="w-full border border-[#111318]/30 bg-transparent px-3.5 py-3 text-sm focus:outline-none focus:border-[#1f3fd1]"
                    />
                  </div>
                  <div>
                    <label className="block font-label text-[#4a4f5c] mb-1.5" htmlFor="co-phone">
                      Nomor WhatsApp *
                    </label>
                    <input
                      id="co-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0812-xxxx-xxxx"
                      className="w-full border border-[#111318]/30 bg-transparent px-3.5 py-3 text-sm focus:outline-none focus:border-[#1f3fd1]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block font-label text-[#4a4f5c] mb-1.5" htmlFor="co-city">
                      Kota &amp; Kecamatan *
                    </label>
                    <input
                      id="co-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Contoh: Jakarta Selatan, Kebayoran Baru"
                      className="w-full border border-[#111318]/30 bg-transparent px-3.5 py-3 text-sm focus:outline-none focus:border-[#1f3fd1]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block font-label text-[#4a4f5c] mb-1.5" htmlFor="co-address">
                      Alamat Lengkap *
                    </label>
                    <textarea
                      id="co-address"
                      required
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Nama jalan, nomor rumah, patokan pengiriman"
                      className="w-full border border-[#111318]/30 bg-transparent px-3.5 py-3 text-sm focus:outline-none focus:border-[#1f3fd1] resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Step 2: Fast Shipping */}
              <div>
                <div className="flex items-center gap-3 pb-3.5 border-b border-[#111318]/15">
                  <span className="font-display text-2xl text-[#1f3fd1]">02</span>
                  <h3 className="font-display text-2xl md:text-3xl">Pengiriman Cepat</h3>
                </div>

                <div className="mt-4 grid gap-2.5">
                  {SHIPPING_OPTIONS.map((opt) => {
                    const active = shippingId === opt.id;
                    const free = opt.freeOver !== undefined && subtotal >= opt.freeOver;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setShippingId(opt.id)}
                        className={`w-full text-left p-3.5 md:p-4 border flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1f3fd1] bg-[#e8ecfb]/60'
                            : 'border-[#111318]/20 hover:border-[#111318]'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <Truck
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              active ? 'text-[#1f3fd1]' : 'text-[#4a4f5c]'
                            }`}
                          />
                          <div>
                            <p className="font-medium text-sm">{opt.name}</p>
                            <p className="text-xs text-[#4a4f5c] mt-0.5">{opt.eta}</p>
                          </div>
                        </div>
                        <span className="font-display tabular-price text-lg md:text-xl shrink-0">
                          {free ? (
                            <span className="text-[#1f3fd1]">Gratis</span>
                          ) : (
                            formatRupiah(opt.price)
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Payment */}
              <div>
                <div className="flex items-center gap-3 pb-3.5 border-b border-[#111318]/15">
                  <span className="font-display text-2xl text-[#1f3fd1]">03</span>
                  <h3 className="font-display text-2xl md:text-3xl">Metode Pembayaran</h3>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  {PAYMENT_METHODS.map((pm) => {
                    const Icon = pm.icon;
                    const active = paymentId === pm.id;
                    return (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPaymentId(pm.id)}
                        className={`text-left p-3 md:p-4 border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1f3fd1] bg-[#111318] text-[#fbfbf7]'
                            : 'border-[#111318]/20 hover:border-[#111318]'
                        }`}
                      >
                        <Icon className={`w-4 h-4 md:w-5 md:h-5 ${active ? 'text-[#8fa3ff]' : 'text-[#1f3fd1]'}`} />
                        <p className="mt-2.5 font-medium text-xs md:text-sm leading-tight">{pm.name}</p>
                        <p
                          className={`hidden sm:block text-[11px] mt-1 leading-snug ${
                            active ? 'text-[#c8ccd6]' : 'text-[#4a4f5c]'
                          }`}
                        >
                          {pm.subtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right column: Live Order Summary */}
            <div className="bg-[#fbfbf7] border border-[#111318] p-5 sm:p-6 md:p-8 lg:sticky lg:top-24">
              <div className="flex items-baseline justify-between pb-3.5 border-b border-[#111318]">
                <h3 className="font-display text-2xl md:text-3xl">Ringkasan Pesanan</h3>
                <span className="font-label text-[#4a4f5c]">
                  {items.reduce((acc, i) => acc + i.quantity, 0)} item
                </span>
              </div>

              {items.length === 0 ? (
                <div className="py-6">
                  <p className="text-sm text-[#4a4f5c]">
                    Belum ada produk di tas belanja Anda. Pilih cepat dari koleksi unggulan kami:
                  </p>
                  <div className="mt-4 space-y-2.5">
                    {PRODUCTS.slice(0, 3).map((prod) => (
                      <div
                        key={prod.id}
                        className="flex items-center justify-between gap-3 p-2.5 border border-[#111318]/15"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={prod.image}
                            alt={prod.name}
                            className="w-11 h-14 object-cover bg-[#f2f1eb] shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-medium truncate">{prod.name}</p>
                            <p className="text-xs text-[#4a4f5c] tabular-price">
                              {formatRupiah(prod.price)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onQuickAdd(prod)}
                          className="font-label px-3 py-2 bg-[#111318] text-white hover:bg-[#1f3fd1] transition-colors shrink-0 cursor-pointer"
                        >
                          + Pilih
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="divide-y divide-[#111318]/15 max-h-[300px] overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div key={item.key} className="py-3.5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-14 h-16 object-cover border border-[#111318]/15 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-display text-lg md:text-xl leading-tight truncate">
                            {item.product.name}
                          </p>
                          <p className="text-xs text-[#4a4f5c] mt-0.5">
                            {item.color} · {item.size}
                          </p>
                          <div className="mt-1.5 inline-flex items-center border border-[#111318]/25">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              className="p-1.5 hover:bg-[#111318] hover:text-white cursor-pointer"
                              aria-label="Kurangi"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs tabular-price">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              className="p-1.5 hover:bg-[#111318] hover:text-white cursor-pointer"
                              aria-label="Tambah"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                      <span className="font-display tabular-price text-lg md:text-xl shrink-0">
                        {formatRupiah(item.product.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Promo Code */}
              <div className="mt-4 pt-4 border-t border-[#111318]/15">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-[#4a4f5c] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Masukkan kode promo (DAFASHION10)"
                      className="w-full border border-[#111318]/30 bg-transparent pl-9 pr-3 py-2.5 text-xs focus:outline-none focus:border-[#1f3fd1]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="font-label px-4 border border-[#111318] hover:bg-[#111318] hover:text-white transition-colors cursor-pointer"
                  >
                    Pakai
                  </button>
                </div>
                {promoApplied && (
                  <p className="mt-2 text-xs text-[#1f3fd1] flex items-center gap-1.5 font-medium">
                    <Sparkles className="w-3.5 h-3.5" /> Potongan 10% (DAFASHION10) telah diterapkan.
                  </p>
                )}
                {promoError && <p className="mt-2 text-xs text-red-700">{promoError}</p>}
              </div>

              {/* Totals */}
              <div className="mt-5 pt-4 border-t border-[#111318] space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#4a4f5c]">Subtotal</span>
                  <span className="tabular-price">{formatRupiah(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#1f3fd1]">
                    <span>Diskon Promo (10%)</span>
                    <span className="tabular-price">-{formatRupiah(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#4a4f5c]">Pengiriman ({selectedShipping.name})</span>
                  <span className="tabular-price">
                    {shippingCost === 0 && items.length > 0 ? 'Gratis' : formatRupiah(shippingCost)}
                  </span>
                </div>
                <div className="pt-3.5 border-t border-[#111318]/20 flex justify-between items-baseline">
                  <span className="font-label">Total Final</span>
                  <span className="font-display text-3xl md:text-4xl text-[#1f3fd1] tabular-price">
                    {formatRupiah(grandTotal)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={items.length === 0}
                className="mt-5 w-full py-4 md:py-5 bg-[#1f3fd1] text-white font-label flex items-center justify-center gap-2 hover:bg-[#1630a8] active:scale-[0.99] disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                Konfirmasi &amp; Selesaikan Pesanan <ArrowRight className="w-4 h-4" />
              </button>

              <p className="mt-3 text-[11px] text-center text-[#4a4f5c]">
                Garansi retur &amp; tukar ukuran 7 hari · Harga sudah termasuk PPN
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
