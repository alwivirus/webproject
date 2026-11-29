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
  accessMeta: string;
  statusLabel: string;
  url: string;
  ctaLabel: string;
  variant: "group" | "channel";
}

export interface OwnerContact {
  id: "tiktok" | "instagram" | "wa-main" | "wa-backup" | "sociabuzz";
  category: "social" | "whatsapp" | "payment";
  platform: string;
  badge: string;
  title: string;
  subtitle: string;
  copyValue?: string;
  copyLabel?: string;
  description: string;
  href: string;
  ctaLabel: string;
  featured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LyricCue {
  time: number;
  line: string;
}

export const SITE_INFO = {
  brand: "VELZXD",
  tagline: "OFFICIAL STORE",
  subtitle: "OPTIMIZER & GAME ACCOUNT HUB",
  ownerRole: "Owner & Developer",
  logoPath: "/images/velzxd-logo.png",
  introVideoPath: "/videos/intro.mp4",
  waPrimaryNumber: "6282324634848",
  waBackupNumber: "628888268989",
} as const;

/**
 * PENGATURAN SOCIABUZZ — Ganti URL di bawah dengan link SociaBuzz resmi Anda
 * (mis. https://sociabuzz.com/username/shop atau https://sociabuzz.com/username/tribe)
 */
export const SOCIABUZZ_CONFIG = {
  shopUrl: "https://sociabuzz.com/el_hugonewera/tribe",
  tribeUrl: "https://sociabuzz.com/el_hugonewera/tribe",
  feeAmount: 1000,
  feeLabel: "+ Fee Rp 1.000",
  feeNote: "Transaksi via SociaBuzz (QRIS / E-Wallet / VA) dikenakan biaya admin +Rp 1.000.",
} as const;

export const MUSIC_TRACK = {
  title: "Perfect (Lyrics)",
  artist: "Ed Sheeran",
  album: "÷ (Deluxe)",
  durationSec: 263,
  youtubeIds: ["kPhpHvnnn0Q", "2Vv-BfVoq4g", "cNGjD0VG4R8"],
  spotifyUrl: "https://open.spotify.com/track/0tgV32WnUEkVQO7ixNkZ5P",
} as const;

export const PERFECT_LYRIC_CUES: LyricCue[] = [
  { time: 0, line: "Ed Sheeran — Perfect (Lyrics)" },
  { time: 3, line: "I found a love for me..." },
  { time: 11, line: "Darling, just dive right in and follow my lead" },
  { time: 18, line: "Well, I found a girl, beautiful and sweet" },
  { time: 26, line: "Oh, I never knew you were the someone waiting for me" },
  { time: 33, line: "'Cause we were just kids when we fell in love" },
  { time: 41, line: "I will not give you up this time" },
  { time: 48, line: "But darling, just kiss me slow, your heart is all I own" },
  { time: 62, line: "Baby, I'm dancing in the dark with you between my arms" },
  { time: 73, line: "Barefoot on the grass, listening to our favourite song" },
  { time: 80, line: "When you said you looked a mess, I whispered underneath my breath" },
  { time: 89, line: "Darling, you look perfect tonight" },
  { time: 101, line: "Well, I found a woman, stronger than anyone I know" },
  { time: 116, line: "I found a lover, to carry more than just my secrets" },
  { time: 132, line: "We are still kids, but we're so in love" },
  { time: 147, line: "Darling, just hold my hand, be my girl, I'll be your man" },
  { time: 162, line: "Baby, I'm dancing in the dark with you between my arms" },
  { time: 173, line: "Barefoot on the grass, listening to our favourite song" },
  { time: 181, line: "When I saw you in that dress, looking so beautiful" },
  { time: 189, line: "Darling, you look perfect tonight" },
  { time: 205, line: "♪ Instrumental Interlude ♪" },
  { time: 222, line: "Baby, I'm dancing in the dark with you between my arms" },
  { time: 233, line: "I have faith in what I see, now I know I have met an angel in person" },
  { time: 245, line: "And she looks perfect — you look perfect tonight" },
];

export const OPTIMIZER_FEATURES: string[] = [
  "Pembersihan background services, temp file & RAM Windows otomatis",
  "Optimasi input delay mouse/keyboard, power plan & stabilisasi FPS",
  "Tweaking sistem & network latency agar PC / Laptop makin responsif",
  "Aplikasi desktop ringan + panduan instalasi lengkap dari Developer VELZXD",
];

export const LICENSE_TIERS: LicenseTier[] = [
  {
    id: "weekly",
    name: "Lisensi Mingguan",
    duration: "Lisensi Mingguan (7 Hari)",
    description: "Akses penuh 7 hari • Cocok untuk uji performa PC / Laptop",
  },
  {
    id: "monthly",
    name: "Lisensi Bulanan",
    duration: "Lisensi Bulanan (30 Hari)",
    description: "Akses penuh 30 hari • Termasuk free update versi aplikasi",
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
    title: "Terima Aplikasi & Lisensi Login",
    description:
      "Setelah konfirmasi pembayaran, Owner mengirimkan file aplikasi Optimizer PC / Laptop beserta kode Lisensi Login resmi.",
  },
  {
    step: "03",
    title: "Login & Aktifkan Optimizer",
    description:
      "Jalankan aplikasi di PC / Laptop Anda, masukkan lisensi pribadi, lalu aktifkan preset optimasi sebelum bermain game.",
  },
];

export const WHATSAPP_HUBS: WhatsAppChannelItem[] = [
  {
    id: "wa-group",
    badge: "GRUP RESMI",
    category: "COMMUNITY HUB",
    title: "Grup WhatsApp Resmi",
    description:
      "Masuk ke dalam grup utama untuk mengecek stok akun game terbaru, menanyakan detail spek akun, berdiskusi, dan bertransaksi langsung bersama Owner.",
    accessMeta: "Akses Undangan Terverifikasi • Private Link",
    statusLabel: "OPEN MEMBER",
    url: "https://chat.whatsapp.com/DPTHvwQUjzk4id0a2PC1Gq?s=cl&p=a&iam=2",
    ctaLabel: "Masuk Grup WhatsApp",
    variant: "group",
  },
  {
    id: "wa-channel",
    badge: "SALURAN OFFICIAL",
    category: "LIVE BROADCAST",
    title: "Saluran Official WhatsApp",
    description:
      "Ikuti saluran resmi VELZXD agar tidak ketinggalan drop stok akun game terbaru, info harga promo, update versi Optimizer, serta bukti testimoni.",
    accessMeta: "Update Stok & Info Resmi • 1-Klik Ikuti",
    statusLabel: "ACTIVE FEED",
    url: "https://whatsapp.com/channel/0029Vb8u6a9GJP8H3Jy7bG0I",
    ctaLabel: "Ikuti Saluran Official",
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
    text: "Pastikan hanya masuk melalui tombol Grup & Saluran resmi di website VELZXD.",
  },
  {
    code: "04 / DIRECT DEAL",
    text: "Konfirmasi pembelian langsung ke WhatsApp Utama atau WhatsApp Cadangan resmi.",
  },
];

export const OWNER_CONTACTS: OwnerContact[] = [
  {
    id: "tiktok",
    category: "social",
    platform: "TIKTOK OFFICIAL",
    badge: "TIKTOK",
    title: "@emu_velz",
    subtitle: "Official TikTok Creator",
    copyValue: "@emu_velz",
    copyLabel: "Username TikTok",
    description:
      "Konten showcase performa Optimizer, video preview, dan update terbaru dari VELZXD.",
    href: "https://www.tiktok.com/@emu_velz",
    ctaLabel: "Buka TikTok",
  },
  {
    id: "instagram",
    category: "social",
    platform: "INSTAGRAM OFFICIAL",
    badge: "INSTAGRAM",
    title: "@fidz_alq",
    subtitle: "Official Instagram Profile",
    copyValue: "@fidz_alq",
    copyLabel: "Username Instagram",
    description:
      "Akun Instagram resmi Owner untuk DM, sorotan testimoni pembeli, dan profil pribadi.",
    href: "https://www.instagram.com/fidz_alq",
    ctaLabel: "Buka Instagram",
  },
  {
    id: "wa-main",
    category: "whatsapp",
    platform: "WHATSAPP UTAMA",
    badge: "PRIORITAS",
    title: "WhatsApp Utama",
    subtitle: "Fast Response • Order & Support",
    description:
      "Jalur chat utama untuk pemesanan Optimizer PC / Laptop, aktivasi Lisensi Login, dan pembelian Akun Game.",
    href: "https://wa.me/6282324634848?text=Halo%20VELZXD%2C%20saya%20ingin%20order%20atau%20bertanya%20tentang%20produk.",
    ctaLabel: "Chat WA Utama",
    featured: true,
  },
  {
    id: "wa-backup",
    category: "whatsapp",
    platform: "WHATSAPP CADANGAN",
    badge: "CADANGAN",
    title: "WhatsApp Cadangan",
    subtitle: "Admin Alternatif • Resmi VELZXD",
    description:
      "Jalur WhatsApp cadangan resmi apabila kontak utama sedang sibuk atau dalam antrean pesan.",
    href: "https://wa.me/628888268989?text=Halo%20Admin%20Cadangan%20VELZXD%2C%20saya%20ingin%20order%20atau%20bertanya%20tentang%20produk.",
    ctaLabel: "Chat WA Cadangan",
  },
  {
    id: "sociabuzz",
    category: "payment",
    platform: "SOCIABUZZ OFFICIAL",
    badge: "+ FEE 1K",
    title: "SociaBuzz VELZXD",
    subtitle: "Shop & Support • QRIS / E-Wallet",
    description:
      "Pembayaran otomatis & dukungan kreator via SociaBuzz (QRIS, Dana, OVO, GoPay, Transfer). Dikenakan biaya admin +Rp 1.000.",
    href: SOCIABUZZ_CONFIG.tribeUrl,
    ctaLabel: "Buka SociaBuzz",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Bagaimana cara mendapatkan Aplikasi Optimizer PC / Laptop dan Lisensi Login?",
    answer:
      "Pilih paket pada bagian Optimizer lalu klik tombol Order. Format pesan otomatis akan mengarahkan Anda ke WhatsApp Owner VELZXD (Utama atau Cadangan). Setelah transaksi terkonfirmasi, file aplikasi Optimizer PC / Laptop resmi dan kode Lisensi Login langsung dikirimkan beserta panduan instalasi.",
  },
  {
    question: "Di mana daftar stok Akun Game yang sedang ready dapat dilihat?",
    answer:
      "Seluruh katalog akun game yang tersedia dibagikan secara langsung melalui Grup WhatsApp Resmi dan Saluran Official WhatsApp pada bagian Akun Game. Anda cukup klik tombol masuk atau ikuti saluran di halaman ini.",
  },
  {
    question: "Apa perbedaan WhatsApp Utama dan WhatsApp Cadangan?",
    answer:
      "WhatsApp Utama adalah jalur prioritas untuk seluruh order dan dukungan teknis. Jika sedang antre atau butuh respon alternatif, Anda dapat langsung menekan tombol WhatsApp Cadangan resmi di bagian Profil Owner.",
  },
];
