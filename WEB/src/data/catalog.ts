export interface LicenseTier {
  id: string;
  name: string;
  duration: string;
  description: string;
  featured?: boolean;
  badge?: string;
}

export interface WhatsAppChannelItem {
  id: string;
  badge: string;
  category: string;
  title: string;
  description: string;
  url: string;
  displayUrl: string;
  ctaLabel: string;
  copyLabel: string;
  variant: "group" | "channel";
}

export interface OwnerContact {
  id: "tiktok" | "instagram" | "wa-main" | "wa-backup";
  platform: string;
  badge: string;
  handle: string;
  copyValue: string;
  copyLabel: string;
  description: string;
  href: string;
  ctaLabel: string;
  featured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_INFO = {
  brand: "VELZXD",
  tagline: "OFFICIAL STORE",
  subtitle: "OPTIMIZER & GAME ACCOUNT HUB",
  ownerRole: "Owner & Developer",
  introVideoPath: "/videos/intro.mp4",
  waPrimaryNumber: "6282324634848",
  waPrimaryDisplay: "082324634848",
  waBackupNumber: "628888268989",
  waBackupDisplay: "08888268989",
} as const;

export const OPTIMIZER_FEATURES: string[] = [
  "Pembersihan background process & cache secara otomatis",
  "Optimasi respons sentuhan & stabilisasi FPS saat bermain",
  "Ukuran ringan, antarmuka bersih, dan mudah dipasang",
  "Dilengkapi panduan instalasi langsung dari Developer VELZXD",
];

export const LICENSE_TIERS: LicenseTier[] = [
  {
    id: "weekly",
    name: "Lisensi Mingguan",
    duration: "Lisensi Mingguan (7 Hari)",
    description: "Akses penuh 7 hari • Cocok untuk uji performa perangkat",
  },
  {
    id: "monthly",
    name: "Lisensi Bulanan",
    duration: "Lisensi Bulanan (30 Hari)",
    description: "Akses penuh 30 hari • Termasuk free update versi APK",
  },
  {
    id: "permanent",
    name: "Lisensi Permanent",
    duration: "Lisensi Permanent (Lifetime)",
    description: "Akses selamanya • Prioritas support & pembaruan resmi",
    featured: true,
    badge: "POPULER",
  },
];

export const ACTIVATION_STEPS = [
  {
    step: "01",
    title: "Pilih Paket & Hubungi Owner",
    description:
      "Klik tombol order untuk mengirim format pemesanan otomatis ke WhatsApp Utama atau Cadangan VELZXD.",
  },
  {
    step: "02",
    title: "Terima APK & Lisensi Login",
    description:
      "Setelah konfirmasi pembayaran, Owner mengirimkan file Optimizer APK beserta kode Lisensi Login resmi.",
  },
  {
    step: "03",
    title: "Login & Aktifkan Optimizer",
    description:
      "Pasang aplikasi, masukkan lisensi pribadi Anda, lalu aktifkan profil performa sebelum bermain game.",
  },
];

export const WHATSAPP_HUBS: WhatsAppChannelItem[] = [
  {
    id: "wa-group",
    badge: "LINK GROUP",
    category: "COMMUNITY",
    title: "Grup WhatsApp Resmi",
    description:
      "Masuk ke dalam grup utama untuk mengecek stok akun game terbaru, menanyakan detail spek akun, berdiskusi, dan bertransaksi langsung bersama Owner.",
    url: "https://chat.whatsapp.com/DPTHvwQUjzk4id0a2PC1Gq?s=cl&p=a&iam=2",
    displayUrl: "chat.whatsapp.com/DPTHvwQUjzk4id0a2PC1Gq",
    ctaLabel: "Masuk Grup WhatsApp",
    copyLabel: "Link Grup WhatsApp",
    variant: "group",
  },
  {
    id: "wa-channel",
    badge: "SALURAN OFFICIAL",
    category: "BROADCAST",
    title: "Saluran Official WhatsApp",
    description:
      "Ikuti saluran resmi VELZXD agar tidak ketinggalan drop stok akun game terbaru, info harga promo, update versi Optimizer, serta bukti testimoni.",
    url: "https://whatsapp.com/channel/0029Vb8u6a9GJP8H3Jy7bG0I",
    displayUrl: "whatsapp.com/channel/0029Vb8u6a9GJP8H3Jy7bG0I",
    ctaLabel: "Ikuti Saluran Official",
    copyLabel: "Link Saluran Official",
    variant: "channel",
  },
];

export const ACCOUNT_GUARANTEES = [
  {
    code: "01 / READY STOK",
    text: "Stok akun game diperbarui rutin lengkap dengan screenshot & rincian spesifikasi.",
  },
  {
    code: "02 / TRANSPARAN",
    text: "Detail akun, status bind, dan harga dijelaskan secara terbuka sebelum deal.",
  },
  {
    code: "03 / JALUR RESMI",
    text: "Pastikan hanya masuk melalui link Grup & Saluran resmi di website VELZXD.",
  },
  {
    code: "04 / DIRECT DEAL",
    text: "Konfirmasi pembelian langsung ke nomor WhatsApp Utama atau Cadangan resmi.",
  },
];

export const OWNER_CONTACTS: OwnerContact[] = [
  {
    id: "tiktok",
    platform: "TIKTOK OFFICIAL",
    badge: "TIKTOK",
    handle: "@emu_velz",
    copyValue: "@emu_velz",
    copyLabel: "Username TikTok",
    description:
      "Konten showcase performa Optimizer, video preview, dan update terbaru dari VELZXD.",
    href: "https://www.tiktok.com/@emu_velz",
    ctaLabel: "Buka TikTok",
  },
  {
    id: "instagram",
    platform: "INSTAGRAM OFFICIAL",
    badge: "INSTAGRAM",
    handle: "@fidz_alq",
    copyValue: "@fidz_alq",
    copyLabel: "Username Instagram",
    description:
      "Akun Instagram resmi Owner untuk DM, sorotan testimoni pembeli, dan profil pribadi.",
    href: "https://www.instagram.com/fidz_alq",
    ctaLabel: "Buka Instagram",
  },
  {
    id: "wa-main",
    platform: "WHATSAPP UTAMA",
    badge: "WA UTAMA",
    handle: "0823-2463-4848",
    copyValue: "082324634848",
    copyLabel: "Nomor WA Utama",
    description:
      "Nomor utama untuk pemesanan Optimizer APK, aktivasi Lisensi Login, dan pembelian Akun Game.",
    href: "https://wa.me/6282324634848?text=Halo%20VELZXD%2C%20saya%20ingin%20order%20atau%20bertanya%20tentang%20produk.",
    ctaLabel: "Chat WA Utama",
    featured: true,
  },
  {
    id: "wa-backup",
    platform: "WHATSAPP CADANGAN",
    badge: "WA CADANGAN",
    handle: "0888-8268-989",
    copyValue: "08888268989",
    copyLabel: "Nomor WA Cadangan",
    description:
      "Nomor WhatsApp cadangan resmi apabila nomor utama sedang sibuk atau dalam antrean chat.",
    href: "https://wa.me/628888268989?text=Halo%20Admin%20Cadangan%20VELZXD%2C%20saya%20ingin%20order%20atau%20bertanya%20tentang%20produk.",
    ctaLabel: "Chat WA Cadangan",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Bagaimana cara mendapatkan Optimizer APK dan Lisensi Login?",
    answer:
      "Pilih paket pada bagian Optimizer lalu klik tombol Order. Format pesan otomatis akan mengarahkan Anda ke WhatsApp Owner VELZXD (Utama atau Cadangan). Setelah transaksi terkonfirmasi, file APK resmi dan kode Lisensi Login langsung dikirimkan beserta panduan instalasi.",
  },
  {
    question: "Di mana daftar stok Akun Game yang sedang ready dapat dilihat?",
    answer:
      "Seluruh katalog akun game yang tersedia dibagikan secara langsung melalui Grup WhatsApp Resmi dan Saluran Official WhatsApp pada bagian Akun Game. Anda cukup klik tombol masuk atau ikuti saluran di halaman ini.",
  },
  {
    question: "Apa perbedaan WhatsApp Utama dan WhatsApp Cadangan?",
    answer:
      "WhatsApp Utama (082324634848) adalah jalur prioritas untuk seluruh order dan dukungan teknis. Jika sedang antre atau butuh respon alternatif, Anda dapat menghubungi WhatsApp Cadangan resmi (08888268989).",
  },
];
