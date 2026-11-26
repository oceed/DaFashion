export type Category = 'Semua' | 'Atasan' | 'Outer' | 'Bawahan' | 'Aksesori';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  category: Exclude<Category, 'Semua'>;
  tagline: string;
  description: string;
  material: string;
  price: number;
  compareAtPrice: number;
  sizes: string[];
  colors: ProductColor[];
  image: string;
  badge?: string;
  shippingNote: string;
  stock: number;
}

export interface CartItem {
  key: string;
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

export const CATEGORIES: Category[] = [
  'Semua',
  'Atasan',
  'Outer',
  'Bawahan',
  'Aksesori',
];

export const PRODUCTS: Product[] = [
  {
    id: 'kemeja-linen-camp',
    code: '01',
    name: 'Kemeja Linen Camp-Collar',
    category: 'Atasan',
    tagline: 'Campuran linen-katun berpori dengan kerah terbuka yang rapi.',
    description:
      'Kemeja pria berpotongan boxy-relaxed dengan kerah camp-collar yang terstruktur namun tetap ringan. Menggunakan tenunan linen dan katun sisir yang sejuk untuk aktivitas profesional maupun kasual.',
    material: '55% Linen Alami, 45% Katun Sisir 170gsm',
    price: 169000,
    compareAtPrice: 349000,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Putih Kapur', hex: '#f4f2eb' },
      { name: 'Biru Kobalt', hex: '#1f3fd1' },
      { name: 'Hitam Arang', hex: '#181a20' },
    ],
    image: '/images/mens-linen-shirt.jpg',
    badge: 'Terlaris',
    shippingNote: 'Pengiriman hari yang sama (< 15.00 WIB)',
    stock: 28,
  },
  {
    id: 'jaket-workwear-twill',
    code: '02',
    name: 'Jaket Workwear Twill',
    category: 'Outer',
    tagline: 'Kanvas twill 12oz dengan struktur bahu presisi.',
    description:
      'Produk unggulan musim ini. Jaket chore berpotongan lurus dengan tiga saku fungsional dan kancing matte. Diproduksi langsung oleh workshop kami tanpa biaya distribusi berlapis.',
    material: '100% Cotton Twill 12oz, Pre-Washed',
    price: 279000,
    compareAtPrice: 599000,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Hitam Arang', hex: '#181a20' },
      { name: 'Abu Batu', hex: '#5f646e' },
    ],
    image: '/images/mens-spotlight-jacket.jpg',
    badge: 'Unggulan',
    shippingNote: 'Pengiriman hari yang sama (< 15.00 WIB)',
    stock: 16,
  },
  {
    id: 'celana-pleated-relaxed',
    code: '03',
    name: 'Celana Pleated Relaxed',
    category: 'Bawahan',
    tagline: 'Lipit tunggal dengan jatuhan kain rapi dan minim kusut.',
    description:
      'Celana panjang pria berpotongan straight-relaxed dengan detail satu lipit depan untuk keleluasaan gerak optimal. Serbaguna untuk dipadukan dengan sepatu kulit maupun sneakers minimalis.',
    material: 'Poly-Viscose Twill 220gsm, Anti Kusut',
    price: 199000,
    compareAtPrice: 399000,
    sizes: ['29', '30', '32', '34'],
    colors: [
      { name: 'Krem Gading', hex: '#e9e2d2' },
      { name: 'Hitam Arang', hex: '#181a20' },
    ],
    image: '/images/mens-trousers.jpg',
    shippingNote: 'Pengiriman hari yang sama (< 15.00 WIB)',
    stock: 22,
  },
  {
    id: 'knit-polo-kobalt',
    code: '04',
    name: 'Knit Polo Kobalt',
    category: 'Atasan',
    tagline: 'Rajut katun halus 12-gauge yang ringan dan sejuk.',
    description:
      'Polo rajut lengan pendek dengan kerah terbuka tanpa kancing. Dirajut dari benang katun sisir halus untuk menghadirkan tekstur rapi dan kenyamanan sepanjang hari.',
    material: '100% Katun Rajut Halus 12-Gauge',
    price: 159000,
    compareAtPrice: 319000,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Biru Kobalt', hex: '#1f3fd1' },
      { name: 'Putih Kapur', hex: '#f4f2eb' },
      { name: 'Hitam Arang', hex: '#181a20' },
    ],
    image: '/images/mens-knit-polo.jpg',
    badge: 'Edisi Khusus',
    shippingNote: 'Pengiriman hari yang sama (< 15.00 WIB)',
    stock: 30,
  },
  {
    id: 'overshirt-poplin',
    code: '05',
    name: 'Overshirt Katun Poplin',
    category: 'Outer',
    tagline: 'Lapisan luar ringan yang rapi untuk berbagai agenda.',
    description:
      'Overshirt serbaguna berpotongan lurus dengan saku dada tersembunyi. Dirancang fleksibel untuk dikenakan terbuka sebagai luaran maupun dikancing penuh sebagai kemeja utama.',
    material: '100% Heavy Cotton Poplin 195gsm',
    price: 219000,
    compareAtPrice: 449000,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Hitam Arang', hex: '#181a20' },
      { name: 'Krem Gading', hex: '#e9e2d2' },
    ],
    image: '/images/mens-overshirt.jpg',
    shippingNote: 'Pengiriman hari yang sama (< 15.00 WIB)',
    stock: 19,
  },
  {
    id: 'tas-selempang-kanvas',
    code: '06',
    name: 'Tas Kanvas Crossbody 16oz',
    category: 'Aksesori',
    tagline: 'Kanvas tahan percikan air, kapasitas laptop 14 inci.',
    description:
      'Tas selempang dan jinjing berstruktur kokoh dari kanvas katun 16oz dengan aksen jahitan biru kobalt khas DaFashion serta tali webbing hitam matte.',
    material: 'Kanvas Katun 16oz Water-Repellent',
    price: 149000,
    compareAtPrice: 299000,
    sizes: ['One Size'],
    colors: [
      { name: 'Kanvas Alami', hex: '#e5ded0' },
      { name: 'Hitam Arang', hex: '#181a20' },
    ],
    image: '/images/mens-sling-tote.jpg',
    shippingNote: 'Pengiriman hari yang sama (< 15.00 WIB)',
    stock: 25,
  },
];

export const FAQS = [
  {
    q: 'Mengapa harga DaFashion lebih efisien dibandingkan ritel konvensional?',
    a: 'Seluruh koleksi DaFashion diproduksi secara mandiri bersama workshop rekanan kami di Bandung dan didistribusikan langsung kepada pelanggan. Dengan memangkas rantai distributor dan biaya sewa ritel, Anda mendapatkan kualitas bahan yang sama dengan harga lebih rasional.',
  },
  {
    q: 'Bagaimana ketentuan waktu pengiriman pesanan?',
    a: 'Pesanan yang terkonfirmasi sebelum pukul 15.00 WIB akan melalui tahap inspeksi kualitas dan diserahkan ke pihak ekspedisi pada hari yang sama. Kami menyediakan layanan Kilat Same-Day (Jabodetabek & Bandung) serta Ekspres 1–2 hari kerja ke seluruh Indonesia.',
  },
  {
    q: 'Bagaimana kebijakan penukaran ukuran atau pengembalian produk?',
    a: 'Setiap pembelian dilengkapi garansi penukaran ukuran atau pengembalian selama 7 hari sejak paket diterima, dengan syarat label masih terpasang dan produk dalam kondisi belum dicuci. Tim layanan pelanggan kami siap membantu prosesnya secara cepat.',
  },
  {
    q: 'Apakah transaksi dapat diselesaikan langsung melalui website ini?',
    a: 'Ya. Anda dapat memilih produk, varian warna, ukuran, serta layanan pengiriman, kemudian menyelesaikan pembayaran secara langsung di halaman checkout melalui QRIS, Virtual Account Bank, maupun layanan COD.',
  },
];

export function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString('id-ID')}`;
}
