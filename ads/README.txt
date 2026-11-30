Folder ini digunakan untuk menyimpan gambar banner iklan/sponsor KulikMath.

Cara pakai:
1. Taruh file gambar di folder ini (misalnya: banner-top.png, banner-mid.png, banner-bottom.png).
   Ukuran yang disarankan:
   - Desktop: 728 x 90 px (atau rasio ~8:1, lebar maksimal 850 px)
   - Mobile (opsional): 320 x 100 px atau 320 x 50 px
2. Buka file ../scr/script.js dan cari bagian KONFIGURASI_IKLAN di paling atas.
3. Isi properti `gambar` (contoh: "ads/banner-top.png") dan `tautan` (contoh: "https://contoh.com").
4. Untuk menyembunyikan placeholder yang belum ada gambarnya, ubah `tampilkanPlaceholder: false`.
5. Untuk mematikan satu slot tertentu, ubah `aktif: false` pada slot tersebut.
