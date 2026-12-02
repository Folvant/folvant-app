# Update FOLVANT 1.0.8

Upload FOLVANT-v1.0.8-VPS.zip ke /project/folvant/, lalu gunakan updater awal yang sama dengan nama file sebenarnya. Jika namanya mengandung spasi seperti (1), beri tanda kutip pada seluruh path.

```bash
bash /project/folvant/update-folvant.sh /project/folvant/FOLVANT-v1.0.8-VPS.zip
curl -fsS https://folvant.space/api/health
```

Tidak ada variabel .env atau migrasi baru. Data, .env, unggahan, draft, watchlist dan konfigurasi jaringan dipertahankan. Spotlight awal diganti ke US Equity ETF Mix dengan ikon ETF; tanggal dan return dihitung dari data penutupan terverifikasi. Snapshot rilis ini sampai 1 Desember 2026, bukan data intraday 2 Desember.

Penghapusan tampilan v1.0.7 sudah disertakan. Histori diperiksa tiap jam atau saat pergantian tanggal New York; bar yang belum selesai tidak digunakan. Bila sumber gagal, tanggal terakhir tetap ditampilkan tanpa membuat return baru.

## Panduan jaringan dan operasional sebelumnya

# FOLVANT 1.0.6 — token proyek Elysium; fitur dan data basket dipertahankan

Jangan pasang 1.0.5 untuk kebutuhan ini. Gunakan updater awal yang sama dengan ZIP baru; nama file boleh mengandung spasi asalkan seluruh path diberi tanda kutip.

```bash
bash /project/folvant/update-folvant.sh /project/folvant/FOLVANT-v1.0.6-VPS.zip
curl -fsS https://folvant.space/api/health
curl -fsS https://folvant.space/api/project/status
curl -fsS https://folvant.space/api/status
```

Token proyek disiapkan di Elysium 99901 / HYPE untuk launch lewat Montra. Basket yang lama tetap memakai kontrak dan jaringan asalnya, Robinhood 4663 / ETH. Health membedakan projectChainId dan basketChainId; status basket chainId 4663 adalah benar. Mengganti nama jaringan saja tidak memindahkan kontrak atau kepemilikan.

Updater membuat backup normalnya serta mempertahankan .env, database, uploads dan .local. Tidak ada migrasi/skema baru atau penghapusan localStorage. Draft, watchlist, alamat vault, riwayat dan fitur lama tetap memakai key aslinya.

Tidak wajib mengubah .env: RH_RPC_URL tetap untuk basket; ELYSIUM_RPC_URL opsional untuk pembacaan Elysium. Setelah launch, tambahkan FOLVANT_TOKEN_ADDRESS dan FOLVANT_MONTRA_URL yang sebenarnya, lalu `pm2 restart folvant --update-env` dan `pm2 save`. Jangan masukkan private key.

Periksa koneksi Elysium terpisah dengan `curl -fsS https://folvant.space/api/network-check`. Lihat log dengan `pm2 logs folvant --lines 80`. Pemulihan memakai updater yang sama dan ZIP 1.0.4 dengan nama file sebenarnya. Fitur berbayar upstream HSET tetap dikecualikan seperti versi awal, bukan diaktifkan oleh token proyek baru.

## Panduan pemasangan awal dan operasional basket

# Panduan FOLVANT 1.0.0 — Ubuntu, Termius, domain dan HTTPS

Paket: `FOLVANT-v1.0.0-VPS.zip`. Updater tetap: `update-folvant.sh`.
Root proyek `/project/folvant`, aplikasi `/project/folvant/folvant-mvp`, PM2 `folvant`, port `3140`, Node `24.x`. Domain lengkap belum diberikan, jadi `YOUR_DOMAIN` harus diganti dengan domain/subdomain yang benar. Spaces adalah tempat mengatur domain; Ubuntu menjalankan aplikasinya dan Termius dipakai untuk SSH/SFTP. InferHub tidak dibutuhkan oleh versi ini.

## 1. Masuk ke VPS dan siapkan prasyarat

Masuk melalui Termius menggunakan IP VPS dan akun SSH. Contoh di bawah memakai satu akun `root` secara konsisten. Jika memakai user deploy, beri kepemilikan `/project/folvant` kepada user tersebut dan jalankan seluruh command PM2/updater dengan user itu. Jangan berganti antara `root` dan user lain untuk PM2.

```bash
sudo apt update
sudo apt install -y curl ca-certificates python3 unzip nginx certbot python3-certbot-nginx
node --version
npm --version
```

Jika Node belum ada atau bukan versi 24, pasang Node 24 dari distribusi resmi NodeSource untuk Ubuntu. Unduh skripnya terlebih dahulu, lalu jalankan:

```bash
curl -fsSL https://deb.nodesource.com/setup_24.x -o /tmp/nodesource-node24.sh
sudo bash /tmp/nodesource-node24.sh
sudo apt install -y nodejs
node --version
sudo npm install -g pm2
pm2 --version
```

Jika VPS sudah berisi aplikasi lain, jangan mengganti Node yang dipakainya tanpa memeriksa kompatibilitas. Gunakan instalasi Node 24 terpisah untuk akun FOLVANT bila perlu. Rekomendasi kapasitas untuk kompilasi kontrak: RAM 2 GB atau lebih dan ruang kosong untuk backup serta dependensi.

## 2. Buat folder dan upload lewat SFTP Termius

```bash
mkdir -p /project/folvant
cd /project/folvant
```

Upload **dua file** berikut ke `/project/folvant/`:

- `FOLVANT-v1.0.0-VPS.zip`
- `update-folvant.sh`

Jangan taruh updater di dalam folder `folvant-mvp`. ZIP sudah memiliki satu folder aplikasi dan tidak boleh diekstrak ke dalam folder bernama sama lagi.

## 3. Pemasangan pertama

```bash
chmod +x /project/folvant/update-folvant.sh
bash /project/folvant/update-folvant.sh /project/folvant/FOLVANT-v1.0.0-VPS.zip
curl -fsS http://127.0.0.1:3140/api/health
pm2 status folvant
```

Updater memvalidasi identitas dan hash isi arsip, mengekstrak di staging, menjalankan `npm ci`, build dan pemeriksaan server, lalu menjalankan PM2. `.env` dibuat dari `.env.example` hanya pada pemasangan pertama. Database SQLite dibuat dan dimigrasi otomatis saat server mulai; tidak ada database eksternal yang wajib dipasang. Tidak perlu ekstraksi, build atau restart manual.

Health yang diharapkan berisi `ok:true`, `project:"folvant"`, `version:"1.0.0"`, `database:"ready"`, `chainId:4663`.

## 4. Konfigurasi .env

```bash
nano /project/folvant/folvant-mvp/.env
```

Isi dasar:

```dotenv
HOST=127.0.0.1
PORT=3140
APP_ORIGIN=https://YOUR_DOMAIN
RH_RPC_URL=
DATA_DIR=data
```

Ganti `YOUR_DOMAIN` dengan domain sebenarnya, tanpa path. `RH_RPC_URL` boleh kosong untuk public RPC. Untuk pembacaan lebih stabil, isi dedicated HTTP RPC Robinhood Chain **mainnet chain ID 4663**. Jangan isi RPC Ethereum mainnet atau testnet. Jangan memasukkan private key/seed phrase. InferHub API key tidak diperlukan.

Set `APP_ORIGIN` setelah domain diarahkan atau sebelum pengujian melalui domain. Setelah mengubah `.env`:

```bash
pm2 restart folvant --update-env
curl -fsS http://127.0.0.1:3140/api/health
```

Default `DATA_DIR=data` membuat database ikut backup aplikasi. Jika memilih lokasi eksternal, direktori itu tetap berada di luar pergantian aplikasi tetapi perlu backup tersendiri.

## 5. PM2 otomatis setelah reboot

```bash
pm2 startup
```

Jalankan **command yang benar-benar dicetak PM2** untuk user dan path Node yang sedang digunakan. Kemudian:

```bash
pm2 save
```

## 6. DNS domain di penyedia domain

Di panel DNS domain (Spaces/penyedia yang digunakan), buat record berikut dengan nilai nyata:

| Jenis | Nama | Nilai |
|---|---|---|
| A | `@` atau nama subdomain | IPv4 publik VPS |
| CNAME | `www` bila digunakan | Domain utama |

Hapus/perbaiki record A/AAAA yang menunjuk server lain. Jangan menambahkan AAAA jika IPv6 VPS belum berfungsi. Jika hanya memakai subdomain, cukup arahkan A subdomain itu. Tunggu propagasi dan periksa:

```bash
getent ahostsv4 YOUR_DOMAIN
```

Hasil harus mengarah ke IP VPS. Buka TCP 80 dan 443 pada firewall/security group penyedia VPS. Jika UFW aktif, izinkan SSH terlebih dahulu:

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw status
```

Tidak perlu membuka port 3140 ke publik; Nginx meneruskan permintaan ke loopback.

## 7. Nginx

```bash
sudo cp /project/folvant/folvant-mvp/deploy/nginx.conf /etc/nginx/sites-available/folvant
sudo nano /etc/nginx/sites-available/folvant
```

Ganti `YOUR_DOMAIN` pada `server_name` dengan domain sebenarnya. Jika memakai `www`, tulis keduanya: `server_name example.com www.example.com;`. Port upstream tetap `3140` sesuai `.env`.

```bash
sudo ln -sfn /etc/nginx/sites-available/folvant /etc/nginx/sites-enabled/folvant
sudo nginx -t
sudo systemctl reload nginx
curl -I http://YOUR_DOMAIN
```

Status lokal 200 belum membuktikan akses publik berhasil. Uji domain dari browser/HP di jaringan lain juga.

## 8. HTTPS

Setelah DNS benar dan HTTP dari luar sudah dapat diakses:

```bash
sudo certbot --nginx -d YOUR_DOMAIN
sudo certbot renew --dry-run
curl -fsS https://YOUR_DOMAIN/api/health
```

Tambahkan `-d www.example.com` hanya jika DNS `www` memang sudah diarahkan. Ikuti pilihan redirect HTTP ke HTTPS. Tidak ada sertifikat yang diminta atau domain yang dipasang oleh proses build ini.

## 9. Pemeriksaan aplikasi lewat domain

Buka `https://YOUR_DOMAIN`, lalu periksa Discover, Basket Radar, pencarian, watchlist, Create a Basket, Review Transaction dan My Portfolio. Bobot NVDA/AMD/AVGO default builder adalah 40/35/25. Isi lain mengikuti data source yang benar-benar tersedia.

Gunakan browser dengan MetaMask/Rabby atau wallet EIP-1193 untuk menghubungkan wallet. Review hanya membaca rencana; transaksi nyata memerlukan koneksi chain 4663, harga fresh, ETH untuk gas, token yang sesuai, quote valid dan konfirmasi wallet. Pembuatan vault membayar gas tetapi tidak otomatis membeli aset atau mencetak share. Beli/mint dan redeem/jual adalah tindakan terpisah yang direview di wallet.

Jika OpenOcean menolak atau tidak menyediakan rute, pesan kesalahan akan ditampilkan; tidak ada transaksi palsu atau fallback dana diam-diam. Periksa Data & Network dan diagnostics. Portofolio tanpa wallet menampilkan nilai kosong, bukan saldo contoh.

## 10. Update rilis berikutnya

Updater awal tetap dipakai. Upload ZIP baru ke root proyek. Nama ZIP bebas, gunakan path lengkap dan nama file sebenarnya:

```bash
bash /project/folvant/update-folvant.sh /project/folvant/FOLVANT-v1.0.0-VPS.zip
```

Contoh di atas memakai rilis yang disertakan. Ganti argumen menjadi path ZIP rilis baru saat tersedia. Jangan membuat nama versi yang belum diterima. Untuk memeriksa arsip tanpa mengubah aplikasi:

```bash
bash /project/folvant/update-folvant.sh --check /project/folvant/FOLVANT-v1.0.0-VPS.zip
```

Updater memakai lock agar update tidak bersamaan, memeriksa Node 24 dan kepemilikan proses PM2, membangun sebelum menghentikan aplikasi, menyimpan folder lama di `/project/folvant/backups/`, mempertahankan `.env`, `data/`, `uploads/`, `.local/`, memulai versi baru, lalu memeriksa health. Bila versi baru gagal start/health, versi sebelumnya dipulihkan otomatis dan diperiksa lagi. Backup menyimpan konfigurasi dan data sehingga akses direktori harus dibatasi. Gangguan singkat terjadi saat pergantian proses.

Rilis dengan migrasi destruktif atau kebutuhan database baru wajib disertai petunjuk kompatibilitas tersendiri. Versi 1.0.0 memakai migrasi SQLite aditif yang sudah ada; tidak mereset database.

## 11. Log dan troubleshooting

```bash
pm2 status folvant
pm2 logs folvant --lines 100
curl -fsS http://127.0.0.1:3140/api/health
sudo nginx -t
sudo systemctl status nginx --no-pager
sudo journalctl -u nginx -n 50 --no-pager
```

- Lokal sehat tetapi domain timeout: periksa DNS, firewall VPS/provider, port 80/443 dan akses IP publik.
- 502 dari Nginx: periksa PM2, port `.env`, upstream Nginx dan log server.
- Cross-origin error setelah pemasangan domain: `APP_ORIGIN` harus sama persis dengan domain yang dibuka. Restart PM2 sesudah mengubahnya.
- Sumber harga/RPC unavailable: periksa network keluar VPS, rate limit provider dan chain dedicated RPC. Harga yang hilang tidak diganti angka contoh.
- Wallet tidak ditemukan: buka domain HTTPS di browser yang memang memiliki ekstensi wallet.
- Health sukses tidak menjamin quote, trade atau settlement berhasil. Uji alur dana dengan wallet sendiri setelah situs berfungsi.

PM2 asli belum dapat diverifikasi di lingkungan build karena pembatasan IPC. Logika updater diuji dengan pengelola proses pengganti yang menyalakan server Node sungguhan. Periksa `pm2 status folvant`, health, dan startup setelah pemasangan di VPS.

## 12. Pemulihan manual jika diperlukan

Updater akan mencetak lokasi backup aktual. Ganti `BACKUP_ACTUAL` berikut dengan nama folder backup yang benar dari output updater/`ls /project/folvant/backups`. Jalankan dengan user PM2 yang sama:

```bash
pm2 stop folvant
mv /project/folvant/folvant-mvp /project/folvant/folvant-failed-manual
cp -a /project/folvant/backups/BACKUP_ACTUAL /project/folvant/folvant-mvp
pm2 startOrReload /project/folvant/folvant-mvp/ecosystem.config.cjs --only folvant --update-env
curl -fsS http://127.0.0.1:3140/api/health
pm2 save
```

Pilih nama folder `folvant-failed-manual` lain jika sudah ada. Backup mencakup snapshot data sebelum update; pemulihan snapshot dapat mengembalikan data server ke waktu backup. Jangan hapus backup sebelum hasil rilis baru cocok. Data browser/localStorage bukan database server dan harus dipertahankan pada origin serta perangkat yang sama.
