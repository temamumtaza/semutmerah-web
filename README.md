# Semut Merah — Website

Website funnel organik Semut Merah Event Organizer: outbound edukatif, capacity building, dan gathering di Kemuning, Ngargoyoso, dan Tawangmangu (Karanganyar). Semua jalur berakhir di WhatsApp.

- **Stack:** Astro 7 (statis, tanpa framework JS), CSS mobile-first, satu skrip interaksi vanilla (`src/scripts/ui.ts`).
- **Hosting:** VPS (Caddy). Lihat `deploy/`.

## Perintah

```bash
npm install        # sekali
npm run dev        # http://localhost:4321
npm run build      # hasil di dist/
npm run preview    # cek hasil build
```

## Struktur

| Lokasi | Isi |
|---|---|
| `src/data/site.ts` | Nama, WhatsApp, email, alamat, media sosial, domain, Umami |
| `src/data/portfolio.ts` | Daftar kegiatan dari Drive (`publish: false` sampai ada izin klien) |
| `src/data/faq.ts` | FAQ umum |
| `src/content/programs/` | 4 program: sekolah, keluarga, komunitas, perusahaan |
| `src/content/activities/` | 7 paket (tarif dari Pricelist 2026) |
| `src/content/locations/` | Kemuning, Ngargoyoso, Tawangmangu |
| `src/content/articles/` | Artikel SEO |
| `src/styles/semut.css` | Token desain + komponen (design master) |
| `src/styles/site.css` | Layout mobile-first + animasi |
| `src/scripts/ui.ts` | Interaksi: reveal, header, count-up, rail, filter, pencari program, lightbox, share, tracking WA |
| `src/pages/rencanakan.astro` | Form → WhatsApp |

### Menambah artikel
Buat file baru di `src/content/articles/nama-artikel.md` dengan frontmatter yang sama seperti artikel lain, lalu `npm run build`.

### Mengubah harga
Edit `tiers` dan `price` di file paket terkait di `src/content/activities/`.

## Deploy ke VPS (sekali setup)

1. Arahkan DNS domain (A record `@` dan `www`) ke IP VPS.
2. Di VPS: pasang Caddy, buat folder situs.
   ```bash
   sudo apt install -y caddy rsync
   sudo mkdir -p /var/www/semutmerah && sudo chown $USER /var/www/semutmerah
   ```
3. Buka port 80 dan 443 di Oracle Cloud (Security List / NSG) **dan** di firewall VPS (`iptables`/`ufw`).
4. Salin `deploy/Caddyfile` ke `/etc/caddy/Caddyfile`, lalu `sudo systemctl reload caddy`.
5. Dari komputer lokal: `VPS=ubuntu@IP_VPS ./deploy/deploy.sh`.
6. Daftarkan domain di Google Search Console dan kirim `https://DOMAIN/sitemap-index.xml`.

## Sebelum go-live: perlu dikonfirmasi

- [ ] Domain final → `src/data/site.ts` (`url`), `astro.config.mjs` (`site`), `public/robots.txt`, `deploy/Caddyfile`
- [ ] Alamat basecamp lengkap → `site.address`
- [ ] Email `teamsemutmerah@gmail.com` masih aktif?
- [ ] Instagram: link `@semutmerah.outbond` (dari Anda) vs `@semutmerah.outbound` (di pricelist) — mana yang benar?
- [ ] TikTok `@semutmerah.eo` benar?
- [ ] Perlengkapan keamanan river tubing (helm, pelampung) — boleh disebut?
- [ ] Akomodasi Villa Sekipan / River Hill: tetap ditampilkan di halaman Tawangmangu?
- [ ] Izin klien untuk menampilkan nama kegiatan di portofolio + segmen "Sat Set Wonorejo" dan "eNer"
- [ ] Foto tambahan per program (terutama keluarga & komunitas)
- [ ] Umami: isi `site.analytics` setelah terpasang
