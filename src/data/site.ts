// Pengaturan situs: satu tempat untuk data bisnis.
// Nilai bertanda TODO perlu dikonfirmasi pemilik sebelum situs dipublikasikan.

export const site = {
  name: 'Semut Merah Event Organizer',
  shortName: 'Semut Merah',
  url: 'https://semutmerah.id', // TODO: ganti setelah domain dibeli
  tagline: 'Outbound edukatif, capacity building, dan gathering di Kemuning, Ngargoyoso, dan Tawangmangu.',
  description:
    'Semut Merah Event Organizer menyusun outbound edukatif, capacity building, family gathering, jeep, dan river tubing untuk sekolah, keluarga, komunitas, dan perusahaan di Kemuning, Ngargoyoso, dan Tawangmangu, Karanganyar.',

  whatsapp: '6282140428760',
  whatsappDisplay: '0821-4042-8760',
  contactPerson: 'Umi Hanin',
  motto: 'Sahabat Anda di setiap acara',
  email: 'teamsemutmerah@gmail.com', // dari halaman Facebook; TODO konfirmasi
  address: {
    locality: 'Kemuning, Ngargoyoso', // TODO: alamat basecamp lengkap
    region: 'Karanganyar, Jawa Tengah',
    country: 'ID',
  },
  social: {
    instagram: 'https://www.instagram.com/semutmerah.outbond/',
    facebook: 'https://www.facebook.com/semutmerahorganizer/',
    youtube: 'https://www.youtube.com/@semutmerahoutbound',
    tiktok: 'https://www.tiktok.com/@semutmerah.eo', // dari pricelist; TODO konfirmasi platform
  },
  // Umami (self-hosted). Isi setelah Umami terpasang di VPS; kosong = tidak dimuat.
  analytics: { umamiSrc: '', umamiId: '' },
} as const;

export const waLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const rupiah = (n: number) => 'Rp' + n.toLocaleString('id-ID');
