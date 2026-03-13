// ==============================
// FITUR 1: DARK MODE TOGGLE
// ==============================

const darkToggleBtn = document.querySelector('#dark-toggle');
const body = document.body;

// Muat preferensi dark mode dari localStorage saat halaman dibuka
if (localStorage.getItem('darkMode') === 'true') {
  body.classList.add('dark-mode');
  darkToggleBtn.textContent = '☀️ Light Mode';
}

darkToggleBtn.addEventListener('click', function () {
  body.classList.toggle('dark-mode');
  const isDarkMode = body.classList.contains('dark-mode');
  localStorage.setItem('darkMode', isDarkMode);
  darkToggleBtn.textContent = isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode';
});

// ==============================
// FITUR 2: STICKY NAVBAR — berubah tampilan saat scroll
// ==============================

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function () {
  if (window.scrollY > 60) {
    navbar.classList.add('navbar--scrolled');
  } else {
    navbar.classList.remove('navbar--scrolled');
  }
});

// ==============================
// FITUR 3: SMOOTH SCROLL ke section saat klik link navigasi
// ==============================

const navLinks = document.querySelectorAll('.navbar__links a[href^="#"]');

navLinks.forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      const navbarHeight = navbar.offsetHeight;
      const targetTop = targetSection.getBoundingClientRect().top + window.scrollY - navbarHeight;

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });

      // Tutup hamburger menu di mobile jika terbuka
      const menuToggle = document.querySelector('#menu-toggle');
      if (menuToggle) menuToggle.checked = false;
    }
  });
});

// ==============================
// FITUR 4: ANIMASI COUNTER ANGKA (stats section)
// Angka naik dari 0 ke target saat section terlihat
// ==============================

function animasiAngka(el, target, durasi) {
  let start = 0;
  const step = Math.ceil(durasi / target);

  const timer = setInterval(function () {
    start++;
    el.textContent = start.toLocaleString('id-ID') + (el.dataset.suffix || '');
    if (start >= target) {
      el.textContent = target.toLocaleString('id-ID') + (el.dataset.suffix || '');
      clearInterval(timer);
    }
  }, step);
}

// Jalankan animasi ketika elemen masuk viewport
const statItems = document.querySelectorAll('.stat__angka');

if (statItems.length > 0) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = 'true';
        const target = parseInt(entry.target.dataset.target);
        animasiAngka(entry.target, target, 1500);
      }
    });
  }, { threshold: 0.5 });

  statItems.forEach(function (item) {
    observer.observe(item);
  });
}

// ==============================
// FITUR 5: COUNTER MINUM AIR
// ==============================

let count = 0;
let totalKlik = 0;
const angkaDisplay = document.querySelector('#angka-counter');
const pesanDisplay = document.querySelector('#counter-pesan');
const btnTambah = document.querySelector('#btn-tambah');
const btnKurang = document.querySelector('#btn-kurang');

function updatePesan(n) {
  if (n === 0) pesanDisplay.textContent = 'Yuk mulai minum air!';
  else if (n < 4) pesanDisplay.textContent = 'Kurang minum nih...';
  else if (n < 8) pesanDisplay.textContent = 'Lumayan, terus tambah! 💧';
  else pesanDisplay.textContent = 'Keren! Sudah cukup minum air hari ini! 🎉';
}

function animasiBounce() {
  angkaDisplay.classList.remove('bounce');
  void angkaDisplay.offsetWidth;
  angkaDisplay.classList.add('bounce');
}

function tampilkanKonfeti() {
  const emojis = ['🎉', '✨', '🎊', '💧', '⭐'];
  const counterSection = document.querySelector('.counter-section');

  for (let i = 0; i < 15; i++) {
    const konfeti = document.createElement('span');
    konfeti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    konfeti.classList.add('konfeti');
    konfeti.style.left = Math.random() * 100 + '%';
    konfeti.style.animationDelay = Math.random() * 0.5 + 's';
    konfeti.style.fontSize = (Math.random() * 16 + 16) + 'px';
    counterSection.appendChild(konfeti);
    setTimeout(() => konfeti.remove(), 1500);
  }
}

btnTambah.addEventListener('click', function () {
  count++;
  totalKlik++;
  angkaDisplay.textContent = count;
  animasiBounce();
  updatePesan(count);
  if (totalKlik % 10 === 0) tampilkanKonfeti();
});

btnKurang.addEventListener('click', function () {
  if (count > 0) {
    count--;
    totalKlik++;
    angkaDisplay.textContent = count;
    animasiBounce();
    updatePesan(count);
    if (totalKlik % 10 === 0) tampilkanKonfeti();
  }
});

// ==============================
// FITUR 6: VALIDASI FORM
// ==============================

const btnKirim = document.querySelector('#btn-kirim');
const inputNama = document.querySelector('#input-nama');
const inputEmail = document.querySelector('#input-email');
const inputPesan = document.querySelector('#input-pesan');
const formFeedback = document.querySelector('#form-feedback');

function tampilkanPesan(teks, tipe) {
  formFeedback.textContent = teks;
  formFeedback.className = 'feedback ' + tipe;
}

function isEmailValid(email) {
  return /^[a-z0-9.]+@[a-z]+\.[a-z]{2,}$/i.test(email);
}

btnKirim.addEventListener('click', function () {
  const nama = inputNama.value.trim();
  const email = inputEmail.value.trim();
  const pesan = inputPesan.value.trim();

  if (nama === '' || email === '' || pesan === '') {
    tampilkanPesan('⚠️ Semua field harus diisi!', 'error');
    return;
  }
  if (!isEmailValid(email)) {
    tampilkanPesan('⚠️ Format email tidak valid! Contoh: nama@email.com', 'error');
    return;
  }

  tampilkanPesan('✅ Pesan berhasil dikirim! Terima kasih, ' + nama + '!', 'success');
  inputNama.value = '';
  inputEmail.value = '';
  inputPesan.value = '';
});
