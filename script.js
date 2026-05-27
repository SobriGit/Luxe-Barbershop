/**
 * Custom JavaScript File for Barbershop Landing Page
 * Engineered by Senior Frontend Developer
 * Theme: Luxury Minimalist - Optimized for Desktop & Mobile Response
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- AMBIL ELEMEN DOM ---
    const navbar = document.getElementById('navbar');
    const menuBtn = document.getElementById('menu-btn');
    const menuIcon = menuBtn ? menuBtn.querySelector('i') : null;
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    // --- 1. EFEK GULIR NAVBAR (SCROLL DETECTOR) ---
    // Mengubah background navbar dari transparan menjadi solid charcoal berkilau saat di-scroll
    const handleNavbarScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
            // Pastikan tombol hamburger berubah warna menjadi putih/emas saat navbar berubah solid
            if (menuBtn) {
                menuBtn.classList.remove('text-white');
                menuBtn.classList.add('text-gold');
            }
        } else {
            navbar.classList.remove('navbar-scrolled');
            if (menuBtn) {
                menuBtn.classList.remove('text-gold');
                menuBtn.classList.add('text-white');
            }
        }
    };
    
    // Jalankan saat pertama kali dimuat untuk cek posisi scroll saat ini
    handleNavbarScroll();
    // Dengarkan event scroll dari user
    window.addEventListener('scroll', handleNavbarScroll);


    // --- 2. LOGIKA INTERAKSI HAMBURGER MENU (MOBILE NAV) ---
    
    // Fungsi untuk Membuka Menu Mobile
    const openMobileMenu = () => {
        mobileMenu.classList.remove('hidden');
        if (menuIcon) {
            // Ubah ikon garis tiga (fa-bars) menjadi tanda silang (fa-xmark) dengan animasi rotasi 90 derajat
            menuIcon.className = 'fa-solid fa-xmark text-xl text-gold transition-transform duration-300 rotate-90';
        }
    };

    // Fungsi untuk Menutup Menu Mobile
    const closeMobileMenu = () => {
        mobileMenu.classList.add('hidden');
        if (menuIcon) {
            // Kembalikan ikon menjadi garis tiga semula (fa-bars)
            menuIcon.className = 'fa-solid fa-bars text-xl transition-transform duration-300';
        }
    };

    // Logika Sakelar (Toggle) Buka-Tutup saat tombol diklik
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Mencegah event bubbling ke dokumen luar
            const isHidden = mobileMenu.classList.contains('hidden');
            if (isHidden) {
                openMobileMenu();
            } else {
                closeMobileMenu();
            }
        });
    }

    // Tutup menu mobile secara otomatis jika salah satu link navigasi diklik
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    // Tutup menu mobile secara otomatis jika pengguna mengklik area mana saja di luar navbar
    document.addEventListener('click', (e) => {
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
            // Jika yang diklik bukan bagian dari navbar atau menu mobile, tutup menu.
            if (!navbar.contains(e.target)) {
                closeMobileMenu();
            }
        }
    });


    // --- 3. AKURASI KALKULASI SMOOTH SCROLL OFFSET ---
    // Mencegah konten tertutup atau terpotong oleh tinggi ringkas navbar melayang saat berpindah section
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            
            // Hiraukan jika link hanya berisi tanda pagar kosong atau link eksternal
            if (targetId === '#' || targetId.startsWith('#http')) return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault(); // Matikan behavior lompatan instan bawaan browser
                
                const navbarHeight = navbar.offsetHeight;
                // Hitung posisi elemen target dikurangi tinggi dinamis navbar
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                
                // Gulirkan layar dengan pergerakan meluncur yang mewah (smooth)
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

});