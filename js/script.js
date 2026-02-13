// Mengambil elemen navbar
const navbar = document.getElementById('navbar');

// Event listener untuk scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        // Jika scroll lebih dari 50px, tambahkan bayangan lebih tegas
        navbar.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
    } else {
        // Kembalikan ke bayangan awal
        navbar.style.boxShadow = "0 2px 5px rgba(0,0,0,0.1)";
    }
});

// Smooth Scroll untuk link navigasi (opsional jika CSS scroll-behavior tidak support di browser lama)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

const navSlide = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    // Mengaktifkan Toggle Navigasi
    burger.addEventListener('click', () => {
        // Memunculkan menu
        nav.classList.toggle('nav-active');

        // Animasi tombol Burger menjadi X
        burger.classList.toggle('toggle');
    });

    // Menutup menu otomatis jika salah satu link diklik (Sangat penting untuk UX HP)
    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            nav.classList.remove('nav-active');
            burger.classList.remove('toggle');
        });
    });
};

// Memanggil fungsi
navSlide();