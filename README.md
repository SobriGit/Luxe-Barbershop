# 💈 The Luxe Barbershop - Premium Landing Page

[![Platform](https://img.shields.io/badge/Vercel-Deployed-black?style=flat-square&logo=vercel)](https://luxe-barbershop-psi.vercel.app)
[![Design](https://img.shields.io/badge/Desain-Luxury--Minimalist-amber?style=flat-square)](#)
[![Responsive](https://img.shields.io/badge/Responsive-Mobile--First-blue?style=flat-square)](#)

Website satu halaman (*Landing Page*) premium yang dirancang khusus untuk bisnis barbershop mewah dan studio rambut. Dibangun dari nol dengan fokus pada estetika minimalis modern, performa berkecepatan tinggi, dan pengalaman pengguna (*User Experience*) yang berorientasi pada konversi penjualan tinggi.

**🔗 Link Live Demo Website:** [https://luxe-barbershop-psi.vercel.app]

---

## ✨ Fitur Utama

* **Estetika Luxury Minimalist:** Dirancang menggunakan kombinasi warna kelas atas (*charcoal & amber gold*) serta tipografi yang elegan untuk menaikkan nilai jual (*branding*) bisnis.
* **Mobile-First & Responsif Penuh:** Direkayasa secara presisi menggunakan breakpoint Tailwind CSS (`sm:`, `md:`, `lg:`) untuk memastikan tampilan tetap rapi sempurna di semua jenis HP maupun desktop.
* **Integrasi WhatsApp Otomatis (CTA):** Dilengkapi tombol *Call-to-Action* "Book Now" pintar yang otomatis terhubung ke WhatsApp dengan teks pesanan instan tanpa perlu mengetik manual.
* **Optimasi Performa Ringan:** Menggunakan struktur HTML semantik yang bersih dan aset gambar terkompresi optimal untuk memastikan waktu muat (*loading*) web di bawah 1,5 detik.

---

## 🛠️ Teknologi & Arsitektur Kode

Proyek ini dibangun menggunakan arsitektur Jamstack modern untuk mengejar stabilitas, keamanan, dan kecepatan maksimal:

* **HTML5** – Struktur kode semantik untuk performa SEO dan aksesibilitas yang baik.
* **Tailwind CSS** – Framework CSS berbasis *utility-first* untuk penataan desain kustom yang premium.
* **Vanilla JavaScript** – Logika kode yang ringan untuk interaksi mikro (efek *sticky glassmorphism* pada navbar, menu dropdown mobile, dan *smooth scrolling*).
* **Deployment** – Di-hosting secara otomatis di **Vercel** melalui sistem CI/CD GitHub.

---

## 📂 Struktur Proyek

```text
├── index.html     # Kode struktur utama website
├── style.css      # Base Tailwind CSS & animasi kustom
├── script.js      # Logika interaksi navigasi & scroll
└── img/           # Folder aset gambar yang sudah di-kompres