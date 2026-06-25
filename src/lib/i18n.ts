import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Lang = "en" | "id";

const dict = {
  // Navbar
  "nav.home": { en: "Home", id: "Beranda" },
  "nav.catalog": { en: "Catalog", id: "Katalog" },
  "nav.about": { en: "About", id: "Tentang" },

  // Hero
  "hero.eyebrow": { en: "The 2026 Collection", id: "Koleksi 2026" },
  "hero.title.l1": { en: "The architecture", id: "Arsitektur" },
  "hero.title.l2": { en: "of rest.", id: "ketenangan." },
  "hero.body": {
    en: "Eleven layers, hand-tufted in our Florentine atelier. Built for a lifetime of restorative sleep.",
    id: "Sebelas lapisan, dijahit tangan di atelier Florentine kami. Dirancang untuk tidur yang memulihkan seumur hidup.",
  },
  "hero.cta.shop": { en: "Shop the Collection", id: "Belanja Koleksi" },
  "hero.cta.craft": { en: "Our Craft", id: "Karya Kami" },

  // Value props
  "vp.trial.title": { en: "100-Night Trial", id: "Uji Coba 100 Malam" },
  "vp.trial.body": {
    en: "Sleep on it. Truly. If it isn't perfect, we collect it — at no cost to you.",
    id: "Tidurlah di atasnya. Jika tidak sempurna, kami ambil kembali — tanpa biaya.",
  },
  "vp.warranty.title": { en: "10-Year Warranty", id: "Garansi 10 Tahun" },
  "vp.warranty.body": {
    en: "Hand-finished components, guaranteed for a decade of unbroken nights.",
    id: "Komponen dirakit tangan, dijamin satu dekade malam yang tenang.",
  },
  "vp.delivery.title": { en: "White-Glove Delivery", id: "Pengiriman Premium" },
  "vp.delivery.body": {
    en: "Complimentary placement, set-up and removal of your previous mattress.",
    id: "Penempatan, perakitan, dan pengangkutan kasur lama Anda — gratis.",
  },

  // Featured
  "feat.eyebrow": { en: "The Collection", id: "Koleksi" },
  "feat.title": { en: "Three philosophies of sleep.", id: "Tiga filosofi tidur." },
  "feat.viewAll": { en: "View All", id: "Lihat Semua" },

  // Quote
  "quote.body": {
    en: '"A bed is not a piece of furniture. It is a third of your life."',
    id: '"Ranjang bukan sekadar perabot. Ia adalah sepertiga hidup Anda."',
  },
  "quote.author": { en: "— Carlo Bianchi, Founder", id: "— Carlo Bianchi, Pendiri" },

  // Catalog
  "catalog.eyebrow": { en: "Catalog", id: "Katalog" },
  "catalog.title": { en: "The Collection", id: "Koleksi" },
  "catalog.size": { en: "Size", id: "Ukuran" },
  "catalog.firmness": { en: "Firmness", id: "Kekencangan" },
  "catalog.clear": { en: "Clear filters", id: "Hapus filter" },
  "catalog.piece": { en: "piece", id: "produk" },
  "catalog.pieces": { en: "pieces", id: "produk" },
  "catalog.empty": { en: "No pieces match these filters.", id: "Tidak ada produk yang cocok." },
  "size.Single": { en: "Single", id: "Single" },
  "size.Queen": { en: "Queen", id: "Queen" },
  "size.King": { en: "King", id: "King" },
  "firm.Soft": { en: "Soft", id: "Empuk" },
  "firm.Medium": { en: "Medium", id: "Sedang" },
  "firm.Firm": { en: "Firm", id: "Keras" },

  // Product
  "pdp.eyebrow": { en: "Hand-built · Italy", id: "Dirakit Tangan · Italia" },
  "pdp.reviews": { en: "reviews", id: "ulasan" },
  "pdp.size": { en: "Size", id: "Ukuran" },
  "pdp.addToCart": { en: "Add to Cart", id: "Tambahkan ke Keranjang" },
  "pdp.perks": {
    en: "Complimentary white-glove delivery · 100-night trial · 10-year warranty",
    id: "Pengiriman premium gratis · Uji coba 100 malam · Garansi 10 tahun",
  },
  "pdp.inside.eyebrow": { en: "Inside the Mattress", id: "Di Dalam Kasur" },
  "pdp.inside.title": { en: "Eleven layers, considered.", id: "Sebelas lapisan, dirancang." },
  "pdp.notFound": { en: "Piece not found", id: "Produk tidak ditemukan" },
  "pdp.backCatalog": { en: "Back to Catalog", id: "Kembali ke Katalog" },
  "pdp.reviews.eyebrow": { en: "In Their Words", id: "Kata Mereka" },
  "pdp.reviews.title": { en: "A quiet chorus.", id: "Paduan yang tenang." },

  // About
  "about.eyebrow": { en: "Maison · Est. 1962", id: "Maison · Berdiri 1962" },
  "about.title.l1": { en: "The discipline", id: "Disiplin" },
  "about.title.l2": { en: "of stillness.", id: "ketenangan." },
  "about.lead": {
    en: "Three generations of Florentine craft, devoted to a single object: the bed. Each Maison mattress is hand-finished by a single artisan, who signs the underside upon completion. We make eighty pieces a month — no more, no less.",
    id: "Tiga generasi pengrajin Florentine, mengabdi pada satu objek: ranjang. Setiap kasur Maison dirakit oleh seorang pengrajin tunggal, yang menandatangani sisi bawahnya saat selesai. Kami membuat delapan puluh unit per bulan — tidak lebih, tidak kurang.",
  },
  "about.craft.eyebrow": { en: "Craft", id: "Karya" },
  "about.craft.title": { en: "Forty hours, by a single pair of hands.", id: "Empat puluh jam, oleh sepasang tangan." },
  "about.craft.p1": {
    en: "Hand-tufted in horsehair, cashmere and certified organic cotton, every Maison piece is the slow product of a workshop that refuses to scale. We have declined every offer of mechanisation since 1978.",
    id: "Dijahit tangan dengan rambut kuda, kasmir, dan kapas organik bersertifikat, setiap karya Maison adalah hasil bengkel yang menolak diperbesar. Kami menolak setiap tawaran mekanisasi sejak 1978.",
  },
  "about.craft.p2": {
    en: "The result is a mattress that, like all great furniture, only improves with use.",
    id: "Hasilnya adalah kasur yang, seperti semua perabot hebat, hanya membaik dengan waktu.",
  },
  "about.heritage.eyebrow": { en: "Heritage", id: "Warisan" },
  "about.heritage.title": { en: "A house, not a brand.", id: "Sebuah rumah, bukan merek." },
  "about.heritage.p1": {
    en: "Founded by Carlo Bianchi in a single room above a Florentine bookshop, Maison was named for the conviction that a bed is not a piece of furniture — it is a third of your life, and it deserves to be treated with the same care as the rooms it furnishes.",
    id: "Didirikan oleh Carlo Bianchi di sebuah ruangan di atas toko buku Florentine, Maison diberi nama dengan keyakinan bahwa ranjang bukanlah sekadar perabot — ia adalah sepertiga hidup Anda, dan layak diperlakukan dengan perhatian yang sama dengan ruangan yang ditempatinya.",
  },
  "about.heritage.p2": {
    en: "Sixty-two years on, we still answer to that same conviction.",
    id: "Enam puluh dua tahun kemudian, kami masih setia pada keyakinan itu.",
  },

  // Checkout
  "co.eyebrow": { en: "Checkout", id: "Pembayaran" },
  "co.title": { en: "Complete your order", id: "Selesaikan pesanan Anda" },
  "co.empty": { en: "Your cart is empty.", id: "Keranjang Anda kosong." },
  "co.explore": { en: "Explore Catalog", id: "Jelajahi Katalog" },
  "co.contact": { en: "Contact", id: "Kontak" },
  "co.delivery": { en: "Delivery", id: "Pengiriman" },
  "co.payment": { en: "Payment", id: "Pembayaran" },
  "co.email": { en: "Email", id: "Email" },
  "co.phone": { en: "Phone", id: "Telepon" },
  "co.firstName": { en: "First Name", id: "Nama Depan" },
  "co.lastName": { en: "Last Name", id: "Nama Belakang" },
  "co.address": { en: "Address", id: "Alamat" },
  "co.city": { en: "City", id: "Kota" },
  "co.postal": { en: "Postal Code", id: "Kode Pos" },
  "co.country": { en: "Country", id: "Negara" },
  "co.card": { en: "Card Number", id: "Nomor Kartu" },
  "co.exp": { en: "Expiration", id: "Kedaluwarsa" },
  "co.cvc": { en: "CVC", id: "CVC" },
  "co.place": { en: "Place Order", id: "Pesan Sekarang" },
  "co.summary": { en: "Order Summary", id: "Ringkasan Pesanan" },
  "co.subtotal": { en: "Subtotal", id: "Subtotal" },
  "co.shipping": { en: "Shipping", id: "Pengiriman" },
  "co.complimentary": { en: "Complimentary", id: "Gratis" },
  "co.total": { en: "Total", id: "Total" },
  "co.qty": { en: "Qty", id: "Jml" },

  // Cart drawer
  "cart.title": { en: "Your Cart", id: "Keranjang Anda" },
  "cart.empty.title": { en: "Your cart is quiet.", id: "Keranjang Anda sunyi." },
  "cart.empty.body": { en: "Begin with a piece from the collection.", id: "Mulailah dengan sebuah karya dari koleksi." },
  "cart.checkout": { en: "Proceed to Checkout", id: "Lanjut ke Pembayaran" },
  "cart.remove": { en: "Remove", id: "Hapus" },
  "cart.taxes": { en: "Shipping and taxes calculated at checkout.", id: "Ongkir dan pajak dihitung saat pembayaran." },

  // Footer
  "footer.tagline": {
    en: "Hand-built mattresses for those who consider sleep a discipline.",
    id: "Kasur rakitan tangan untuk mereka yang memandang tidur sebagai disiplin.",
  },
  "footer.shop": { en: "Shop", id: "Belanja" },
  "footer.maison": { en: "Maison", id: "Maison" },
  "footer.newsletter": { en: "Newsletter", id: "Buletin" },
  "footer.newsletter.body": {
    en: "Quiet dispatches on sleep, design, and new collections.",
    id: "Kabar tenang tentang tidur, desain, dan koleksi baru.",
  },
  "footer.email": { en: "Your email", id: "Email Anda" },
  "footer.rights": { en: "All rights reserved.", id: "Hak cipta dilindungi." },
  "footer.crafted": { en: "Crafted in Italy · Shipped worldwide", id: "Dibuat di Italia · Dikirim ke seluruh dunia" },
  "footer.catalog": { en: "Catalog", id: "Katalog" },
  "footer.about": { en: "About", id: "Tentang" },
  "footer.craft": { en: "Craftsmanship", id: "Pengerjaan" },
  "footer.journal": { en: "Journal", id: "Jurnal" },
  "footer.contact": { en: "Contact", id: "Kontak" },
} as const;

export type TKey = keyof typeof dict;

interface LangState {
  lang: Lang;
  setLang: (l: Lang) => void;
}

export const useLangStore = create<LangState>()(
  persist(
    (set) => ({
      lang: "en",
      setLang: (lang) => set({ lang }),
    }),
    { name: "maison-lang" }
  )
);

export function useT() {
  const lang = useLangStore((s) => s.lang);
  return (key: TKey) => (dict[key]?.[lang] ?? key) as string;
}

export function useLang() {
  return useLangStore();
}
