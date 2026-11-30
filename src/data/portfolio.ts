// Daftar kegiatan dari folder dokumentasi Google Drive.
// `publish: false` = belum tampil di situs (menunggu izin klien + foto).
// Setelah izin ada: set publish: true, isi date/location/activities/summary/photos.
// Segmen 'cek' = belum jelas, konfirmasi ke pemilik.

export type Segment = 'sekolah' | 'keluarga' | 'komunitas' | 'perusahaan' | 'cek';

export interface PortfolioItem {
  slug: string;
  name: string;
  segment: Segment;
  publish: boolean;
  date?: string;
  location?: string;
  activities?: string[];
  summary?: string;
}

const p = (slug: string, name: string, segment: Segment): PortfolioItem => ({ slug, name, segment, publish: false });

export const portfolio: PortfolioItem[] = [
  p('ibnu-abbas-klaten', 'Ibnu Abbas Klaten', 'sekolah'),
  p('kb-ra-binaul-ummah', 'KB / RA Binaul Ummah', 'sekolah'),
  p('kb-annawawi', 'KB Annawawi', 'sekolah'),
  p('mi-harapan-umat-karanganyar', 'MI Harapan Umat Karanganyar', 'sekolah'),
  p('min-3-boyolali', 'MIN 3 Boyolali', 'sekolah'),
  p('ra-jatirejo', 'RA Jatirejo', 'sekolah'),
  p('ra-qurota-ayun', "RA Qurota A'yun", 'sekolah'),
  p('sd-03-karangbangun', 'SD 03 Karangbangun', 'sekolah'),
  p('sdit-insan-madani', 'SDIT Insan Madani', 'sekolah'),
  p('sdn-01-bratan', 'SDN 01 Bratan', 'sekolah'),
  p('sdn-kawatan', 'SDN Kawatan', 'sekolah'),
  p('ra-sudirman-pabongan', 'Taman Celosia RA Sudirman Pabongan', 'sekolah'),
  p('tk-ngelgok', 'TK Ngelgok', 'sekolah'),
  p('tpa-al-fajr-brujul-jaten', 'TPA Al-Fajr Brujul Jaten', 'sekolah'),
  p('trah-partono', 'Keluarga Besar Trah Partono', 'keluarga'),
  p('alumni-smp-barunawati', 'Alumni SMP Barunawati', 'komunitas'),
  p('mama-mama-kece-tawangsari', 'Mama-Mama Kece Tawangsari', 'komunitas'),
  p('marah-sholihah', "Mar'ah Sholihah", 'komunitas'),
  p('ummahat-masjid-istiqomah-kemuning', 'Ummahat Masjid Istiqomah Kemuning', 'komunitas'),
  p('yayasan-bm-al-itqon', 'Yayasan BM Al Itqon', 'komunitas'),
  p('sat-set-wonorejo', 'Sat Set Wonorejo', 'cek'),
  p('ener', 'eNer', 'cek'),
  p('pt-amarta-mikro-fintek', 'PT Amarta Mikro Fintek Lamongan', 'perusahaan'),
];

export const segmentLabel: Record<Segment, string> = {
  sekolah: 'Sekolah & madrasah',
  keluarga: 'Keluarga',
  komunitas: 'Komunitas & yayasan',
  perusahaan: 'Perusahaan & lembaga',
  cek: 'Lainnya',
};
