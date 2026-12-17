import './style.css';
import { createIcons, Sparkles, ShoppingBag, MessageCircle, Star, ShieldCheck, Zap, Heart, Flame, Compass, ArrowRight, CheckCircle2, Sun, Moon } from 'lucide';

const savedTheme = localStorage.getItem('aquora-theme');
document.documentElement.dataset.theme = savedTheme === 'light' ? 'light' : 'dark';
let quizStep = 0;
let userAnswers = {};
let appData = {};

async function loadData() {
  try {
    const res = await fetch('/data/content.json');
    appData = await res.json();
    renderApp();
  } catch (err) {
    console.error('Gagal memuat data konten:', err);
  }
}

const questions = [
  {
    id: 'occasion',
    title: 'Kapan biasanya kamu paling sering memakai parfum?',
    options: [
      { label: 'Hangout santai & kencan romantis', value: 'girly' },
      { label: 'Pesta malam & acara formal', value: 'seductive' },
      { label: 'Kuliah, kerja, & aktivitas harian', value: 'clean' },
      { label: 'Olahraga & aktivitas outdoor penuh energi', value: 'fresh' }
    ]
  },
  {
    id: 'vibe',
    title: 'Karakter aroma seperti apa yang paling menggambarkan dirimu?',
    options: [
      { label: 'Manis buah & feminin yang lembut', value: 'girly' },
      { label: 'Mewah, tebal, & menggoda perhatian', value: 'seductive' },
      { label: 'Segar menenangkan & elegan', value: 'clean' },
      { label: 'Bold, misterius, & hangat', value: 'bold' }
    ]
  }
];

function renderApp() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 text-white text-[11px] font-medium px-3 py-2 text-center leading-relaxed">
      ${appData.promoBanner}
    </div>

    <header class="glass-panel sticky top-0 z-40 border-b border-neutral-800">
      <div class="max-w-6xl mx-auto px-3 sm:px-4 h-[60px] flex items-center justify-between">
        <div class="flex items-center space-x-2">
          <div class="flex flex-col leading-none">
              <span class="font-serif text-[21px] sm:text-2xl font-normal tracking-[0.20em] sm:tracking-[0.24em] text-white">AQUORA</span>
            <span class="mt-1 text-[8px] font-medium uppercase tracking-[0.28em] text-neutral-400">Extrait de Parfum</span>
          </div>
        </div>
        <div class="hidden md:flex items-center space-x-6 text-sm text-neutral-300">
          <a href="#katalog" class="hover:text-rose-400 transition">Katalog</a>
          <a href="#quiz" class="hover:text-rose-400 transition">Panduan Memilih</a>
          <a href="#bundling" class="hover:text-rose-400 transition">Paket Pembelian</a>
          <a href="#reviews" class="hover:text-rose-400 transition">Ulasan</a>
        </div>
        <div class="flex items-center space-x-2">
          <button id="theme-toggle" type="button" aria-label="Aktifkan mode terang" class="glass-panel flex h-9 w-9 items-center justify-center rounded-full text-neutral-200 transition hover:bg-neutral-800">
            <i data-lucide="sun" class="theme-icon-sun h-4 w-4"></i>
            <i data-lucide="moon" class="theme-icon-moon hidden h-4 w-4"></i>
          </button>
          <a href="${appData.tiktokUrl}" target="_blank" class="bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold px-3 sm:px-4 py-2.5 rounded-full shadow-lg shadow-rose-600/30 transition flex items-center space-x-1.5">
            <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i>
            <span class="hidden xs:inline sm:inline">TikTok Shop</span>
          </a>
        </div>
      </div>
    </header>

    <section class="relative overflow-hidden pt-10 pb-16 md:py-24 px-4">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-rose-900/20 via-neutral-950 to-neutral-950 pointer-events-none"></div>
      <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center relative z-10">
        <div class="text-center md:text-left space-y-6">
          <h1 class="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
            Aroma Mewah Tahan Lama, <span class="bg-gradient-to-r from-rose-400 via-pink-300 to-amber-300 bg-clip-text text-transparent italic">Bikin Jatuh Cinta Sejak Semprotan Pertama.</span>
          </h1>
          <p class="text-neutral-400 text-sm md:text-base leading-relaxed">
            Diracik khusus dengan konsentrat premium berstandar internasional. Waktu muat instan, dijamin tahan 12+ jam di kulit maupun pakaian.
          </p>
          <div class="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 pt-2">
            <a href="#katalog" class="w-full sm:w-auto bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-bold py-3.5 px-8 rounded-xl shadow-xl shadow-rose-600/20 text-center transition flex items-center justify-center space-x-2">
              <span>Pilih Varian Favorit</span>
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </a>
            <a href="#quiz" class="w-full sm:w-auto glass-panel hover:bg-neutral-800 text-neutral-200 font-semibold py-3.5 px-6 rounded-xl transition text-center flex items-center justify-center space-x-2">
              <i data-lucide="compass" class="w-4 h-4 text-rose-400"></i>
              <span>Cari Aroma Cocok (Kuis 30Dt)</span>
            </a>
          </div>
        </div>
        <div class="relative flex justify-center">
          <div class="w-72 h-96 md:w-80 md:h-[420px] rounded-3xl overflow-hidden glass-card p-3 shadow-2xl animate-float">
            <img src="${appData.products[0].image}" alt="Aquora Parfum" class="w-full h-full object-cover rounded-2xl" />
          </div>
        </div>
      </div>
    </section>

    <section id="katalog" class="py-16 px-4 max-w-6xl mx-auto">
      <div class="text-center space-y-3 mb-12">
        <h2 class="text-3xl md:text-4xl font-bold">Koleksi 5 Varian Resmi</h2>
        <p class="text-neutral-400 text-sm max-w-xl mx-auto">Klik tombol piramida aroma pada setiap kartu untuk mengintip rahasia racikan wangi di setiap botolnya.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${appData.products.map(p => `
          <div class="glass-card rounded-2xl overflow-hidden flex flex-col justify-between border border-neutral-800 transition hover:border-rose-500/50">
            <div>
              <div class="relative aspect-[4/5] overflow-hidden group">
                <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <span class="absolute top-3 left-3 bg-neutral-950/80 backdrop-blur-md text-rose-400 text-[11px] font-bold px-3 py-1 rounded-full border border-neutral-800">
                  ${p.badge}
                </span>
              </div>
              <div class="p-5 space-y-3">
                <h3 class="text-xl font-bold">${p.name}</h3>
                <p class="text-xs font-semibold text-rose-400">${p.tagline}</p>
                <p class="text-neutral-400 text-xs leading-relaxed">${p.description}</p>
                
                <div class="pt-2">
                  <button onclick="toggleNotes('${p.id}')" class="w-full bg-neutral-900 hover:bg-neutral-800 text-xs font-semibold text-neutral-300 py-2.5 px-3 rounded-xl border border-neutral-800 flex items-center justify-between transition">
                    <span class="flex items-center space-x-1.5">
                      <i data-lucide="flame" class="w-3.5 h-3.5 text-rose-500"></i>
                      <span>Lihat Piramida Aroma</span>
                    </span>
                    <i data-lucide="arrow-right" class="w-3.5 h-3.5 transform transition-transform duration-300" id="icon-${p.id}"></i>
                  </button>
                  <div id="notes-${p.id}" class="hidden mt-2 p-3 bg-neutral-900/90 rounded-xl space-y-2 text-[11px] text-neutral-300 border border-neutral-800/80">
                    <div><span class="font-bold text-rose-400">Top Notes:</span> ${p.notes.top.join(', ')}</div>
                    <div><span class="font-bold text-amber-400">Middle Notes:</span> ${p.notes.middle.join(', ')}</div>
                    <div><span class="font-bold text-emerald-400">Base Notes:</span> ${p.notes.base.join(', ')}</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="p-5 pt-0 space-y-4">
              <div class="flex items-baseline space-x-2">
                <span class="text-lg font-bold text-white">${p.price}</span>
                <span class="text-xs text-neutral-500 line-through">${p.originalPrice}</span>
              </div>
              <div class="grid grid-cols-2 gap-2">
                <a href="${appData.tiktokUrl}" target="_blank" class="bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold py-2.5 rounded-xl text-center shadow-md transition flex items-center justify-center space-x-1">
                  <i data-lucide="shopping-bag" class="w-3 h-3"></i>
                  <span>TikTok Shop</span>
                </a>
                <a href="https://wa.me/${appData.whatsappNumber}?text=Halo%20Admin,%20saya%20mau%20pesan%20${encodeURIComponent(p.name)}" target="_blank" class="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold py-2.5 rounded-xl text-center shadow-md transition flex items-center justify-center space-x-1">
                  <i data-lucide="message-circle" class="w-3 h-3"></i>
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <section id="quiz" class="py-16 px-4 max-w-3xl mx-auto">
      <div class="glass-card rounded-3xl p-6 md:p-10 border border-neutral-800 shadow-2xl relative overflow-hidden">
        <div class="text-center space-y-2 mb-8">
          <div class="inline-flex items-center space-x-1.5 bg-rose-500/10 text-rose-400 text-xs px-3 py-1 rounded-full font-semibold">
            <i data-lucide="sparkles" class="w-3 h-3"></i>
            <span>Panduan Memilih dalam 30 Detik</span>
          </div>
          <h2 class="text-2xl md:text-3xl font-bold">Bingung Pilih Aroma yang Pas?</h2>
          <p class="text-neutral-400 text-xs md:text-sm">Jawab 2 pertanyaan singkat untuk menemukan varian yang paling cocok.</p>
        </div>
        <div id="quiz-container">
          ${renderQuizContent()}
        </div>
      </div>
    </section>

    <section id="bundling" class="bundle-section px-4 py-16 md:py-20">
      <div class="mx-auto max-w-6xl">
        <div class="mb-12 text-center">
          <p class="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">Paket Pembelian</p>
          <h2 class="text-3xl font-normal text-neutral-100 md:text-4xl">
            Mulai Mencoba atau <em>Koleksi Berdua</em>
          </h2>
          <p class="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-neutral-400">
            Tersedia pilihan sampel untuk mencoba semua aroma atau paket hemat dua botol melalui TikTok Shop.
          </p>
        </div>

        <div class="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          <article class="bundle-card flex flex-col rounded-3xl border border-neutral-800 p-6 md:p-8">
            <div class="mb-5 flex items-center justify-between border-b border-neutral-800 pb-3 font-mono text-[10px] uppercase tracking-wider">
              <span class="text-amber-600">Pilihan Sampel</span>
              <span class="text-neutral-500">5 × 5 ml</span>
            </div>
            <div class="flex-1">
              <h3 class="text-2xl text-neutral-100">Paket Eksplorasi Aquora</h3>
              <p class="mt-1 font-mono text-[10px] uppercase tracking-wider text-neutral-500">Kotak Semprot Mini 5 Varian</p>
              <p class="mt-4 text-xs leading-relaxed text-neutral-400">
                Berisi botol kaca semprot mini 5 ml untuk kelima aroma (Scandal, Black Opium, Pink Chiffon, JLO Still, dan Blue Emotion). Cara terbaik mengenal aroma langsung di kulit Anda sebelum membeli botol 50 ml.
              </p>
              <ul class="mt-4 space-y-2 border-t border-neutral-800 pt-3 text-xs leading-relaxed text-neutral-300">
                <li class="flex gap-2"><span aria-hidden="true">•</span><span>5 botol sampel semprot kaca, masing-masing 5 ml</span></li>
                <li class="flex gap-2"><span aria-hidden="true">•</span><span>Kotak tebal yang elegan dan praktis dibawa bepergian</span></li>
              </ul>
            </div>
            <div class="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-800 pt-5">
              <div class="flex items-baseline gap-2">
                <span class="text-xs text-neutral-500 line-through">Rp129.000</span>
                <span class="text-2xl font-bold text-neutral-100">Rp 79.000</span>
              </div>
              <a href="${appData.tiktokUrl}" target="_blank" rel="noopener noreferrer" class="bundle-cta inline-flex items-center gap-2 rounded-full px-5 py-3 text-[10px] font-semibold uppercase tracking-wide">
                Beli di TikTok <i data-lucide="arrow-right" class="h-3 w-3"></i>
              </a>
            </div>
          </article>

          <article class="bundle-card bundle-card--duet flex flex-col rounded-3xl border border-neutral-800 p-6 md:p-8">
            <div class="mb-5 flex items-center justify-between border-b border-neutral-800 pb-3 font-mono text-[10px] uppercase tracking-wider">
              <span class="text-amber-600">Paket Hemat</span>
              <span class="text-neutral-500">2 × 50 ml (Ukuran Penuh)</span>
            </div>
            <div class="flex-1">
              <h3 class="text-2xl text-neutral-100">Paket Duet Unggulan</h3>
              <p class="mt-1 font-mono text-[10px] uppercase tracking-wider text-neutral-500">Bebas Pilih 2 Varian Ukuran Penuh</p>
              <p class="mt-4 text-xs leading-relaxed text-neutral-400">
                Padukan dua karakter berbeda—misalnya satu untuk bekerja sehari-hari (JLO Still / Blue Emotion) dan satu untuk acara malam akhir pekan (Scandal / Black Opium).
              </p>
              <ul class="mt-4 space-y-2 border-t border-neutral-800 pt-3 text-xs leading-relaxed text-neutral-300">
                <li class="flex gap-2"><span aria-hidden="true">•</span><span>2 botol parfum konsentrasi ekstrak ukuran 50 ml pilihan Anda</span></li>
                <li class="flex gap-2"><span aria-hidden="true">•</span><span>Gratis sampel parfum tambahan dan ongkir dari TikTok Shop</span></li>
              </ul>
            </div>
            <div class="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-800 pt-5">
              <div class="flex items-baseline gap-2">
                <span class="text-xs text-neutral-500 line-through">Rp278.000</span>
                <span class="text-2xl font-bold text-neutral-100">Rp 219.000</span>
              </div>
              <a href="${appData.tiktokUrl}" target="_blank" rel="noopener noreferrer" class="bundle-cta inline-flex items-center gap-2 rounded-full px-5 py-3 text-[10px] font-semibold uppercase tracking-wide">
                Beli di TikTok <i data-lucide="arrow-right" class="h-3 w-3"></i>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="concentration" class="concentration-section max-w-6xl mx-auto px-4 py-16 md:py-20">
      <div class="max-w-3xl space-y-3">
        <p class="text-[10px] uppercase tracking-[0.18em] text-neutral-500">Standar Konsentrasi</p>
        <h2 class="text-3xl md:text-4xl font-normal tracking-tight text-white">
          Mengapa Memilih <em>Extrait de Parfum?</em>
        </h2>
        <p class="max-w-2xl text-sm leading-relaxed text-neutral-400">
          Perbedaan utama parfum berkualitas bukan terletak pada botolnya, melainkan persentase minyak wangi murni (<em>fragrance oil</em>) di dalamnya.
        </p>
      </div>

      <div class="concentration-table-wrap mt-10 overflow-x-auto rounded-3xl border border-neutral-800 bg-neutral-900/80" role="region" aria-label="Perbandingan konsentrasi parfum" tabindex="0">
        <table class="concentration-table w-full min-w-[760px] border-collapse text-left text-sm">
          <thead class="concentration-table-head text-[10px] uppercase tracking-wider text-neutral-300">
            <tr>
              <th scope="col" class="px-6 py-4">Tingkatan Konsentrasi</th>
              <th scope="col" class="px-6 py-4">Kadar Fragrance Oil</th>
              <th scope="col" class="px-6 py-4">Rata-rata Ketahanan</th>
              <th scope="col" class="px-6 py-4">Karakter Penggunaan</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-neutral-800">
            <tr>
              <th scope="row" class="whitespace-nowrap px-6 py-4 font-medium text-neutral-200">Eau de Cologne (EDC)</th>
              <td class="whitespace-nowrap px-6 py-4 font-mono text-neutral-100">3 - 5%</td>
              <td class="whitespace-nowrap px-6 py-4 font-mono text-neutral-100">2 - 3 Jam</td>
              <td class="px-6 py-4 text-neutral-400">Sangat encer, hanya untuk kesegaran sesaat</td>
            </tr>
            <tr>
              <th scope="row" class="whitespace-nowrap px-6 py-4 font-medium text-neutral-200">Eau de Toilette (EDT)</th>
              <td class="whitespace-nowrap px-6 py-4 font-mono text-neutral-100">8 - 12%</td>
              <td class="whitespace-nowrap px-6 py-4 font-mono text-neutral-100">4 - 5 Jam</td>
              <td class="px-6 py-4 text-neutral-400">Standar parfum harian kasual</td>
            </tr>
            <tr>
              <th scope="row" class="whitespace-nowrap px-6 py-4 font-medium text-neutral-200">Eau de Parfum (EDP)</th>
              <td class="whitespace-nowrap px-6 py-4 font-mono text-neutral-100">15 - 20%</td>
              <td class="whitespace-nowrap px-6 py-4 font-mono text-neutral-100">6 - 8 Jam</td>
              <td class="px-6 py-4 text-neutral-400">Kategori wangi yang umum di pasaran</td>
            </tr>
            <tr class="concentration-featured-row bg-amber-500/10">
              <th scope="row" class="whitespace-nowrap px-6 py-4 font-semibold text-white">AQUORA Extrait de Parfum</th>
              <td class="whitespace-nowrap px-6 py-4 font-mono font-semibold text-white">25 - 30%</td>
              <td class="whitespace-nowrap px-6 py-4 font-mono font-semibold text-white">10 - 14 Jam</td>
              <td class="px-6 py-4 font-medium text-neutral-300">Konsentrasi tertinggi, pekat, dan tahan seharian</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
        <article class="concentration-feature space-y-3">
          <p class="font-mono text-[10px] uppercase tracking-wider text-neutral-500">01 / Komposisi</p>
          <h3 class="text-xl text-white">Bebas Bau Alkohol Tajam</h3>
          <p class="text-xs leading-relaxed text-neutral-400">Pelarut kosmetika food-grade murni membuat semprotan pertama langsung mengeluarkan karakter aroma aslinya, tanpa sengatan alkohol yang menusuk hidung.</p>
        </article>
        <article class="concentration-feature space-y-3">
          <p class="font-mono text-[10px] uppercase tracking-wider text-neutral-500">02 / Stabilitas</p>
          <h3 class="text-xl text-white">Formulasi Tahan Keringat</h3>
          <p class="text-xs leading-relaxed text-neutral-400">Dirancang khusus untuk iklim tropis Indonesia yang lembap. Wangi tidak mudah berubah masam atau hilang saat tubuh Anda beraktivitas dan terkena suhu hangat.</p>
        </article>
        <article class="concentration-feature space-y-3">
          <p class="font-mono text-[10px] uppercase tracking-wider text-neutral-500">03 / Keamanan</p>
          <h3 class="text-xl text-white">Ramah Kain &amp; Baju Putih</h3>
          <p class="text-xs leading-relaxed text-neutral-400">Tanpa pewarna buatan sintetis yang pekat. Aman disemprotkan langsung pada pakaian kerja, kemeja putih, maupun kain hijab dari jarak 15 cm.</p>
        </article>
      </div>
    </section>

    <section id="reviews" class="py-16 px-4 max-w-6xl mx-auto">
      <div class="text-center space-y-3 mb-12">
        <h2 class="text-3xl font-bold">Apa Kata Mereka?</h2>
      </div>
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        ${appData.reviews.map(r => `
          <div class="glass-card flex h-full flex-col rounded-2xl border border-neutral-800 p-6">
            <div class="flex items-center justify-between">
              <span class="text-xs text-neutral-500 font-medium">${r.location}</span>
              <span class="text-xs tracking-widest text-amber-400" aria-label="${r.rating} dari 5 bintang">★★★★★</span>
            </div>
            <p class="mt-4 flex-1 text-xs leading-relaxed text-neutral-300 italic">"${r.text}"</p>
            <div class="mt-4 flex items-center justify-between gap-3 border-t border-neutral-800 pt-3">
              <span class="text-xs font-bold text-white">${r.name}</span>
              <span class="rounded-full bg-rose-500/10 px-2 py-1 text-[9px] text-rose-400">${r.product}</span>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <footer class="bg-neutral-950 border-t border-neutral-900 px-6 py-12 text-xs text-neutral-500">
      <div class="mx-auto max-w-6xl">
        <div class="max-w-lg space-y-4 text-left">
          <div class="space-y-1">
            <p class="font-serif text-2xl font-normal tracking-[0.24em] text-white">AQUORA</p>
            <p class="font-mono text-[9px] uppercase tracking-[0.18em] text-neutral-300">Extrait de Parfum <span aria-hidden="true">&bull;</span> Jakarta</p>
          </div>
          <p class="text-xs leading-relaxed text-neutral-300">Merek wewangian independen yang berfokus pada ketahanan aroma nyata di iklim tropis. Diformulasikan dengan konsentrasi minyak wangi murni untuk pengalaman beraroma yang tahan seharian.</p>
          <p class="font-mono text-[10px] leading-relaxed text-neutral-300">Garansi 100% Ganti Baru Jika Botol Pecah di Pengiriman</p>
          <nav class="social-links flex flex-wrap items-center gap-x-5 gap-y-3 text-neutral-300" aria-label="Sosial media Aquora">
            <a href="${appData.tiktokUrl}" target="_blank" rel="noopener noreferrer" class="social-link transition" aria-label="TikTok Aquora">
              <span class="social-icon social-icon--tiktok" aria-hidden="true">
                <svg viewBox="0 0 24 24" role="img">
                  <path d="M16.7 5.3c-.9-.6-1.5-1.6-1.6-2.7h-3v13.1a2.8 2.8 0 1 1-2.8-2.8c.3 0 .6.1.9.1V10a6.1 6.1 0 0 0-.9-.1 5.8 5.8 0 1 0 5.8 5.8V9.3a8 8 0 0 0 4.7 1.5V7.9a5 5 0 0 1-3.1-2.6Z" fill="currentColor"/>
                </svg>
              </span>
              <span>TikTok</span>
            </a>
            <a href="${appData.instagramUrl}" target="_blank" rel="noopener noreferrer" class="social-link transition" aria-label="Instagram Aquora">
              <span class="social-icon social-icon--instagram" aria-hidden="true">
                <svg viewBox="0 0 24 24" role="img">
                  <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/>
                  <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/>
                  <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor"/>
                </svg>
              </span>
              <span>Instagram</span>
            </a>
            <a href="https://wa.me/${appData.whatsappNumber}" target="_blank" rel="noopener noreferrer" class="social-link transition" aria-label="WhatsApp Aquora">
              <span class="social-icon social-icon--whatsapp" aria-hidden="true">
                <svg viewBox="0 0 24 24" role="img">
                  <path d="M20 11.7A8 8 0 0 1 8.2 18.5L4 19.7l1.3-4A8 8 0 1 1 20 11.7Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                  <path d="M8.8 7.7c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .5.4l.7 1.7c.1.3.1.5-.1.7l-.6.7c-.2.2-.3.4-.1.7.5 1 1.2 1.7 2.2 2.2.3.2.5.2.7-.1l.8-1c.2-.2.4-.3.7-.2l1.6.8c.3.1.5.2.5.4 0 .7-.3 1.5-.8 2-.5.5-1.2.8-2 .7-1.2-.1-2.7-.7-4.2-2.1-1.3-1.2-2.2-2.7-2.5-3.8-.3-1 0-1.7.5-2Z" fill="currentColor"/>
                </svg>
              </span>
              <span>WhatsApp</span>
            </a>
          </nav>
        </div>
        <p class="mt-8 border-t border-neutral-800 pt-4 text-[10px] text-neutral-500">© 2026 Aquora Parfum Indonesia. All Rights Reserved.</p>
      </div>
    </footer>

    <div class="md:hidden fixed bottom-0 left-0 right-0 glass-panel border-t border-neutral-800 p-3 z-50 flex items-center justify-around gap-2 bg-neutral-950/90 backdrop-blur-lg">
      <a href="https://wa.me/${appData.whatsappNumber}?text=Halo%20Admin,%20saya%20mau%20konsultasi%20parfum" target="_blank" class="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center space-x-1.5 shadow-lg">
        <i data-lucide="message-circle" class="w-4 h-4"></i>
        <span>Chat CS (WA)</span>
      </a>
      <a href="${appData.tiktokUrl}" target="_blank" class="flex-1 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center space-x-1.5 shadow-lg">
        <i data-lucide="shopping-bag" class="w-4 h-4"></i>
        <span>Beli di TikTok</span>
      </a>
    </div>
  `;

  createIcons({ icons: { Sparkles, ShoppingBag, MessageCircle, Star, ShieldCheck, Zap, Heart, Flame, Compass, ArrowRight, CheckCircle2, Sun, Moon } });

  const themeToggle = document.getElementById('theme-toggle');
  const updateThemeToggle = () => {
    const targetTheme = document.documentElement.dataset.theme === 'light' ? 'gelap' : 'terang';
    themeToggle.setAttribute('aria-label', `Aktifkan mode ${targetTheme}`);
    themeToggle.title = `Aktifkan mode ${targetTheme}`;
    themeToggle.setAttribute('aria-pressed', String(document.documentElement.dataset.theme === 'light'));
  };

  updateThemeToggle();
  themeToggle.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem('aquora-theme', nextTheme);
    updateThemeToggle();
  });
}

function renderQuizContent() {
  if (quizStep < questions.length) {
    const q = questions[quizStep];
    return `
      <div class="space-y-6">
        <div class="text-xs text-neutral-400">Pertanyaan ${quizStep + 1} dari ${questions.length}</div>
        <h3 class="text-lg font-bold text-white">${q.title}</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${q.options.map(opt => `
            <button onclick="handleQuizAnswer('${q.id}', '${opt.value}')" class="p-4 rounded-xl glass-panel hover:bg-rose-600/20 hover:border-rose-500 text-left text-xs font-medium text-neutral-200 transition border border-neutral-800">
              ${opt.label}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  } else {
    const moodCount = Object.values(userAnswers).reduce((acc, val) => {
      acc[val] = (acc[val] || 0) + 1;
      return acc;
    }, {});
    const bestMood = Object.keys(moodCount).reduce((a, b) => moodCount[a] > moodCount[b] ? a : b, 'girly');
    const recommended = appData.products.find(p => p.mood === bestMood) || appData.products[0];

    return `
      <div class="text-center space-y-6">
        <h3 class="text-2xl font-bold text-white">${recommended.name}</h3>
        <p class="text-neutral-400 text-xs">${recommended.description}</p>
        <button onclick="resetQuiz()" class="glass-panel text-neutral-300 text-xs font-bold py-2.5 px-5 rounded-xl">Ulangi Kuis</button>
      </div>
    `;
  }
}

window.toggleNotes = function(id) {
  const el = document.getElementById(`notes-${id}`);
  const icon = document.getElementById(`icon-${id}`);
  el.classList.toggle('hidden');
  icon.classList.toggle('rotate-90');
}

window.handleQuizAnswer = function(qId, val) {
  userAnswers[qId] = val;
  quizStep++;
  document.getElementById('quiz-container').innerHTML = renderQuizContent();
}

window.resetQuiz = function() {
  quizStep = 0;
  userAnswers = {};
  document.getElementById('quiz-container').innerHTML = renderQuizContent();
}

loadData();