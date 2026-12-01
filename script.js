const profileLinks = {
    github: 'https://github.com/ajiwerehere',
    email: 'septiancom23@gmail.com',

    fintrack: 'https://github.com/ajiwerehere/FinTrack',
    shop: 'https://github.com/ajiwerehere/online-shop'
};

// Link GitHub
document.querySelector('#github').href = profileLinks.github;

// Link Email
document.querySelector('#email').href = 'mailto:' + profileLinks.email;

// Link repository project
document.querySelectorAll('[data-repo]').forEach(link => {
    link.href = profileLinks[link.dataset.repo];
});


/* =========================================
   2. MOBILE MENU
========================================= */

const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');

// Membuka dan menutup menu mobile
menu.addEventListener('click', () => {
    nav.classList.toggle('open');
});

// Menutup menu setelah link navigasi diklik
nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');
    });
});


/* =========================================
   3. PROJECT IMAGE GALLERY
========================================= */

// Gambar FinTrack
const finTrackShots = [
    'assets/dashboard.png',
    'assets/transactions.png',
    'assets/budgets.png',
    'assets/analytics.png'
];

const finTrackLabels = [
    'FinTrack — Dashboard',
    'FinTrack — Transactions',
    'FinTrack — Budget Management',
    'FinTrack — Analytics'
];

// Gambar Online Shop
// Ganti nama file sesuai gambar yang kamu miliki
const shopShots = [
    'assets/online-shop.png',
    'assets/online-shop-login.png',
    'assets/online-shop-admin.png'
];

const shopLabels = [
    'Online Shop — Homepage',
    'Online Shop — Login',
    'Online Shop — Admin Dashboard'
];

// Data galeri project
const galleries = {
    fintrack: {
        images: finTrackShots,
        labels: finTrackLabels
    },

    shop: {
        images: shopShots,
        labels: shopLabels
    }
};


/* =========================================
   4. MODAL ELEMENTS
========================================= */

const modal = document.querySelector('#modal');
const preview = document.querySelector('#preview');
const caption = document.querySelector('#caption');
const count = document.querySelector('#count');

let currentGallery = [];
let currentLabels = [];
let index = 0;


/* =========================================
   5. RENDER IMAGE
========================================= */

function render() {
    preview.src = currentGallery[index];
    caption.textContent = currentLabels[index];

    count.textContent = `${index + 1} / ${currentGallery.length}`;
}


/* =========================================
   6. OPEN GALLERY
========================================= */

function openGallery(galleryName) {
    const gallery = galleries[galleryName];

    if (!gallery) return;

    currentGallery = gallery.images;
    currentLabels = gallery.labels;
    index = 0;

    render();

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
}


/* =========================================
   7. CLOSE GALLERY
========================================= */

function closeGallery() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
}


/* =========================================
   8. GALLERY BUTTON
========================================= */

// Tombol galeri FinTrack dan Online Shop
document.querySelectorAll('.gallery').forEach(button => {
    button.addEventListener('click', () => {
        openGallery(button.dataset.gallery);
    });
});


/* =========================================
   9. PREVIOUS IMAGE
========================================= */

document.querySelector('#prev').addEventListener('click', () => {
    index--;

    if (index < 0) {
        index = currentGallery.length - 1;
    }

    render();
});


/* =========================================
   10. NEXT IMAGE
========================================= */

document.querySelector('#next').addEventListener('click', () => {
    index++;

    if (index >= currentGallery.length) {
        index = 0;
    }

    render();
});


/* =========================================
   11. CLOSE BUTTON & SHADE
========================================= */

document.querySelector('.close').addEventListener('click', closeGallery);

document.querySelector('.shade').addEventListener('click', closeGallery);


/* =========================================
   12. KEYBOARD NAVIGATION
========================================= */

document.addEventListener('keydown', event => {
    if (!modal.classList.contains('open')) return;

    // Escape = tutup modal
    if (event.key === 'Escape') {
        closeGallery();
    }

    // Arrow Right = gambar selanjutnya
    if (event.key === 'ArrowRight') {
        index = (index + 1) % currentGallery.length;
        render();
    }

    // Arrow Left = gambar sebelumnya
    if (event.key === 'ArrowLeft') {
        index = (index - 1 + currentGallery.length)
            % currentGallery.length;

        render();
    }
});


/* =========================================
   13. ONLINE SHOP FEATURES TOAST
========================================= */

document.querySelector('#shop-features').addEventListener('click', () => {
    const toast = document.querySelector('#toast');

    toast.textContent =
        'Fitur: autentikasi, katalog produk, cart, checkout, riwayat transaksi, CRUD admin, dan pengelolaan status transaksi.';

    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3600);
});
