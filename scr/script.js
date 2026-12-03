/* ==========================================================================
   0. KONFIGURASI BANNER IKLAN / SPONSOR (EDIT DI SINI)
   - Taruh gambar banner di folder "ads/" (misal: "ads/banner-top.png").
   - Selama "gambar" masih kosong (""), tampil placeholder jika tampilkanPlaceholder: true.
   - Otomatis disembunyikan saat halaman dicetak / simpan PDF (@media print).
   ========================================================================== */
const KONFIGURASI_IKLAN = {
    aktif: true,
    tampilkanPlaceholder: true,
    slot: {
        // Halaman awal (index.html)
        indexTop: {
            aktif: true,
            label: "Iklan / Sponsor",
            gambar: "ads/pasang.jpg",        // contoh: "ads/index-top.png"
            gambarMobile: "",  // opsional: "ads/index-top-mobile.png"
            tautan: "https://wa.me/6288808900022?text=Halo%20,saya mau pasang di web KulikMath",       // contoh: "https://..."
            alt: "Banner Iklan Atas",
            ukuran: "728 × 90"
        },
        indexMid: {
            aktif: true,
            label: "Iklan / Sponsor",
            gambar: "",
            gambarMobile: "",
            tautan: "#",
            alt: "Banner Iklan Tengah",
            ukuran: "728 × 90"
        },
        indexBottom: {
            aktif: true,
            label: "Iklan / Sponsor",
            gambar: "",
            gambarMobile: "",
            tautan: "#",
            alt: "Banner Iklan Bawah",
            ukuran: "728 × 90"
        },
        // Halaman soal, arsip soal, materi, & artikel
        pageTop: {
            aktif: true,
            label: "Iklan / Sponsor",
            gambar: "",
            gambarMobile: "",
            tautan: "#",
            alt: "Banner Halaman Atas",
            ukuran: "728 × 90"
        },
        pageMid: {
            aktif: true,
            label: "Iklan / Sponsor",
            gambar: "",
            gambarMobile: "",
            tautan: "#",
            alt: "Banner Halaman Tengah",
            ukuran: "728 × 90"
        },
        pageBottom: {
            aktif: true,
            label: "Iklan / Sponsor",
            gambar: "",
            gambarMobile: "",
            tautan: "#",
            alt: "Banner Halaman Bawah",
            ukuran: "728 × 90"
        }
    }
};

/* ==========================================================================
   1. DATA DAFTAR TOPIK (UNTUK HALAMAN UTAMA INDEX.HTML)
   Tambahkan topik baru Anda di dalam array ini sesuai bidangnya.
   ========================================================================== */
const DAFTAR_TOPIK = [
    {
        bidang: "Aljabar & Aritmetika",
        topik: [
            { judul: "AM GM HM QM", folder: "AM_GM_HM_QM" },
            { judul: "Aljabar", folder: "Aljabar" },
            { judul: "Aritmetika Sosial", folder: "Aritmetika_Sosial" },
            { judul: "Barisan dan Deret", folder: "Barisan_dan_Deret" },
            { judul: "Barisan dan Deret Aritmetika", folder: "Barisan_dan_Deret_Aritmetika" },
            { judul: "Barisan dan Deret Geometri", folder: "Barisan_dan_Deret_Geometri" },
            { judul: "Bunga Tunggal", folder: "Bunga_Tunggal" },
            { judul: "Bunga Majemuk", folder: "Bunga_Majemuk" },
            { judul: "Deret Geometri Tak Hingga", folder: "Deret_Geometri_Tak_Hingga" },
            { judul: "Deret Teleskopik", folder: "Deret_Teleskopik" },
            { judul: "Bentuk Akar", folder: "Bentuk_Akar" },
            { judul: "Pangkat (Eksponen)", folder: "Pangkat_(Eksponen)" },
            { judul: "Logaritma", folder: "Logaritma" },
            { judul: "Nilai Mutlak", folder: "Nilai_Mutlak" },
            { judul: "Perbandingan", folder: "Perbandingan" },
            { judul: "Perbandingan Berbalik Nilai", folder: "Perbandingan_Berbalik_Nilai" },
            { judul: "Skala & Perbandingan Geometri", folder: "Skala" },
            { judul: "Induksi Matematika", folder: "Induksi_Matematika" },
            { judul: "Persamaan Aljabar", folder: "Persamaan_Aljabar" },
            { judul: "Persamaan Bentuk Akar", folder: "Persamaan_Bentuk_Akar" },
            { judul: "Persamaan Eksponen", folder: "Persamaan_Eksponen" },
            { judul: "Persamaan Kuadrat", folder: "Persamaan_Kuadrat" },
            { judul: "Persamaan Logaritma", folder: "Persamaan_Logaritma" },
            { judul: "Persamaan Nilai Mutlak", folder: "Persamaan_Nilai_Mutlak" },
            { judul: "Pertidaksamaan Bentuk Aljabar", folder: "Pertidaksamaan_Bentuk_Aljabar" },
            { judul: "Pertidaksamaan Linear Dua Variabel", folder: "Pertidaksamaan_Linear_Dua_Variabel" },
            { judul: "Pertidaksamaan Logaritma", folder: "Pertidaksamaan_Logaritma" },
            { judul: "Sistem Persamaan Aljabar", folder: "Sistem_Persamaan_Aljabar" },
            { judul: "Sistem Persamaan Linear Dua Variabel (SPLDV)", folder: "Sistem_Persamaan_Linear_Dua_Variabel" },
            { judul: "Sistem Persamaan Linear Tiga Variabel (SPLTV)", folder: "Sistem_Persamaan_Linear_Tiga_Variabel" },
            { judul: "Sistem Persamaan Linear-Kuadrat (SPLK)", folder: "Sistem_Persamaan_Linear-Kuadrat" },
            { judul: "Sistem Pertidaksamaan Linear Dua Variabel (SPtLDV)", folder: "Sistem_Pertidaksamaan_Linear_Dua_Variabel" },
            { judul: "Polinomial (Suku Banyak)", folder: "Polinom_(Suku_Banyak)" },
            { judul: "Program Linear", folder: "Program_Linier_(Program_Linear)" },
            { judul: "Maksimum dan Minimum", folder: "Maksimum_dan_Minimum" },
            { judul: "Cauchy Schwarz", folder: "Cauchy_Schwarz" },
            { judul: "Floor Function", folder: "Floor_Function" },
        ]
    },
    {
        bidang: "Teori & Sistem Bilangan",
        topik: [
            { judul: "Basis Bilangan", folder: "Basis_Bilangan" },
            { judul: "Bilangan Asli", folder: "Bilangan_Asli" },
            { judul: "Bilangan Bulat", folder: "Bilangan_Bulat" },
            { judul: "Bilangan Kompleks", folder: "Bilangan_Kompleks" },
            { judul: "Bilangan Pecahan", folder: "Bilangan_Pecahan" },
            { judul: "Bilangan Prima", folder: "Bilangan_Prima" },
            { judul: "Bilangan Real", folder: "Bilangan_Real" },
            { judul: "Faktor Positif", folder: "Faktor_Positif" },
            { judul: "Faktorial", folder: "Faktorial" },
            { judul: "KPK (Kelipatan Persekutuan Terkecil)", folder: "KPK" },
            { judul: "Modulo", folder: "Modulo" },
        ]
    },
    {
        bidang: "Geometri",
        topik: [
            { judul: "Geometri (Bidang Datar)", folder: "Geometri_(Bidang_Datar)" },
            { judul: "Segitiga", folder: "Segitiga" },
            { judul: "Kesebangunan", folder: "Kesebangunan" },
            { judul: "Kesebangunan pada Segitiga", folder: "Kesebangunan_pada_Segitiga" },
            { judul: "Teorema Menelaus", folder: "Teorema_Menelaus" },
            { judul: "Persegi", folder: "Persegi" },
            { judul: "Persegi Panjang", folder: "Persegi_Panjang" },
            { judul: "Jajar Genjang", folder: "Jajar_Genjang" },
            { judul: "Trapesium", folder: "Trapesium" },
            { judul: "Poligon (Segi Banyak)", folder: "Poligon_(Segi_Banyak)" },
            { judul: "Lingkaran", folder: "Lingkaran" },
            { judul: "Segiempat Siklik (Segiempat Tali Busur)", folder: "Segiempat_Siklik" },
            { judul: "Sudut Pusat dan Sudut Keliling Lingkaran", folder: "Sudut_Pusat_dan_Sudut_Keliling" },
            { judul: "Persamaan Garis Lurus", folder: "Persamaan_Garis_Lurus" },
            { judul: "Persamaan Lingkaran", folder: "Persamaan_Lingkaran" },
            { judul: "Hubungan Garis dan Lingkaran", folder: "Hubungan_Garis_dan_Lingkaran" },
            { judul: "Garis Singgung Lingkaran", folder: "Garis_Singgung_Lingkaran" },
            { judul: "Koordinat Kutub", folder: "Koordinat_Kutub" },
            { judul: "Refleksi (Pencerminan)", folder: "Refleksi_(Pencerminan)" },
            { judul: "Rotasi (Perputaran)", folder: "Rotasi" },
            { judul: "Translasi (Pergeseran Geometri)", folder: "Translasi" },
            { judul: "Vektor (Aljabar & Geometri)", folder: "Vektor" },
            { judul: "Panjang Vektor", folder: "Panjang_Vektor" },
            { judul: "Kubus", folder: "Kubus" },
            { judul: "Balok", folder: "Balok" },
            { judul: "Limas", folder: "Limas" },
            { judul: "Kerucut", folder: "Kerucut" },
            { judul: "Bangun Ruang Sisi Lengkung", folder: "Bangun_Ruang_Sisi_Lengkung" },
        ]
    },
    {
        bidang: "Trigonometri",
        topik: [
            { judul: "Trigonometri", folder: "Trigonometri" },
            { judul: "Trigonometri Pada Segitiga", folder: "Trigonometri_Pada_Segitiga" },
            { judul: "Aturan Cosinus", folder: "Aturan_Cosinus" },
            { judul: "Aturan Sinus", folder: "Aturan_Sinus" },
            { judul: "Fungsi Trigonometri", folder: "Fungsi_Trigonometri" },
            { judul: "Grafik Fungsi Trigonometri", folder: "Grafik_Fungsi_Trigonometri" },
            { judul: "Persamaan Trigonometri", folder: "Persamaan_Trigonometri" },
            { judul: "Sistem Persamaan Trigonometri", folder: "Sistem_Persamaan_Trigonometri" },
        ]
    },
    {
        bidang: "Kalkulus",
        topik: [
            { judul: "Asimtot Kurva", folder: "Asimtot_Kurva" },
            { judul: "Matriks", folder: "Matriks" },
            { judul: "Determinan Matriks", folder: "Determinan_Matriks" },
            { judul: "Invers Matriks", folder: "Invers_Matriks" },
            { judul: "Dilatasi", folder: "Dilatasi" },
            { judul: "Fungsi", folder: "Fungsi" },
            { judul: "Fungsi Komposisi", folder: "Fungsi_Komposisi" },
            { judul: "Invers Fungsi", folder: "Invers_Fungsi" },
            { judul: "Fungsi Kuadrat", folder: "Fungsi_Kuadrat" },
            { judul: "Fungsi Naik dan Turun", folder: "Fungsi_Naik_dan_Turun" },
            { judul: "Limit", folder: "Limit" },
            { judul: "Limit Tak Hingga", folder: "Limit_Tak_Hingga" },
            { judul: "Limit Trigonometri", folder: "Limit_Trigonometri" },
            { judul: "Laju Perubahan", folder: "Laju_Perubahan" },
            { judul: "Turunan (Kalkulus Diferensial)", folder: "Turunan" },
            { judul: "Turunan Fungsi Trigonometri", folder: "Turunan_Fungsi_Trigonometri" },
            { judul: "Integral Tak Tentu", folder: "Integral_Tak_Tentu" },
            { judul: "Integral Trigonometri Tak Tentu", folder: "Integral_Trigonometri_Tak_Tentu" },
            { judul: "Integral Tentu", folder: "Integral_Tentu" },
            { judul: "Integral Lipat", folder: "Integral_Lipat" },
            { judul: "Luas Daerah di Bawah Kurva", folder: "Luas_Daerah_Di_Bawah_Kurva" },
            { judul: "Persamaan Diferensial", folder: "Persamaan_Diferensial" },
        ]
    },
    {
        bidang: "Statistika",
        topik: [
            { judul: "Statistika", folder: "Statistika" },
            { judul: "Rata-Rata", folder: "Rata-Rata" },
            { judul: "Kuartil", folder: "Kuartil" },
            { judul: "Desil", folder: "Desil" },
            { judul: "Diagram Lingkaran", folder: "Diagram_Lingkaran" },
        ]
    },
    {
        bidang: "Kombinatorika",
        topik: [
            { judul: "Peluang", folder: "Peluang" },
            { judul: "Frekuensi Harapan", folder: "Frekuensi_Harapan" },
            { judul: "Aturan Pencacahan", folder: "Aturan_Pencacahan" },
            { judul: "Permutasi dan Kombinasi", folder: "Permutasi_dan_Kombinasi" },
            { judul: "Kombinasi dengan Pengulangan", folder: "Kombinasi_dengan_Pengulangan" },
            { judul: "Permutasi Siklik", folder: "Permutasi_Siklik_(Siklis)" },
            { judul: "Koefisien Binomial", folder: "Koefisien_Binomial" },
            { judul: "Prinsip Sarang Burung Merpati", folder: "Prinsip_Sarang_Merpati" },
            { judul: "Distribusi Binomial", folder: "Distribusi_Binomial" },
        ]
    },
    {
        bidang: "Lainnya",
        topik: [
            { judul: "Himpunan", folder: "Himpunan" },
            { judul: "Induksi Matematika", folder: "Induksi_Matematika" },
            { judul: "Logika Matematika", folder: "Logika_Matematika" },
            { judul: "Satuan Waktu", folder: "Satuan_Waktu" },
            { judul: "Matematika Terapan", folder: "Matematika_Terapan" },
        ]
    }
];

/* ==========================================================================
   1B. DATA ARSIP SOAL KOMPETISI & UJIAN
   - kategori : nama yang tampil di kartu & label navigasi paket (harus unik)
   - rumpun   : judul kelompok di halaman utama (kartu dengan rumpun sama dikelompokkan)
   - jenjang  : "SMA" | "SMP" | "Umum" (dipakai untuk filter jenjang)
   - folder   : lokasi file; beberapa kategori boleh berbagi folder (mis. OSK SMA & OSK SMP)
   - paket    : urutan bebas; halaman utama otomatis menampilkan yang terbaru lebih dulu
   ========================================================================== */
const DAFTAR_ARSIP = [
    {
        kategori: "OSK SMA",
        rumpun: "Olimpiade Sains Nasional (OSN)",
        jenjang: "SMA",
        folder: "Arsip_Soal/OSK",
        paket: [
            { judul: "OSK SMA 2002", file: "OSK SMA 2002.html" },
            { judul: "OSK SMA 2003", file: "OSK SMA 2003.html" },
            { judul: "OSK SMA 2004", file: "OSK SMA 2004.html" },
            { judul: "OSK SMA 2005", file: "OSK SMA 2005.html" },
            { judul: "OSK SMA 2006", file: "OSK SMA 2006.html" },
            { judul: "OSK SMA 2007", file: "OSK SMA 2007.html" },
            { judul: "OSK SMA 2008", file: "OSK SMA 2008.html" },
            { judul: "OSK SMA 2009", file: "OSK SMA 2009.html" },
            { judul: "OSK SMA 2010", file: "OSK SMA 2010.html" },
            { judul: "OSK SMA 2011", file: "OSK SMA 2011.html" },
            { judul: "OSK SMA 2012", file: "OSK SMA 2012.html" },
            { judul: "OSK SMA 2013", file: "OSK SMA 2013.html" },
            { judul: "OSK SMA 2014", file: "OSK SMA 2014.html" },
            { judul: "OSK SMA 2015", file: "OSK SMA 2015.html" },
            { judul: "OSK SMA 2016", file: "OSK SMA 2016.html" },
            { judul: "OSK SMA 2017", file: "OSK SMA 2017.html" },
            { judul: "OSK SMA 2018", file: "OSK SMA 2018.html" },
            { judul: "OSK SMA 2019", file: "OSK SMA 2019.html" },
            { judul: "OSK SMA 2020", file: "OSK SMA 2020.html" },
            { judul: "OSK SMA 2021", file: "OSK SMA 2021.html" },
            { judul: "OSK SMA 2022", file: "OSK SMA 2022.html" },
            { judul: "OSK SMA 2023", file: "OSK SMA 2023.html" },
            { judul: "OSK SMA 2024", file: "OSK SMA 2024.html" },
            { judul: "OSK SMA 2025", file: "OSK SMA 2025.html" },
            { judul: "OSK SMA 2026", file: "OSK SMA 2026.html" }
        ]
    },
    {
        kategori: "OSP SMA",
        rumpun: "Olimpiade Sains Nasional (OSN)",
        jenjang: "SMA",
        folder: "Arsip_Soal/OSP",
        paket: [
            { judul: "OSP SMA 2002", file: "OSP SMA 2002.html" },
            { judul: "OSP SMA 2003", file: "OSP SMA 2003.html" },
            { judul: "OSP SMA 2004", file: "OSP SMA 2004.html" },
            { judul: "OSP SMA 2005", file: "OSP SMA 2005.html" },
            { judul: "OSP SMA 2006", file: "OSP SMA 2006.html" },
            { judul: "OSP SMA 2007", file: "OSP SMA 2007.html" },
            { judul: "OSP SMA 2008", file: "OSP SMA 2008.html" },
            { judul: "OSP SMA 2009", file: "OSP SMA 2009.html" },
            { judul: "OSP SMA 2010", file: "OSP SMA 2010.html" },
            { judul: "OSP SMA 2011", file: "OSP SMA 2011.html" },
            { judul: "OSP SMA 2012", file: "OSP SMA 2012.html" },
            { judul: "OSP SMA 2013", file: "OSP SMA 2013.html" },
            { judul: "OSP SMA 2014", file: "OSP SMA 2014.html" },
            { judul: "OSP SMA 2015", file: "OSP SMA 2015.html" },
            { judul: "OSP SMA 2016", file: "OSP SMA 2016.html" },
            { judul: "OSP SMA 2017", file: "OSP SMA 2017.html" },
            { judul: "OSP SMA 2018", file: "OSP SMA 2018.html" },
            { judul: "OSP SMA 2019", file: "OSP SMA 2019.html" },
            { judul: "OSP SMA 2020", file: "OSP SMA 2020.html" },
            { judul: "OSP SMA 2021", file: "OSP SMA 2021.html" },
            { judul: "OSP SMA 2022", file: "OSP SMA 2022.html" },
            { judul: "OSP SMA 2023", file: "OSP SMA 2023.html" },
            { judul: "OSP SMA 2024", file: "OSP SMA 2024.html" },
            { judul: "OSP SMA 2025", file: "OSP SMA 2025.html" },
            { judul: "OSP SMA 2026", file: "OSP SMA 2026.html" }
        ]
    },
    {
        kategori: "OSN SMA",
        rumpun: "Olimpiade Sains Nasional (OSN)",
        jenjang: "SMA",
        folder: "Arsip_Soal/OSN",
        paket: [
            { judul: "OSN SMA 2002", file: "OSN SMA 2002.html" },
            { judul: "OSN SMA 2003", file: "OSN SMA 2003.html" },
            { judul: "OSN SMA 2004", file: "OSN SMA 2004.html" },
            { judul: "OSN SMA 2005", file: "OSN SMA 2005.html" },
            { judul: "OSN SMA 2006", file: "OSN SMA 2006.html" },
            { judul: "OSN SMA 2007", file: "OSN SMA 2007.html" },
            { judul: "OSN SMA 2008", file: "OSN SMA 2008.html" },
            { judul: "OSN SMA 2009", file: "OSN SMA 2009.html" },
            { judul: "OSN SMA 2010", file: "OSN SMA 2010.html" },
            { judul: "OSN SMA 2011", file: "OSN SMA 2011.html" },
            { judul: "OSN SMA 2012", file: "OSN SMA 2012.html" },
            { judul: "OSN SMA 2013", file: "OSN SMA 2013.html" },
            { judul: "OSN SMA 2014", file: "OSN SMA 2014.html" },
            { judul: "OSN SMA 2015", file: "OSN SMA 2015.html" },
            { judul: "OSN SMA 2016", file: "OSN SMA 2016.html" },
            { judul: "OSN SMA 2017", file: "OSN SMA 2017.html" },
            { judul: "OSN SMA 2018", file: "OSN SMA 2018.html" },
            { judul: "OSN SMA 2019", file: "OSN SMA 2019.html" },
            { judul: "OSN SMA 2020", file: "OSN SMA 2020.html" },
            { judul: "OSN SMA 2021", file: "OSN SMA 2021.html" },
            { judul: "OSN SMA 2022", file: "OSN SMA 2022.html" },
            { judul: "OSN SMA 2023", file: "OSN SMA 2023.html" },
            { judul: "OSN SMA 2024", file: "OSN SMA 2024.html" },
            { judul: "OSN SMA 2025", file: "OSN SMA 2025.html" },
            { judul: "OSN SMA 2026", file: "OSN SMA 2026.html" }
        ]
    },
    {
        kategori: "OSK SMP",
        rumpun: "Olimpiade Sains Nasional (OSN)",
        jenjang: "SMP",
        folder: "Arsip_Soal/OSK",
        paket: []
    },
    {
        kategori: "OSP SMP",
        rumpun: "Olimpiade Sains Nasional (OSN)",
        jenjang: "SMP",
        folder: "Arsip_Soal/OSP",
        paket: []
    },
    {
        kategori: "OSN SMP",
        rumpun: "Olimpiade Sains Nasional (OSN)",
        jenjang: "SMP",
        folder: "Arsip_Soal/OSN",
        paket: []
    },
    {
        kategori: "KTOM",
        rumpun: "Kontes & Kompetisi",
        jenjang: "Umum",
        folder: "Arsip_Soal/KTOM",
        paket: [
            { judul: "KTOM Juni 2015", file: "KTOM Juni 2015.html" },
            { judul: "KTOM Juli 2015", file: "KTOM Juli 2015.html" },
            { judul: "KTOM Agustus 2015", file: "KTOM Agustus 2015.html" },
            { judul: "KTOM September 2015", file: "KTOM September 2015.html" },
            { judul: "KTOM Oktober 2015", file: "KTOM Oktober 2015.html" },
            { judul: "KTOM November 2015", file: "KTOM November 2015.html" },
            { judul: "KTOM Desember 2015", file: "KTOM Desember 2015.html" },
            { judul: "KTOM Januari 2016", file: "KTOM Januari 2016.html" },
            { judul: "KTOM Februari 2016", file: "KTOM Februari 2016.html" },
            { judul: "KTOM Maret 2016", file: "KTOM Maret 2016.html" },
            { judul: "KTOM September 2026", file: "KTOM September 2026.html" },
            { judul: "KTOM Oktober 2026", file: "KTOM Oktober 2026.html" },
            { judul: "KTOM November 2026", file: "KTOM November 2026 - Kontes Akhir Tahun 2026 Babak 1.html" }
        ]
    },
    {
        kategori: "Kompetisi Lain",
        rumpun: "Kontes & Kompetisi",
        jenjang: "Umum",
        folder: "Arsip_Soal/Kompetisi_Lain",
        paket: []
    },
    {
        kategori: "TKA SMA",
        rumpun: "Ujian & Seleksi",
        jenjang: "SMA",
        folder: "Arsip_Soal/TKA",
        paket: []
    },
    {
        kategori: "TKA SMP",
        rumpun: "Ujian & Seleksi",
        jenjang: "SMP",
        folder: "Arsip_Soal/TKA",
        paket: [
            { judul: "TKA Matematika SMP 2025", file: "TKA Matematika SMP 2025.html" }
        ]
    },
    {
        kategori: "SNBT",
        rumpun: "Ujian & Seleksi",
        jenjang: "SMA",
        folder: "Arsip_Soal/SNBT",
        paket: []
    },
    {
        kategori: "UAS",
        rumpun: "Ujian & Seleksi",
        jenjang: "Umum",
        folder: "Arsip_Soal/UAS",
        paket: []
    }
];

/* ==========================================================================
   1C. DATA ARTIKEL KHUSUS (RUBRIK ARTIKEL LINTAS TOPIK)
   ========================================================================== */
const DAFTAR_ARTIKEL = [
    {
        kategori: "Teori Bilangan",
        folder: "Artikel/Teori_Bilangan",
        artikel: [
            { judul: "Ciri Bilangan Habis Dibagi 2 Sampai 11", file: "Ciri Bilangan Habis Dibagi 2 Sampai 11.html" },
            { judul: "Aksioma Peano", file: "Aksioma Peano.html" }
        ]
    },
    {
        kategori: "Aljabar",
        folder: "Artikel/Aljabar",
        artikel: []
    },
    {
        kategori: "Geometri",
        folder: "Artikel/Geometri",
        artikel: [
            { judul: "Golden Ratio (Rasio Emas)", file: "Golden Ratio (Rasio Emas).html" },
            { judul: "Cara Al-Biruni Menghitung Jari-Jari Bumi", file: "Cara Al-Biruni Menghitung Jari-Jari Bumi.html" },
            { judul: "Perhitungan Kurvatur Bumi (Earth Curvature)", file: "Perhitungan Kurvatur Bumi.html" }
        ]
    },
    {
        kategori: "Kalkulus",
        folder: "Artikel/Kalkulus",
        artikel: []
    },
    {
        kategori: "Kombinatorika",
        folder: "Artikel/Kombinatorika",
        artikel: []
    },
    {
        kategori: "Umum",
        folder: "Artikel/Umum",
        artikel: []
    }
];

/* ==========================================================================
   2. FITUR DARK MODE
   ========================================================================== */
function initTheme() {
    const savedTheme = localStorage.getItem("math_blog_theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    updateThemeButton(savedTheme);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("math_blog_theme", next);
    updateThemeButton(next);
}

function updateThemeButton(theme) {
    const btn = document.getElementById("theme-toggle");
    if (btn) {
        btn.textContent = theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
    }
}

/* ==========================================================================
   3. OTOMATISASI HALAMAN SOAL & MATERI
   ========================================================================== */
function initSoalAndMateriPage() {
    const pathParts = window.location.pathname.split("/").filter(Boolean);
    const rawFileName = decodeURIComponent(pathParts[pathParts.length - 1] || "1.html");
    const fileName = rawFileName;
    const folderType = decodeURIComponent(pathParts[pathParts.length - 2] || "Exercise");
    const isNumericPage = /^\d+\.html$/i.test(fileName);
    const isArsipPage = pathParts.some(p => decodeURIComponent(p).toLowerCase() === "arsip_soal") || fileName.toLowerCase() === "templatearsipsoal.html";
    const isArtikelPage = pathParts.some(p => decodeURIComponent(p).toLowerCase() === "artikel") || fileName.toLowerCase() === "templateartikel.html";
    // Beberapa kategori bisa berbagi folder (mis. OSK SMA & OSK SMP), jadi cocokkan juga nama filenya
    const grupArsip = isArsipPage
        ? (DAFTAR_ARSIP.find(g =>
            (g.folder.split("/").pop() || "").toLowerCase() === folderType.toLowerCase() &&
            g.paket.some(p => p.file.toLowerCase() === fileName.toLowerCase())
        ) || DAFTAR_ARSIP.find(g => g.kategori.toLowerCase() === folderType.toLowerCase()))
        : null;
    const grupArtikel = isArtikelPage
        ? DAFTAR_ARTIKEL.find(g => {
            const folderTail = (g.folder.split("/").pop() || "").toLowerCase();
            return folderTail === folderType.toLowerCase() ||
                g.kategori.toLowerCase() === folderType.replace(/_/g, " ").toLowerCase();
        })
        : null;

    if (isArsipPage) {
        document.body.classList.add("is-arsip-page");

        // Tambahkan pemilih mode cetak & tombol Cetak / PDF di navbar khusus halaman Arsip Soal
        const navBarContainer = document.querySelector(".navbar .nav-container");
        const themeBtn = document.getElementById("theme-toggle");
        const PRINT_MODE_KEY = "kulikmath_arsip_print_mode";
        const savedPrintMode = localStorage.getItem(PRINT_MODE_KEY) || "with-solutions";
        document.body.classList.toggle("print-soal-only", savedPrintMode === "questions-only");

        if (navBarContainer && !document.getElementById("print-arsip-btn")) {
            const modeSelect = document.createElement("select");
            modeSelect.id = "print-mode-select";
            modeSelect.className = "theme-btn print-mode-select";
            modeSelect.setAttribute("aria-label", "Mode cetak arsip soal");
            modeSelect.title = "Pilih isi saat dicetak / PDF";
            modeSelect.innerHTML = `
                <option value="with-solutions">Cetak: Soal + Pembahasan</option>
                <option value="questions-only">Cetak: Hanya Soal</option>
            `;
            modeSelect.value = savedPrintMode === "questions-only" ? "questions-only" : "with-solutions";
            modeSelect.addEventListener("change", () => {
                const mode = modeSelect.value;
                localStorage.setItem(PRINT_MODE_KEY, mode);
                document.body.classList.toggle("print-soal-only", mode === "questions-only");
            });

            const printBtn = document.createElement("button");
            printBtn.id = "print-arsip-btn";
            printBtn.type = "button";
            printBtn.className = "theme-btn btn-print";
            printBtn.textContent = "🖨️ Cetak / PDF";
            printBtn.addEventListener("click", async () => {
                if (typeof preloadKatexFonts === "function") {
                    await Promise.race([
                        preloadKatexFonts(),
                        new Promise(resolve => setTimeout(resolve, 1500))
                    ]);
                }
                prepareArsipDetailsForPrint();
                fitEquationsForPrint();
                window.print();
            });
            if (themeBtn) {
                const actionsWrap = document.createElement("div");
                actionsWrap.className = "nav-actions";
                themeBtn.parentNode.insertBefore(actionsWrap, themeBtn);
                actionsWrap.appendChild(modeSelect);
                actionsWrap.appendChild(printBtn);
                actionsWrap.appendChild(themeBtn);
            } else {
                navBarContainer.appendChild(modeSelect);
                navBarContainer.appendChild(printBtn);
            }
        }

        // Sisipkan kredit & tautan KulikMath khusus untuk tampilan cetak (@media print)
        const printCreditHTML = `<span>by <strong>KulikMath</strong></span><span class="print-arsip-sep" aria-hidden="true">&bull;</span><a href="https://otakbiru.github.io/kulikmath/" target="_blank" rel="noopener noreferrer">otakbiru.github.io/kulikmath/</a>`;
        const pageHeader = document.querySelector(".page-header");
        if (pageHeader && !pageHeader.querySelector(".print-arsip-brand")) {
            const brandEl = document.createElement("div");
            brandEl.className = "print-arsip-brand";
            brandEl.innerHTML = printCreditHTML;
            pageHeader.appendChild(brandEl);
        }
        const mainContainer = document.querySelector("main.container");
        if (mainContainer && !mainContainer.querySelector(".print-arsip-footer")) {
            const footerEl = document.createElement("footer");
            footerEl.className = "print-arsip-footer";
            footerEl.innerHTML = printCreditHTML;
            mainContainer.appendChild(footerEl);
        }
    }

    const pageNumber = isNumericPage ? (parseInt(fileName.replace(".html", ""), 10) || 1) : 1;

    // Pemetaan nama folder ke nama Tingkat
    const levelMap = {
        "Materi": "Materi",
        "Exercise": "Dasar",
        "SNBT": "SNBT",
        "HOTS": "HOTS"
    };
    let namaTingkat = levelMap[folderType] || folderType;
    if (isArsipPage && grupArsip) {
        namaTingkat = grupArsip.kategori;
    }
    if (isArtikelPage) {
        namaTingkat = grupArtikel
            ? grupArtikel.kategori
            : (fileName.toLowerCase() === "templateartikel.html" || folderType.toLowerCase() === "artikel"
                ? "Artikel"
                : folderType.replace(/_/g, " "));
    }

    // Isi otomatis teks tingkat pada kalimat pembuka
    const levelSpan = document.getElementById("auto-level");
    if (levelSpan) {
        levelSpan.textContent = namaTingkat;
    }

    // Helper pembangun pill navigasi untuk Arsip_Soal maupun Artikel
    function buildGroupNavHTML(labelPrefix, items, activeFileName) {
        let html = `<span class="level-label">${labelPrefix}</span>`;
        items.forEach(item => {
            const isActive = item.file.toLowerCase() === activeFileName.toLowerCase() ? "active" : "";
            html += `<a href="./${encodeURIComponent(item.file).replace(/%20/g, " ")}" class="level-pill ${isActive}">${item.judul}</a>`;
        });
        return html;
    }

    // Render tombol navigasi Tingkat (topik) atau daftar item sejenis (Arsip_Soal / Artikel)
    const navContainer = document.getElementById("level-nav");
    if (navContainer) {
        if (isArsipPage) {
            if (grupArsip && grupArsip.paket.length > 0) {
                navContainer.innerHTML = buildGroupNavHTML(`Paket ${grupArsip.kategori}:`, grupArsip.paket, fileName);
            }
        } else if (isArtikelPage) {
            if (grupArtikel && grupArtikel.artikel.length > 0) {
                navContainer.innerHTML = buildGroupNavHTML(`Artikel ${grupArtikel.kategori}:`, grupArtikel.artikel, fileName);
            }
        } else {
            const levels = [
                { label: "📖 Materi", folder: "Materi" },
                { label: "Dasar", folder: "Exercise" },
                { label: "SNBT", folder: "SNBT" },
                { label: "HOTS", folder: "HOTS" }
            ];

            let navHTML = `<span class="level-label">Tingkat:</span>`;
            levels.forEach(lv => {
                const isActive = folderType.toLowerCase() === lv.folder.toLowerCase() ? "active" : "";
                navHTML += `<a href="../${lv.folder}/1.html" class="level-pill ${isActive}">${lv.label}</a>`;
            });
            navContainer.innerHTML = navHTML;
        }
    }

    // Penomoran otomatis soal (1.html -> 1..10, 2.html -> 11..20) & tombol pembahasan
    const soalItems = document.querySelectorAll(".soal-item");
    if (soalItems.length > 0) {
        const startNumber = (pageNumber - 1) * 10 + 1;

        soalItems.forEach((item, idx) => {
            const currentNo = startNumber + idx;

            // Isi nomor soal jika belum memiliki label khusus (seperti "Bagian A - No. 1")
            const noEl = item.querySelector(".soal-no");
            if (noEl && !noEl.textContent.trim()) {
                noEl.textContent = `No. ${currentNo}`;
            }

            // Konversi <details class="pembahasan-box"> menjadi tombol .btn-solusi + <div class="pembahasan-box">
            const detailsSolusi = item.querySelector("details.pembahasan-box");
            if (detailsSolusi && !item.querySelector(".btn-solusi")) {
                const summaryEl = detailsSolusi.querySelector("summary");
                const summaryHTML = summaryEl ? summaryEl.innerHTML.trim() : "Pembahasan:";
                const contentEl = detailsSolusi.querySelector(".pembahasan-isi, .pembahasan-content");
                const bodyHTML = contentEl ? contentEl.innerHTML : detailsSolusi.innerHTML;

                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "btn-solusi";
                btn.textContent = "LIHAT PEMBAHASAN";

                const divBox = document.createElement("div");
                divBox.className = "pembahasan-box";
                if (detailsSolusi.hasAttribute("open")) {
                    divBox.classList.add("show");
                }

                const titleDiv = document.createElement("div");
                titleDiv.className = "pembahasan-title";
                titleDiv.innerHTML = summaryHTML;

                const isiDiv = document.createElement("div");
                isiDiv.className = "pembahasan-isi";
                isiDiv.innerHTML = bodyHTML;

                const closeBtn = document.createElement("button");
                closeBtn.type = "button";
                closeBtn.className = "btn-tutup";
                closeBtn.textContent = "TUTUP";

                divBox.appendChild(titleDiv);
                divBox.appendChild(isiDiv);
                divBox.appendChild(closeBtn);

                detailsSolusi.parentNode.insertBefore(btn, detailsSolusi);
                detailsSolusi.parentNode.replaceChild(divBox, detailsSolusi);
            }

            // Pasang fungsi buka/tutup pembahasan
            const btnBuka = item.querySelector(".btn-solusi");
            const boxSolusi = item.querySelector(".pembahasan-box");
            const btnTutup = item.querySelector(".btn-tutup");

            if (btnBuka && boxSolusi) {
                const openLabel = btnBuka.textContent.trim() || "LIHAT PENYELESAIAN";
                const closeLabel = openLabel.includes("PEMBAHASAN") ? "SEMBUNYIKAN PEMBAHASAN" : "SEMBUNYIKAN PENYELESAIAN";
                const isInitiallyShown = boxSolusi.classList.contains("show");
                btnBuka.setAttribute("aria-expanded", isInitiallyShown ? "true" : "false");

                if (!isInitiallyShown && "onbeforematch" in document.body) {
                    boxSolusi.setAttribute("hidden", "until-found");
                    boxSolusi.addEventListener("beforematch", () => {
                        boxSolusi.removeAttribute("hidden");
                        boxSolusi.classList.add("show");
                        btnBuka.textContent = closeLabel;
                        btnBuka.setAttribute("aria-expanded", "true");
                    });
                }

                btnBuka.addEventListener("click", () => {
                    const willShow = !boxSolusi.classList.contains("show");
                    if (willShow) {
                        boxSolusi.removeAttribute("hidden");
                        boxSolusi.classList.add("show");
                        btnBuka.textContent = closeLabel;
                        btnBuka.setAttribute("aria-expanded", "true");
                    } else {
                        boxSolusi.classList.remove("show");
                        if ("onbeforematch" in document.body) {
                            boxSolusi.setAttribute("hidden", "until-found");
                        }
                        btnBuka.textContent = openLabel;
                        btnBuka.setAttribute("aria-expanded", "false");
                    }
                });
            }

            if (btnTutup && boxSolusi && btnBuka) {
                const openLabel = btnBuka.textContent.trim() || "LIHAT PENYELESAIAN";
                btnTutup.addEventListener("click", () => {
                    boxSolusi.classList.remove("show");
                    if ("onbeforematch" in document.body) {
                        boxSolusi.setAttribute("hidden", "until-found");
                    }
                    btnBuka.textContent = openLabel;
                    btnBuka.setAttribute("aria-expanded", "false");
                });
            }
        });
    }
    if (isNumericPage && !isArsipPage && !isArtikelPage) {
        buildAutoPagination(pageNumber);
    }
}

/* ==========================================================================
   4. AUTO-PAGINATION (DETEKSI OTOMATIS BANYAKNYA FILE 1.html, 2.html, dst.)
   ========================================================================== */
async function buildAutoPagination(currentPage) {
    const paginationContainers = document.querySelectorAll(".pagination-wrapper");
    if (paginationContainers.length === 0) return;

    let totalPages = 1;
    let checkPage = 1;
    const maxLimit = 100;

    while (checkPage <= maxLimit) {
        if (checkPage === currentPage) {
            totalPages = checkPage;
            checkPage++;
            continue;
        }
        try {
            const res = await fetch(`./${checkPage}.html`, { method: "HEAD" });
            if (res.ok) {
                totalPages = checkPage;
                checkPage++;
            } else {
                break;
            }
        } catch (e) {
            break;
        }
    }

    // Render angka 1 | 2 | 3 ...
    let html = "";
    for (let i = 1; i <= totalPages; i++) {
        const activeClass = i === currentPage ? "active" : "";
        html += `<a href="./${i}.html" class="page-btn ${activeClass}">${i}</a>`;
    }

    paginationContainers.forEach(container => {
        container.innerHTML = html;
    });
}

/* ==========================================================================
   5. RENDER HALAMAN UTAMA (INDEX.HTML) + SEARCH BAR (TOPIK & ISI SOAL)
   ========================================================================== */
function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildSearchSnippet(text, query) {
    const maxLen = 240;
    const lowerText = text.toLowerCase();
    const lowerQuery = query.toLowerCase();
    const matchIdx = lowerText.indexOf(lowerQuery);

    let start = 0;
    let end = text.length;

    if (text.length > maxLen) {
        if (matchIdx !== -1) {
            start = Math.max(0, matchIdx - 80);
            end = Math.min(text.length, start + maxLen);
            // Jangan memotong di tengah blok rumus $...$ atau \(...\)
            const beforeSlice = text.slice(0, start);
            const dollarCount = (beforeSlice.match(/\$/g) || []).length;
            if (dollarCount % 2 === 1) {
                const prevDollar = text.lastIndexOf("$", start);
                if (prevDollar !== -1) start = prevDollar;
            }
        } else {
            end = maxLen;
        }
    }

    let snippet = text.slice(start, end).trim();
    if (start > 0) snippet = "..." + snippet;
    if (end < text.length) snippet = snippet + "...";

    // Highlight kata kunci di luar ekspresi LaTeX ($...$ dan \(...\))
    const escapedQ = escapeRegExp(query);
    const re = new RegExp(`(${escapedQ})`, "gi");
    const parts = snippet.split(/(\$\$[\s\S]*?\$\$|\$[^$]*?\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/g);

    return parts.map(part => {
        if (part.startsWith("$") || part.startsWith("\\(") || part.startsWith("\\[")) {
            return part;
        }
        return part.replace(re, `<mark class="search-highlight">$1</mark>`);
    }).join("");
}

function escapeHTML(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

const BULAN_ID = ["januari", "februari", "maret", "april", "mei", "juni", "juli", "agustus", "september", "oktober", "november", "desember"];

function getArsipYear(judul) {
    const m = String(judul).match(/\b(19|20)\d{2}\b/);
    return m ? parseInt(m[0], 10) : 0;
}

function getArsipSortKey(judul) {
    const lower = String(judul).toLowerCase();
    const monthIdx = BULAN_ID.findIndex(b => lower.includes(b));
    return getArsipYear(judul) * 100 + (monthIdx + 1);
}

// Urutkan paket dari yang terbaru (tahun, lalu bulan); urutan asli dipakai sebagai penentu akhir
function sortPaketTerbaru(paket) {
    return paket
        .map((p, i) => ({ p, i }))
        .sort((a, b) => (getArsipSortKey(b.p.judul) - getArsipSortKey(a.p.judul)) || (b.i - a.i))
        .map(x => x.p);
}

function initIndexPage() {
    const listContainer = document.getElementById("topic-list-container");
    const searchInput = document.getElementById("search-input");
    if (!listContainer) return;

    document.body.classList.add("is-index-page");
    let controlsContainer = document.getElementById("index-controls");
    if (!controlsContainer) {
        controlsContainer = document.createElement("div");
        controlsContainer.id = "index-controls";
        controlsContainer.className = "index-controls";
        listContainer.parentNode.insertBefore(controlsContainer, listContainer);
    }

    const totalArsip = DAFTAR_ARSIP.reduce((sum, g) => sum + g.paket.length, 0);
    const totalArtikel = DAFTAR_ARTIKEL.reduce((sum, g) => sum + g.artikel.length, 0);
    const totalTopik = DAFTAR_TOPIK.reduce((sum, g) => sum + g.topik.length, 0);

    const statsContainer = document.getElementById("index-stats");
    if (statsContainer) {
        statsContainer.innerHTML = `
          <div class="stat-item"><strong>${totalArsip}</strong><span>paket soal</span></div>
          <div class="stat-item"><strong>${DAFTAR_ARSIP.filter(g => g.paket.length > 0).length}</strong><span>kategori arsip</span></div>
          <div class="stat-item"><strong>${totalTopik}</strong><span>topik materi</span></div>
          <div class="stat-item"><strong>${totalArtikel}</strong><span>artikel</span></div>
        `;
    }

    const PREVIEW_COUNT = 4;
    const RUMPUN_LIST = [...new Set(DAFTAR_ARSIP.map(g => g.rumpun || "Lainnya"))];
    const JENJANG_LIST = [...new Set(DAFTAR_ARSIP.map(g => g.jenjang).filter(Boolean))];

    let activeTab = "semua";
    let activeBidang = "ALL";
    let activeJenjang = "ALL";
    // Menyimpan <details> yang sedang terbuka agar tidak tertutup saat daftar dirender ulang
    const openDetails = new Set();

    function isSearchingNow() {
        return !!(searchInput && searchInput.value.trim());
    }

    function renderTopicCardHTML(t) {
        return `
          <article class="topic-card">
            <h4 class="topic-name">${t.judul}</h4>
            <div class="topic-links">
              <a href="./${t.folder}/Materi/1.html">Materi</a>
              <a href="./${t.folder}/Exercise/1.html">Dasar</a>
              <a href="./${t.folder}/SNBT/1.html">SNBT</a>
              <a href="./${t.folder}/HOTS/1.html">HOTS</a>
            </div>
          </article>
        `;
    }

    function paketHref(g, item) {
        return encodeURI(`./${g.folder}/${item.file}`);
    }

    function shortPaketLabel(g, item) {
        const year = getArsipYear(item.judul);
        let s = item.judul;
        if (year) s = s.replace(String(year), "");
        s = s.replace(new RegExp(`^\\s*${escapeRegExp(g.kategori)}\\b`, "i"), "");
        s = s.replace(/^[\s\-–,:]+|[\s\-–,:]+$/g, "").replace(/\s{2,}/g, " ");
        return s || (year ? String(year) : item.judul);
    }

    function renderArsipCard(g, items, isSearching) {
        const badge = g.jenjang
            ? `<span class="jenjang-badge jenjang-${g.jenjang.toLowerCase()}">${escapeHTML(g.jenjang)}</span>`
            : "";
        const head = `
          <header class="arsip-card-head">
            <h4 class="topic-name">${escapeHTML(g.kategori)}</h4>
            ${badge}
          </header>`;

        if (items.length === 0) {
            return `
              <article class="arsip-card is-empty">
                ${head}
                <p class="arsip-empty">Belum ada paket — segera ditambahkan.</p>
              </article>`;
        }

        const sorted = sortPaketTerbaru(items);
        const years = sorted.map(p => getArsipYear(p.judul)).filter(Boolean);
        const minY = years.length ? Math.min(...years) : 0;
        const maxY = years.length ? Math.max(...years) : 0;
        const range = years.length ? (minY === maxY ? `${maxY}` : `${minY}–${maxY}`) : "";
        const meta = `
          <p class="arsip-meta">
            <span class="count-pill">${items.length} paket</span>
            ${range ? `<span class="arsip-range">${range}</span>` : ""}
          </p>`;

        const linkHTML = p => `<a href="${paketHref(g, p)}">${escapeHTML(p.judul)}</a>`;

        let body;
        if (isSearching || sorted.length <= PREVIEW_COUNT + 2) {
            body = `<div class="arsip-links">${sorted.map(linkHTML).join("")}</div>`;
        } else {
            const groups = new Map();
            sorted.forEach(p => {
                const y = getArsipYear(p.judul) || "Lainnya";
                if (!groups.has(y)) groups.set(y, []);
                groups.get(y).push(p);
            });
            const oneEach = [...groups.values()].every(ps => ps.length === 1);

            // Satu paket per tahun (OSK/OSP/OSN): tampilkan grid tahun yang ringkas.
            // Banyak paket per tahun (KTOM bulanan): kelompokkan per baris tahun.
            const allList = oneEach
                ? `<div class="arsip-year-chips">
                     ${sorted.map(p => `<a href="${paketHref(g, p)}" aria-label="${escapeHTML(p.judul)}">${getArsipYear(p.judul) || escapeHTML(p.judul)}</a>`).join("")}
                   </div>`
                : `<div class="arsip-year-list">
                     ${[...groups].map(([y, ps]) => `
                       <div class="arsip-year-row">
                         <span class="arsip-year">${y}</span>
                         <div class="arsip-year-links">
                           ${ps.map(p => `<a href="${paketHref(g, p)}" aria-label="${escapeHTML(p.judul)}">${escapeHTML(shortPaketLabel(g, p))}</a>`).join("")}
                         </div>
                       </div>`).join("")}
                   </div>`;

            const key = `arsip:${g.kategori}`;
            body = `
              <div class="arsip-links">${sorted.slice(0, PREVIEW_COUNT).map(linkHTML).join("")}</div>
              <details class="arsip-all" data-details-key="${escapeHTML(key)}" ${openDetails.has(key) ? "open" : ""}>
                <summary>Lihat semua ${sorted.length} paket</summary>
                ${allList}
              </details>`;
        }

        return `<article class="arsip-card">${head}${meta}${body}</article>`;
    }

    function renderArsipBlock(query, showEmpty) {
        const entries = DAFTAR_ARSIP
            .filter(g => query || activeJenjang === "ALL" || g.jenjang === activeJenjang)
            .map(g => {
                const hay = `${g.kategori} ${g.jenjang || ""} ${g.rumpun || ""}`.toLowerCase();
                const groupMatch = query && hay.includes(query);
                const items = !query || groupMatch
                    ? g.paket
                    : g.paket.filter(p => p.judul.toLowerCase().includes(query));
                return { g, items };
            })
            .filter(e => e.items.length > 0 || (showEmpty && !query));

        if (entries.length === 0) return "";

        const sections = RUMPUN_LIST.map(r => {
            const es = entries.filter(e => (e.g.rumpun || "Lainnya") === r);
            if (es.length === 0) return "";
            const count = es.reduce((s, e) => s + e.items.length, 0);
            return `
              <section class="arsip-rumpun">
                <h3 class="rumpun-heading">${escapeHTML(r)} <span class="rumpun-count">${count} paket</span></h3>
                <div class="collection-grid">
                  ${es.map(e => renderArsipCard(e.g, e.items, !!query)).join("")}
                </div>
              </section>`;
        }).join("");

        return `
          <section class="category-block" aria-labelledby="heading-arsip">
            <h2 class="category-heading" id="heading-arsip">Arsip Soal Kompetisi &amp; Ujian</h2>
            ${sections}
          </section>`;
    }

    function renderArtikelBlock(query) {
        const filtered = DAFTAR_ARTIKEL.map(g => ({
            ...g,
            artikel: g.artikel.filter(item =>
                !query ||
                item.judul.toLowerCase().includes(query) ||
                g.kategori.toLowerCase().includes(query)
            )
        })).filter(g => g.artikel.length > 0);

        if (filtered.length === 0) return "";
        return `
          <section class="category-block" aria-labelledby="heading-artikel">
            <h2 class="category-heading" id="heading-artikel">Artikel &amp; Catatan Khusus</h2>
            <div class="collection-grid">
              ${filtered.map(g => `
                <article class="arsip-card">
                  <header class="arsip-card-head">
                    <h4 class="topic-name">${escapeHTML(g.kategori)}</h4>
                    <span class="count-pill">${g.artikel.length} artikel</span>
                  </header>
                  <div class="arsip-links">
                    ${g.artikel.map(item => `<a href="${encodeURI(`./${g.folder}/${item.file}`)}">${escapeHTML(item.judul)}</a>`).join("")}
                  </div>
                </article>
              `).join("")}
            </div>
          </section>`;
    }

    function renderControls(query) {
        const tabs = [
            { id: "semua", label: "Semua", count: totalArsip + totalArtikel + totalTopik },
            { id: "arsip", label: "Arsip Soal", count: totalArsip },
            { id: "artikel", label: "Artikel", count: totalArtikel },
            { id: "topik", label: "Topik Materi", count: totalTopik }
        ];

        let ctrlHTML = `
          <div class="rubric-tabs" role="group" aria-label="Filter rubrik">
            ${tabs.map(tb => {
                const pressed = !query && activeTab === tb.id;
                return `
                  <button type="button" class="rubric-tab ${pressed ? "active" : ""}" aria-pressed="${pressed}" data-tab="${tb.id}">
                    <span>${tb.label}</span>
                    <span class="tab-count">${tb.count}</span>
                  </button>`;
            }).join("")}
          </div>
        `;

        if (!query && activeTab === "arsip" && JENJANG_LIST.length > 1) {
            ctrlHTML += `
              <div class="bidang-chips" role="group" aria-label="Filter jenjang">
                <button type="button" class="bidang-chip ${activeJenjang === "ALL" ? "active" : ""}" aria-pressed="${activeJenjang === "ALL"}" data-jenjang-chip="ALL">Semua Jenjang</button>
                ${JENJANG_LIST.map(j => {
                    const count = DAFTAR_ARSIP.filter(g => g.jenjang === j).reduce((s, g) => s + g.paket.length, 0);
                    return `<button type="button" class="bidang-chip ${activeJenjang === j ? "active" : ""}" aria-pressed="${activeJenjang === j}" data-jenjang-chip="${escapeHTML(j)}">${escapeHTML(j)} (${count})</button>`;
                }).join("")}
              </div>
            `;
        }

        if (!query && activeTab === "topik") {
            ctrlHTML += `
              <div class="bidang-chips" role="group" aria-label="Filter bidang topik">
                <button type="button" class="bidang-chip ${activeBidang === "ALL" ? "active" : ""}" aria-pressed="${activeBidang === "ALL"}" data-bidang-chip="ALL">Semua Bidang</button>
                ${DAFTAR_TOPIK.map(g => `
                  <button type="button" class="bidang-chip ${activeBidang === g.bidang ? "active" : ""}" aria-pressed="${activeBidang === g.bidang}" data-bidang-chip="${escapeHTML(g.bidang)}">${g.bidang} (${g.topik.length})</button>
                `).join("")}
              </div>
            `;
        }

        controlsContainer.innerHTML = ctrlHTML;
    }

    function renderTopicBlock(query, isSearching) {
        const bidangFilterActive = !isSearching && activeTab === "topik" && activeBidang !== "ALL";
        const topikGroups = DAFTAR_TOPIK
            .filter(grup => !bidangFilterActive || grup.bidang === activeBidang)
            .map(grup => ({
                bidang: grup.bidang,
                items: grup.topik.filter(t =>
                    !query ||
                    t.judul.toLowerCase().includes(query) ||
                    grup.bidang.toLowerCase().includes(query)
                )
            }))
            .filter(g => g.items.length > 0);

        if (topikGroups.length === 0) return "";

        if (bidangFilterActive) {
            const g = topikGroups[0];
            return `
              <section class="category-block" aria-labelledby="heading-topik">
                <h2 class="category-heading" id="heading-topik">${g.bidang} (${g.items.length} topik)</h2>
                <div class="topic-grid">
                  ${g.items.map(renderTopicCardHTML).join("")}
                </div>
              </section>`;
        }

        const allExpanded = topikGroups.every(g => openDetails.has(`bidang:${g.bidang}`));
        return `
          <section class="category-block" aria-labelledby="heading-topik">
            <div class="section-header-row">
              <h2 class="category-heading" id="heading-topik">Materi &amp; Bank Soal per Bidang</h2>
              ${!isSearching ? `<button type="button" class="toggle-all-btn" data-toggle-all aria-expanded="${allExpanded}">${allExpanded ? "Tutup Semua" : "Buka Semua"}</button>` : ""}
            </div>
            <div class="accordion-list">
              ${topikGroups.map(g => {
                  const key = `bidang:${g.bidang}`;
                  const isOpen = isSearching || openDetails.has(key);
                  return `
                    <details class="bidang-accordion" data-details-key="${escapeHTML(key)}" ${isOpen ? "open" : ""}>
                      <summary class="bidang-toggle">
                        <span class="bidang-title">${g.bidang}</span>
                        <span class="count-pill">${g.items.length} topik</span>
                      </summary>
                      <div class="bidang-panel">
                        <div class="topic-grid">${g.items.map(renderTopicCardHTML).join("")}</div>
                      </div>
                    </details>`;
              }).join("")}
            </div>
          </section>`;
    }

    function renderTopics(filterText = "") {
        const rawQuery = filterText.trim();
        const query = rawQuery.toLowerCase();
        const isSearching = query.length > 0;
        renderControls(query);

        let html = "";
        const showArsip = isSearching || activeTab === "semua" || activeTab === "arsip";
        const showArtikel = isSearching || activeTab === "semua" || activeTab === "artikel";
        const showTopik = isSearching || activeTab === "semua" || activeTab === "topik";

        // Kategori arsip yang masih kosong hanya ditampilkan di tab "Arsip Soal"
        if (showArsip) html += renderArsipBlock(query, activeTab === "arsip");
        if (!isSearching && showArsip && (showArtikel || showTopik)) {
            html += buildAdSlotHTML("indexMid");
        }
        if (showArtikel) html += renderArtikelBlock(query);
        if (showTopik) html += renderTopicBlock(query, isSearching);

        // Pencarian isi soal & materi seperti daftar post Blogspot (aktif saat minimal 2 karakter)
        if (query.length >= 2 && Array.isArray(window.KULIKMATH_SEARCH_INDEX)) {
            const wordRegex = new RegExp(`\\b${escapeRegExp(query)}\\b`, "i");
            const matchedPosts = [];

            for (const item of window.KULIKMATH_SEARCH_INDEX) {
                const hayQ = item.q.toLowerCase();
                const hayT = item.t.toLowerCase();
                const hayS = (item.s || "").toLowerCase();

                if (hayQ.includes(query) || hayT.includes(query) || hayS.includes(query)) {
                    const isExactWord = wordRegex.test(item.q) || wordRegex.test(item.t) || wordRegex.test(item.s || "");
                    matchedPosts.push({ item, score: isExactWord ? 2 : 1 });
                }
            }

            matchedPosts.sort((a, b) => b.score - a.score);
            const maxDisplay = 100;
            const shownPosts = matchedPosts.slice(0, maxDisplay);

            if (shownPosts.length > 0) {
                html += `
          <section class="category-block search-results-block">
            <h2 class="category-heading">Daftar Soal &amp; Materi yang Memuat "${escapeHTML(rawQuery)}" (${matchedPosts.length} ditemukan)</h2>
            <div class="search-post-list">
              ${shownPosts.map(({ item }) => `
                <a href="${item.u}" class="search-post-card">
                  <div class="search-post-meta">
                    <span class="search-post-topic">${item.t}</span>
                    <span class="search-post-badge level-${item.l.toLowerCase()}">${item.l}</span>
                    <span class="search-post-no">${item.n}</span>
                    ${item.s ? `<span class="search-post-source">${item.s}</span>` : ""}
                  </div>
                  <div class="search-post-snippet">${buildSearchSnippet(item.q, rawQuery)}</div>
                </a>
              `).join("")}
            </div>
          </section>
        `;
            }
        }

        listContainer.innerHTML = html || `<p class="empty-state">Tidak ditemukan topik maupun soal dengan kata kunci "${escapeHTML(rawQuery)}".</p>`;

        if (query.length >= 2 && typeof renderMathInElement === "function") {
            renderMathInElement(listContainer, {
                delimiters: [
                    { left: "$$", right: "$$", display: true },
                    { left: "$", right: "$", display: false },
                    { left: "\\(", right: "\\)", display: false },
                    { left: "\\[", right: "\\]", display: true }
                ],
                throwOnError: false
            });
        }
    }

    controlsContainer.addEventListener("click", e => {
        const tabBtn = e.target.closest("[data-tab]");
        if (tabBtn) {
            activeTab = tabBtn.dataset.tab;
            if (activeTab !== "topik") activeBidang = "ALL";
            if (activeTab !== "arsip") activeJenjang = "ALL";
            if (searchInput && searchInput.value.trim()) searchInput.value = "";
            renderTopics("");
            return;
        }

        const jenjangBtn = e.target.closest("[data-jenjang-chip]");
        if (jenjangBtn) {
            activeJenjang = jenjangBtn.dataset.jenjangChip;
            renderTopics(searchInput ? searchInput.value : "");
            return;
        }

        const chipBtn = e.target.closest("[data-bidang-chip]");
        if (chipBtn) {
            activeBidang = chipBtn.dataset.bidangChip;
            renderTopics(searchInput ? searchInput.value : "");
        }
    });

    function syncToggleAllButton() {
        const btn = listContainer.querySelector("[data-toggle-all]");
        if (!btn) return;
        const items = listContainer.querySelectorAll(".bidang-accordion");
        const allOpen = items.length > 0 && Array.prototype.every.call(items, d => d.open);
        btn.setAttribute("aria-expanded", String(allOpen));
        btn.textContent = allOpen ? "Tutup Semua" : "Buka Semua";
    }

    // Event toggle tidak bubble, karena itu dipasang pada fase capture
    listContainer.addEventListener("toggle", e => {
        const d = e.target;
        if (!(d instanceof HTMLDetailsElement) || !d.dataset.detailsKey) return;
        // Saat mencari, accordion dibuka paksa; jangan simpan status tersebut
        if (isSearchingNow()) return;
        if (d.open) openDetails.add(d.dataset.detailsKey);
        else openDetails.delete(d.dataset.detailsKey);
        if (d.classList.contains("bidang-accordion")) syncToggleAllButton();
    }, true);

    listContainer.addEventListener("click", e => {
        const toggleAllBtn = e.target.closest("[data-toggle-all]");
        if (!toggleAllBtn) return;
        const expand = toggleAllBtn.getAttribute("aria-expanded") !== "true";
        listContainer.querySelectorAll(".bidang-accordion").forEach(d => {
            d.open = expand;
        });
    });

    renderTopics();

    if (searchInput) {
        searchInput.addEventListener("input", e => renderTopics(e.target.value));
    }
}

/* ==========================================================================
   6. PENYESUAIAN UKURAN EQUATION SAAT CETAK & INISIALISASI KATEX
   ========================================================================== */
function getPrintContentInnerWidth(el) {
    if (!el) return 0;
    const cs = window.getComputedStyle(el);
    const padL = parseFloat(cs.paddingLeft) || 0;
    const padR = parseFloat(cs.paddingRight) || 0;
    return Math.max(0, el.clientWidth - padL - padR);
}

function restoreEquationsAfterPrint() {
    document.querySelectorAll(".katex[data-print-scaled='1']").forEach(el => {
        el.style.fontSize = el.dataset.printOrigFontSize || "";
        delete el.dataset.printOrigFontSize;
        delete el.dataset.printScaled;
    });
}

function scaleKatexForPrint(katexEl, availWidth, eqWidth) {
    if (eqWidth <= availWidth || availWidth <= 0) return;
    const baseFontPx = parseFloat(window.getComputedStyle(katexEl).fontSize) || 16;
    const scale = Math.max(0.42, (availWidth / eqWidth) * 0.95);
    katexEl.dataset.printOrigFontSize = katexEl.style.fontSize || "";
    katexEl.dataset.printScaled = "1";
    katexEl.style.fontSize = `${(baseFontPx * scale).toFixed(2)}px`;
}

function fitEquationsForPrint() {
    restoreEquationsAfterPrint();

    const body = document.body;
    if (!body) return;
    body.classList.add("print-measure-mode");

    try {
        // 1. Display equations (.katex-display > .katex)
        document.querySelectorAll(".katex-display").forEach(disp => {
            const katexEl = disp.querySelector(":scope > .katex") || disp.querySelector(".katex");
            if (!katexEl) return;

            const availWidth = disp.clientWidth - 4;
            if (availWidth <= 0) return;

            const prevDisplay = katexEl.style.display;
            const prevWidth = katexEl.style.width;
            katexEl.style.display = "inline-block";
            katexEl.style.width = "auto";
            const eqWidth = Math.max(katexEl.getBoundingClientRect().width, katexEl.scrollWidth);
            katexEl.style.display = prevDisplay;
            katexEl.style.width = prevWidth;

            scaleKatexForPrint(katexEl, availWidth, eqWidth);
        });

        // 2. Inline equations yang tidak terpecah baris & melebihi lebar kotak induknya
        document.querySelectorAll(".katex").forEach(katexEl => {
            if (katexEl.closest(".katex-display")) return;
            if (katexEl.parentElement && katexEl.parentElement.closest(".katex")) return;

            const blockHost = katexEl.closest("td, th, li, p, div.kesimpulan, div.soal-teks, div.pembahasan-isi, article.materi-card");
            if (!blockHost) return;

            const availWidth = getPrintContentInnerWidth(blockHost) - 4;
            const rectWidth = katexEl.getBoundingClientRect().width;
            scaleKatexForPrint(katexEl, availWidth, rectWidth);
        });
    } finally {
        body.classList.remove("print-measure-mode");
    }
}

function prepareArsipDetailsForPrint() {
    const body = document.body;
    if (!body || !body.classList.contains("is-arsip-page")) return;
    if (body.classList.contains("print-soal-only")) return;
    document.querySelectorAll("details.pembahasan-box").forEach(det => {
        if (!det.open) {
            det.dataset.printWasClosed = "1";
            det.open = true;
        }
    });
}

function restoreArsipDetailsAfterPrint() {
    document.querySelectorAll("details.pembahasan-box[data-print-was-closed='1']").forEach(det => {
        det.open = false;
        delete det.dataset.printWasClosed;
    });
}

function initPrintEquationFit() {
    if (window.__kulikmathPrintFitBound) return;
    window.__kulikmathPrintFitBound = true;

    window.addEventListener("beforeprint", () => {
        prepareArsipDetailsForPrint();
        fitEquationsForPrint();
    });
    window.addEventListener("afterprint", () => {
        restoreEquationsAfterPrint();
        restoreArsipDetailsAfterPrint();
    });

    if (typeof window.matchMedia === "function") {
        const mql = window.matchMedia("print");
        const onPrintChange = e => {
            if (!e.matches) {
                restoreEquationsAfterPrint();
                restoreArsipDetailsAfterPrint();
            }
        };
        if (typeof mql.addEventListener === "function") {
            mql.addEventListener("change", onPrintChange);
        } else if (typeof mql.addListener === "function") {
            mql.addListener(onPrintChange);
        }
    }
}

let katexPreloadPromise = null;

function preloadKatexFonts() {
    if (!document.fonts || !document.querySelector(".katex")) {
        return Promise.resolve();
    }
    if (katexPreloadPromise) return katexPreloadPromise;

    const loads = [];
    document.fonts.forEach(fontFace => {
        if (fontFace.family && fontFace.family.indexOf("KaTeX_") === 0 && fontFace.status !== "loaded") {
            loads.push(fontFace.load().catch(() => null));
        }
    });

    katexPreloadPromise = Promise.all(loads);
    return katexPreloadPromise;
}

function getSiteRootPrefix() {
    const scriptEl = document.querySelector('script[src*="scr/script.js"]');
    if (!scriptEl) return "";
    const src = scriptEl.getAttribute("src") || "";
    const idx = src.toLowerCase().indexOf("scr/script.js");
    return idx >= 0 ? src.slice(0, idx) : "";
}

function resolveAdAssetPath(path) {
    if (!path) return "";
    if (/^(https?:)?\/\//i.test(path) || path.startsWith("/") || path.startsWith("data:")) {
        return path;
    }
    return getSiteRootPrefix() + path.replace(/^\.\//, "");
}

function buildAdSlotHTML(slotKey) {
    if (!KONFIGURASI_IKLAN || !KONFIGURASI_IKLAN.aktif) return "";
    const cfg = KONFIGURASI_IKLAN.slot && KONFIGURASI_IKLAN.slot[slotKey];
    if (!cfg || !cfg.aktif) return "";

    const hasImage = Boolean(cfg.gambar && cfg.gambar.trim());
    if (!hasImage && !KONFIGURASI_IKLAN.tampilkanPlaceholder) return "";

    const label = escapeHTML(cfg.label || "Iklan");
    const ukuran = escapeHTML(cfg.ukuran || "728 × 90");
    const alt = escapeHTML(cfg.alt || "Banner Iklan");
    const href = (cfg.tautan || "").trim();
    const hasLink = href && href !== "#";

    const placeholderHTML = `
      <div class="ad-placeholder">
        <span class="ad-placeholder-title">Space Iklan / Partner KulikMath (${ukuran})</span>
        <span class="ad-placeholder-sub">Slot <code>${escapeHTML(slotKey)}</code> — isi gambar di folder <code>ads/</code> &amp; tautan di <code>scr/script.js</code></span>
      </div>`;

    let innerHTML = placeholderHTML;
    if (hasImage) {
        const desktopSrc = escapeHTML(resolveAdAssetPath(cfg.gambar.trim()));
        const mobileSrc = cfg.gambarMobile && cfg.gambarMobile.trim()
            ? escapeHTML(resolveAdAssetPath(cfg.gambarMobile.trim()))
            : "";
        const imgTag = mobileSrc
            ? `<picture><source media="(max-width: 640px)" srcset="${mobileSrc}"><img src="${desktopSrc}" alt="${alt}" loading="lazy" decoding="async" onerror="this.closest('.ad-slot').classList.add('is-broken')"></picture>`
            : `<img src="${desktopSrc}" alt="${alt}" loading="lazy" decoding="async" onerror="this.closest('.ad-slot').classList.add('is-broken')">`;
        innerHTML = hasLink
            ? `<a class="ad-banner-link" href="${escapeHTML(href)}" target="_blank" rel="noopener noreferrer sponsored">${imgTag}</a>`
            : `<div class="ad-banner-link">${imgTag}</div>`;
    } else if (hasLink) {
        innerHTML = `<a class="ad-banner-link" href="${escapeHTML(href)}" target="_blank" rel="noopener noreferrer sponsored">${placeholderHTML}</a>`;
    }

    return `
      <aside class="ad-slot" data-ad-slot="${escapeHTML(slotKey)}" aria-label="${label}">
        <div class="ad-label">${label}</div>
        ${innerHTML}
      </aside>`;
}

function createAdSlotElement(slotKey) {
    const html = buildAdSlotHTML(slotKey);
    if (!html) return null;
    const wrap = document.createElement("div");
    wrap.innerHTML = html.trim();
    return wrap.firstElementChild;
}

function initAdBanners() {
    if (!KONFIGURASI_IKLAN || !KONFIGURASI_IKLAN.aktif) return;
    const main = document.querySelector("main.container");
    if (!main) return;

    const isIndex = Boolean(document.getElementById("topic-list-container"));
    if (isIndex) {
        const searchInput = document.getElementById("search-input");
        if (searchInput && !main.querySelector('[data-ad-slot="indexTop"]')) {
            const topEl = createAdSlotElement("indexTop");
            if (topEl) searchInput.parentNode.insertBefore(topEl, searchInput);
        }
        if (!main.querySelector('[data-ad-slot="indexBottom"]')) {
            const botEl = createAdSlotElement("indexBottom");
            if (botEl) main.appendChild(botEl);
        }
        return;
    }

    // Halaman Soal, Arsip, Materi, dan Artikel
    const pageHeader = main.querySelector(".page-header");
    if (pageHeader && !main.querySelector('[data-ad-slot="pageTop"]')) {
        const topEl = createAdSlotElement("pageTop");
        if (topEl) pageHeader.insertAdjacentElement("afterend", topEl);
    }

    const soalItems = main.querySelectorAll(".soal-item");
    if (soalItems.length >= 6 && !main.querySelector('[data-ad-slot="pageMid"]')) {
        const midIdx = Math.floor(soalItems.length / 2) - 1;
        const midEl = createAdSlotElement("pageMid");
        if (midEl && soalItems[midIdx]) {
            soalItems[midIdx].insertAdjacentElement("afterend", midEl);
        }
    }

    if (!main.querySelector('[data-ad-slot="pageBottom"]')) {
        const botEl = createAdSlotElement("pageBottom");
        if (botEl) {
            const pagBottom = main.querySelectorAll(".pagination-wrapper");
            const lastPag = pagBottom.length > 1 ? pagBottom[pagBottom.length - 1] : null;
            if (lastPag) {
                lastPag.parentNode.insertBefore(botEl, lastPag);
            } else {
                main.appendChild(botEl);
            }
        }
    }
}

document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initIndexPage();
    initSoalAndMateriPage();
    initAdBanners();
    initPrintEquationFit();

    if (typeof renderMathInElement === "function") {
        renderMathInElement(document.body, {
            delimiters: [
                { left: "$$", right: "$$", display: true },
                { left: "$", right: "$", display: false },
                { left: "\\(", right: "\\)", display: false },
                { left: "\\[", right: "\\]", display: true }
            ],
            throwOnError: false
        });
        preloadKatexFonts();
    }
});