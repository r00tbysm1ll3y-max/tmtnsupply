/* ==========================================================================
   TMTN Supply.co — main.js
   ========================================================================== */

/* ---------------------------------------------------------------------------
   KONFIGURASI
   --------------------------------------------------------------------------- */
// Admin WhatsApp per divisi — sumber: linktr.ee/TMTNSUPPLY
// Format internasional tanpa "+". Ubah di sini saja; semua tombol ikut.
const ADMINS = {
  cs1:    { name: 'CS 1 · Apparel',            number: '6281555991499', display: '0815-5599-1499' },
  cs2:    { name: 'CS 2 · Stiker & Cetak',     number: '6285707304997', display: '0857-0730-4997' },
  cs3:    { name: 'CS 3 · Kaos Polos & DTF',   number: '6285707304995', display: '0857-0730-4995' },
  aduan:  { name: 'Hotline Aduan',             number: '6285655872166', display: '0856-5587-2166' },
};
const CONFIG = { waNumber: ADMINS.cs1.number };

/* ---------------------------------------------------------------------------
   PRICELIST — sumber: highlight "Pricelist" Instagram @tmtnsupply.co
   Ubah angka di sini kalau pricelist berubah.
   --------------------------------------------------------------------------- */

// Jersey full printing: [1–12, 13–75, 76–200, 201–500, >500] per pcs
const JERSEY_TIERS = [
  { from: 1,   label: '1–12',    free: 0 },
  { from: 13,  label: '13–75',   free: 1 },
  { from: 76,  label: '76–200',  free: 3 },
  { from: 201, label: '201–500', free: 5 },
  { from: 501, label: '>500',    free: 7 },
];
const JERSEY_PRICES = {
  // model | bahan (std = Milano/Pique/Waffle, emb = Emboss) | kerah
  'pendek|std|ov':           [105000, 99000, 93000, 87000, 81000],
  'pendek|std|kancing':      [114000, 107000, 101000, 94500, 88000],
  'pendek|emb|ov':           [107000, 101000, 95000, 88500, 82500],
  'pendek|emb|kancing':      [115000, 109000, 102500, 96000, 89500],
  'panjang|std|ov':          [115500, 109000, 102500, 96000, 89500],
  'panjang|std|kancing':     [124500, 117500, 110500, 103000, 96000],
  'panjang|emb|ov':          [119000, 112500, 105500, 99000, 92000],
  'panjang|emb|kancing':     [128000, 120500, 113500, 106000, 99000],
  'setpendek|std|ov':        [152500, 144000, 135000, 126000, 117000],
  'setpendek|std|kancing':   [161000, 152000, 143000, 133500, 124500],
  'setpendek|emb|ov':        [154000, 145500, 136500, 128000, 119000],
  'setpendek|emb|kancing':   [163000, 153500, 144500, 135000, 126000],
  'setpanjang|std|ov':       [177000, 167000, 157000, 146500, 136500],
  'setpanjang|std|kancing':  [185500, 175000, 164500, 154000, 143500],
  'setpanjang|emb|ov':       [180500, 170000, 160000, 150000, null],
  'setpanjang|emb|kancing':  [189000, 178500, 167500, 157000, null],
};
const JERSEY_FABRIC_GROUP = { 'Dry-fit Milano': 'std', 'Dry-fit Pique': 'std', 'Dry-fit Waffle': 'std', 'Dry-fit Emboss (premium)': 'emb' };

const PRODUCTS = {
  jersey: {
    label: 'Jersey Full Printing', unit: 'pcs', min: 1,
    options: [
      { key: 'model', label: 'Model', choices: {
        'Atasan lengan pendek': 'pendek', 'Atasan lengan panjang': 'panjang',
        'Setelan lengan pendek (+ celana)': 'setpendek', 'Setelan lengan panjang (+ celana)': 'setpanjang' } },
      { key: 'bahan', label: 'Bahan', choices: JERSEY_FABRIC_GROUP },
      { key: 'kerah', label: 'Kerah', choices: { 'O-neck / V-neck': 'ov', 'Kerah kancing': 'kancing' } },
    ],
    tiers: JERSEY_TIERS,
    prices: (o) => JERSEY_PRICES[`${o.model}|${o.bahan}|${o.kerah}`],
    addons: [
      { label: 'Ukuran XXL ke atas', price: 10000 },
      { label: 'Model hoodie', price: 25000 },
      { label: 'Raglan pendek', price: 10000 },
      { label: 'Raglan 3/4', price: 15000 },
      { label: 'Raglan panjang', price: 20000 },
      { label: 'Model singlet', price: -5000 },
    ],
    info: 'Milano, Pique & Waffle harganya sama; Emboss kelas premium. Tersedia 17 model kerah — lihat di bagian Bahan.',
  },
  sablon: {
    label: 'Kaos Sablon Plastisol', unit: 'pcs', min: 12,
    options: [
      { key: 'bahan', label: 'Bahan', choices: { 'Cotton Combed 24s': 'c24', 'Cotton Combed 30s': 'c30' } },
    ],
    tiers: [
      { from: 12,  label: '≥12',  free: 0 },
      { from: 25,  label: '≥25',  free: 1 },
      { from: 101, label: '≥101', free: 3 },
      { from: 501, label: '>500', free: 5 },
    ],
    prices: (o) => ({ c24: [71500, 69000, 66000, 63500], c30: [69500, 60500, 58000, 56000] })[o.bahan],
    addons: [
      { label: 'Lengan panjang 3/4', price: 8000 },
      { label: 'Kaos oversize / boxy', price: 15000 },
      { label: 'Sablon glow in the dark', price: 10000 },
      { label: 'Kaos tanpa lengan', price: -10000 },
      { label: 'Rib', price: 3000 },
      { label: 'Manset', price: 5000 },
      { label: 'Kerah kancing', price: 10000 },
      { label: 'Kombinasi kain', price: 5000 },
      { label: 'Sablon beda nama (DTF)', price: 2000 },
      { label: 'Logo DTF di lengan (1 titik)', price: 2000 },
      { label: 'Kaos tunik', price: 10000 },
    ],
    info: 'Sablon depan area A5, belakang area A3, maksimal 1 warna. Sablon reflektif harga menyesuaikan.',
  },
  polo: {
    label: 'Polo Bordir', unit: 'pcs', min: 12,
    options: [{ key: 'bahan', label: 'Bahan', choices: { 'Lacos Cotton': 'lacos' } }],
    tiers: [{ from: 12, label: '12–75', free: 0 }, { from: 76, label: '>75', free: 0 }],
    prices: () => [75000, 70000],
    addons: [
      { label: 'Ukuran di atas L', price: 5000 },
      { label: 'Tambah 1 titik bordir', price: 10000 },
      { label: 'Lengan panjang', price: 10000 },
      { label: 'Lengan panjang rib', price: 13000 },
      { label: 'Lengan pendek manset', price: 14000 },
      { label: 'Kombinasi kain', price: 10000 },
      { label: 'Tambah saku', price: 5000 },
    ],
  },
  kemeja: {
    label: 'Kemeja Custom', unit: 'pcs', min: 12,
    options: [
      { key: 'bahan', label: 'Bahan', choices: { 'American Drill': 'ad', 'Nagata Drill': 'nd' } },
      { key: 'lengan', label: 'Lengan', choices: { 'Lengan pendek': 'p', 'Lengan panjang': 'l' } },
    ],
    tiers: [{ from: 12, label: '12–60', free: 0 }, { from: 61, label: '61–100', free: 0 }],
    prices: (o) => ({ 'ad|p': [108000, 103000], 'ad|l': [118000, 113000], 'nd|p': [123000, 118000], 'nd|l': [133000, 128000] })[`${o.bahan}|${o.lengan}`],
    addons: [
      { label: 'Ukuran di atas XL (per tingkat)', price: 5000 },
      { label: 'Kombinasi kain', price: 10000 },
      { label: 'Tambah saku', price: 5000 },
      { label: 'Saku kempol', price: 15000 },
      { label: 'Bordir 1 titik (maks. A4)', price: 10000 },
      { label: 'Bordir nama (1 titik)', price: 13000 },
    ],
    info: 'Harga kemeja polos + tambahan. Order di atas 100 pcs: harga spesial, tanya admin.',
  },
  jaket: {
    label: 'Jaket & Hoodie', unit: 'pcs', min: 1,
    options: [{ key: 'model', label: 'Model', choices: {
      'Hoodie Cotton Fleece (XS–XL)': 312000,
      'Sweater 280 gsm (XS–M)': 277500,
      'Sweater 280 gsm (L–XL)': 290000,
      'Jaket Baseball polosan': 180000,
      'Jaket Bomber Taslan, furing polos (Serena)': 150000,
      'Jaket Bomber polos, furing quilting': 170000,
      'Jaket Lotto': 337000,
      'Jaket Parasut printing': 330000,
      'Jaket Taslan printing': 314500,
    } }],
    tiers: [{ from: 1, label: 'Satuan', free: 0 }],
    prices: (o) => [o.model],
    addons: [
      { label: 'Ukuran L2', price: 15000 },
      { label: 'Ukuran L3', price: 30000 },
    ],
    info: 'Harga satuan sesuai pricelist. Untuk order partai besar, tanya admin.',
  },
  rompi: {
    label: 'Rompi Custom', unit: 'pcs', min: 1,
    options: [{ key: 'bahan', label: 'Bahan', choices: { 'America Drill': 245000, 'Nagata Drill': 275000 } }],
    tiers: [{ from: 1, label: 'Satuan', free: 0 }],
    prices: (o) => [o.bahan],
    addons: [],
  },
  polos: {
    label: 'Kaos Polos', unit: 'pcs', min: 1, admin: 'cs3',
    options: [],
    tiers: [{ from: 1, label: 'Mulai', free: 0 }],
    prices: () => [39000],
    addons: [],
    info: 'Kaos polos mulai 39K, dilayani CS 3. Untuk sablon DTF / cetak DTF, harga tergantung ukuran desain — tanya CS 3.',
  },
};
// Semua produk di atas dilayani CS 1, kecuali yang punya `admin` sendiri
Object.values(PRODUCTS).forEach((p) => { p.admin = p.admin || 'cs1'; });

const COLLARS = [
  'V Neck Jahit Tengah', 'V Neck Tumpuk', 'V Neck Variasi', 'Krah Kancing Printing', 'Polo Rib Variasi',
  'Krah Print Variasi Tumpuk', 'Krah Kancing Rib', 'V Neck Rata', 'O Neck Rib', 'O Neck Printing',
  'O Neck Printing Variasi', 'Krah Resleting', 'Krah Shanghai', 'Krah Shanghai Resleting',
  'Krah Shanghai Kancing', 'Krah Kupluk', 'Krah Kupluk Tali',
];

// Data portofolio — ganti `img` dengan path foto asli (opsional)
const PORTFOLIO = [
  { name: 'Drag Bike Team Kit',   cat: 'racing',    material: 'Dry-fit Emboss',     technique: 'Full printing',     qty: '— pcs', ar: '4/5' },
  { name: 'Futsal Club Home',     cat: 'futsal',    material: 'Dry-fit Milano',     technique: 'Full printing set', qty: '— set', ar: '1/1' },
  { name: 'Esports Pro Jersey',   cat: 'esports',   material: 'Dry-fit Pique',      technique: 'Full printing',     qty: '— pcs', ar: '3/4' },
  { name: 'Road Race Pit Crew',   cat: 'racing',    material: 'American Drill',     technique: 'Kemeja bordir',     qty: '— pcs', ar: '1/1' },
  { name: 'Komunitas Motor Tee',  cat: 'komunitas', material: 'Cotton Combed 24s',  technique: 'Sablon plastisol',  qty: '— pcs', ar: '4/5' },
  { name: 'Fun Run Event Tee',    cat: 'event',     material: 'Dry-fit Waffle',     technique: 'Full printing',     qty: '— pcs', ar: '3/4' },
  { name: 'Motocross Set',        cat: 'racing',    material: 'Dry-fit Emboss',     technique: 'Full printing set', qty: '— set', ar: '3/4' },
  { name: 'Football Academy Kit', cat: 'futsal',    material: 'Dry-fit Milano',     technique: 'Full printing set', qty: '— set', ar: '4/5' },
  { name: 'Esports Hoodie Drop',  cat: 'esports',   material: 'Cotton Fleece',      technique: 'Hoodie custom',     qty: '— pcs', ar: '1/1' },
  { name: 'Class Meeting Jersey', cat: 'event',     material: 'Dry-fit Milano',     technique: 'Full printing',     qty: '— pcs', ar: '1/1' },
  { name: 'Polo Komunitas',       cat: 'komunitas', material: 'Lacos Cotton',       technique: 'Polo bordir',       qty: '— pcs', ar: '4/5' },
  { name: 'Away Kit Season',      cat: 'futsal',    material: 'Dry-fit Emboss',     technique: 'Full printing',     qty: '— pcs', ar: '3/4' },
];
const CAT_LABEL = { racing: 'Racing', futsal: 'Futsal & Bola', esports: 'Esports', komunitas: 'Komunitas', event: 'Event' };

// Bahan — skor karakter adalah perkiraan umum; sesuaikan bila perlu
const FABRICS = [
  { key: 'milano', name: 'Milano', kicker: 'Dry-fit · Jersey', tex: ['60deg', '-60deg', '7px'],
    desc: 'Tekstur anyaman zig-zag halus yang khas jersey bola. Adem, cepat kering, dan warna printing tetap tajam.',
    meters: { 'Breathability': 4, 'Stretch': 3, 'Kelembutan': 4 }, use: ['Jersey bola & futsal', 'Jersey tim', 'Event'] },
  { key: 'pique', name: 'Pique', kicker: 'Dry-fit · Jersey', tex: ['45deg', '-45deg', '4px'],
    desc: 'Permukaan berpori rapat dengan tampilan bersih. Nyaman untuk dipakai seharian dan aktivitas ringan sampai intens.',
    meters: { 'Breathability': 4, 'Stretch': 3, 'Kelembutan': 4 }, use: ['Jersey harian', 'Esports', 'Komunitas'] },
  { key: 'waffle', name: 'Waffle', kicker: 'Dry-fit · Jersey', tex: ['0deg', '90deg', '6px'],
    desc: 'Pola kotak-kotak kecil seperti waffle yang membantu sirkulasi udara. Ringan untuk olahraga dengan intensitas tinggi.',
    meters: { 'Breathability': 5, 'Stretch': 3, 'Kelembutan': 3 }, use: ['Lari / fun run', 'Futsal', 'Jersey latihan'] },
  { key: 'emboss', name: 'Emboss', kicker: 'Dry-fit · Jersey premium', tex: ['30deg', '-70deg', '10px'],
    desc: 'Motif timbul yang memberi dimensi pada kain — pilihan premium untuk kit utama dan edisi spesial.',
    meters: { 'Breathability': 4, 'Stretch': 3, 'Kelembutan': 4 }, use: ['Racing team', 'Home kit', 'Edisi spesial'] },
  { key: 'cotton', name: 'Cotton Combed', kicker: 'Katun · 24s & 30s', tex: ['0deg', '0deg', '3px'],
    desc: 'Katun lembut yang menyerap keringat. 24s lebih tebal, 30s lebih ringan — basis terbaik untuk sablon plastisol.',
    meters: { 'Breathability': 4, 'Stretch': 2, 'Kelembutan': 5 }, use: ['Kaos sablon', 'Merchandise', 'Kaos komunitas'] },
  { key: 'lacos', name: 'Lacos Cotton', kicker: 'Polo · Bordir', tex: ['45deg', '-45deg', '3px'],
    desc: 'Rajutan lacoste berbahan katun, rapi dan berkelas. Pas untuk polo bordir seragam kantor dan instansi.',
    meters: { 'Breathability': 4, 'Stretch': 2, 'Kelembutan': 4 }, use: ['Polo bordir', 'Seragam kantor', 'Instansi'] },
  { key: 'drill', name: 'Drill', kicker: 'American Drill & Nagata Drill', tex: ['-60deg', '-60deg', '4px'],
    desc: 'Kain twill tebal dan kokoh. Nagata Drill lebih padat dan premium. Pilihan utama kemeja PDL dan rompi.',
    meters: { 'Breathability': 3, 'Stretch': 1, 'Kelembutan': 3 }, use: ['Kemeja custom', 'Rompi', 'Seragam lapangan'] },
];

// Size chart resmi (cm): [ukuran, panjang, lebar, keterangan]
const SIZES = {
  dewasa: [['XS', 68, 46], ['S', 69, 48], ['M', 71, 51], ['L', 73, 53], ['XL', 75, 55], ['XXL', 77, 57], ['XXXL', 79, 59]],
  anak: [['XS', 40, 31, '1–2 tahun'], ['S', 46, 35, '3–4 tahun'], ['M', 49, 37, '5–6 tahun'], ['L', 51, 39, '7–8 tahun'], ['XL', 54, 41, '9–10 tahun'], ['XXL', 56, 43, '11–12 tahun']],
};

/* ---------------------------------------------------------------------------
   Helpers
   --------------------------------------------------------------------------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const rupiah = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID');
const shortK = (n) => (n / 1000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + 'K';
const waLink = (msg, number = CONFIG.waNumber) => `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;

/* ---------------------------------------------------------------------------
   WhatsApp links
   --------------------------------------------------------------------------- */
// data-wa="pesan" + data-admin="cs1|cs2|cs3|aduan" (default cs1)
$$('[data-wa]').forEach((a) => {
  a.href = waLink(a.dataset.wa, ADMINS[a.dataset.admin || 'cs1'].number);
  a.target = '_blank';
  a.rel = 'noopener';
});
// Nomor tampil di halaman
$$('[data-admin-number]').forEach((el) => { el.textContent = ADMINS[el.dataset.adminNumber].display; });

// Tombol umum (navbar, hero, CTA, tombol melayang) → pilih admin dulu
const picker = $('#wa-picker');
$$('[data-wa-pick]').forEach((btn) => btn.addEventListener('click', (e) => {
  e.preventDefault();
  if (!menu.hidden) setMenu(false);
  picker.showModal();
}));
$('#wa-picker-close').addEventListener('click', () => picker.close());
picker.addEventListener('click', (e) => { if (e.target === picker) picker.close(); });
$$('a', picker).forEach((a) => a.addEventListener('click', () => picker.close()));

/* ---------------------------------------------------------------------------
   Navbar
   --------------------------------------------------------------------------- */
const nav = $('#nav');
const waFloat = $('.wa-float');
const onScroll = () => {
  const y = window.scrollY;
  nav.classList.toggle('is-scrolled', y > 24);
  waFloat.classList.toggle('is-visible', y > window.innerHeight * 0.8);
};
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

const toggle = $('.nav__toggle');
const menu = $('#mobile-menu');
const setMenu = (open) => {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  menu.hidden = !open;
  document.body.style.overflow = open ? 'hidden' : '';
  document.body.classList.toggle('menu-open', open);
  if (open) nav.classList.add('is-scrolled'); else onScroll();
};
toggle.addEventListener('click', () => setMenu(menu.hidden));
$$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });

const navLinks = $$('.nav__links a');
const sectionObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    navLinks.forEach((l) => l.classList.toggle('is-current', l.getAttribute('href') === '#' + en.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
['layanan', 'portofolio', 'harga', 'cara-order', 'bahan', 'faq', 'kontak'].forEach((id) => { const s = document.getElementById(id); if (s) sectionObs.observe(s); });

/* ---------------------------------------------------------------------------
   Reveal on scroll
   --------------------------------------------------------------------------- */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); revealObs.unobserve(en.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal, #steps').forEach((el) => revealObs.observe(el));

/* ---------------------------------------------------------------------------
   Magnetic CTA
   --------------------------------------------------------------------------- */
if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
  $$('.magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      btn.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.translate = '0 0'; });
  });
}

/* ---------------------------------------------------------------------------
   Portfolio (filter + lightbox)
   --------------------------------------------------------------------------- */
const masonry = $('#masonry');
let visible = PORTFOLIO.map((_, i) => i);
const tileMedia = (p) => p.img
  ? `<img src="${p.img}" alt="${p.name}" loading="lazy">`
  : `<div class="ph" data-label="FOTO — ${p.name}"></div>`;

function renderPortfolio(filter) {
  visible = PORTFOLIO.map((p, i) => (filter === 'all' || p.cat === filter ? i : -1)).filter((i) => i > -1);
  masonry.innerHTML = visible.map((i, n) => {
    const p = PORTFOLIO[i];
    return `<button class="tile" data-i="${i}" style="animation-delay:${reduceMotion ? 0 : n * 40}ms" aria-label="Lihat detail ${p.name}">
      <figure class="media" style="--ar:${p.ar}">${tileMedia(p)}</figure>
      <span class="tile__info">
        <span><span class="tile__name">${p.name}</span><span class="mono tile__cat" style="display:block">${CAT_LABEL[p.cat]} · ${p.technique}</span></span>
        <span class="tile__plus" aria-hidden="true">+</span>
      </span>
    </button>`;
  }).join('');
}
renderPortfolio('all');

$$('.filter').forEach((btn) => btn.addEventListener('click', () => {
  $$('.filter').forEach((b) => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-selected', String(b === btn)); });
  renderPortfolio(btn.dataset.filter);
}));

const lb = $('#lightbox');
let lbPos = 0;
function showLightbox(pos) {
  lbPos = (pos + visible.length) % visible.length;
  const p = PORTFOLIO[visible[lbPos]];
  $('.lightbox__media', lb).innerHTML = p.img ? `<img src="${p.img}" alt="${p.name}">` : `<div class="ph" data-label="FOTO — ${p.name}"></div>`;
  $('#lb-cat').textContent = CAT_LABEL[p.cat];
  $('#lb-title').textContent = p.name;
  $('#lb-material').textContent = p.material;
  $('#lb-technique').textContent = p.technique;
  $('#lb-qty').textContent = p.qty;
  $('#lb-count').textContent = `${String(lbPos + 1).padStart(2, '0')} / ${String(visible.length).padStart(2, '0')}`;
  const cta = $('#lb-cta');
  cta.href = waLink(`Halo TMTN Supply.co, saya lihat portofolio "${p.name}" (${p.technique}, bahan ${p.material}). Saya mau dibuatkan yang serupa.`, ADMINS[p.admin || 'cs1'].number);
  cta.target = '_blank'; cta.rel = 'noopener';
  if (!lb.open) lb.showModal();
}
masonry.addEventListener('click', (e) => {
  const t = e.target.closest('.tile');
  if (t) showLightbox(visible.indexOf(Number(t.dataset.i)));
});
$('#lb-close').addEventListener('click', () => lb.close());
$('#lb-prev').addEventListener('click', () => showLightbox(lbPos - 1));
$('#lb-next').addEventListener('click', () => showLightbox(lbPos + 1));
lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
lb.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') showLightbox(lbPos - 1);
  if (e.key === 'ArrowRight') showLightbox(lbPos + 1);
});

/* ---------------------------------------------------------------------------
   Kalkulator harga
   --------------------------------------------------------------------------- */
const f = {
  form: $('#calc'), product: $('#c-product'), options: $('#c-options'), info: $('#c-info'),
  qty: $('#c-qty'), qtyNum: $('#c-qty-num'), unit: $('#c-unit'), addons: $('#c-addons'), addonsWrap: $('#c-addons-wrap'),
  minNote: $('#c-min-note'), total: $('#c-range'), per: $('#c-per'), bonus: $('#c-bonus'), tiers: $('#c-tiers'), tierNote: $('#c-tiernote'),
};

f.product.innerHTML = Object.entries(PRODUCTS).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('');

function onProductChange() {
  const p = PRODUCTS[f.product.value];
  f.options.innerHTML = p.options.map((o, i) => `
    <div class="field">
      <label class="mono" for="c-opt-${o.key}">0${i + 2} · ${o.label}</label>
      <div class="select"><select id="c-opt-${o.key}" data-key="${o.key}"${Object.keys(o.choices).length < 2 ? ' disabled' : ''}>
        ${Object.keys(o.choices).map((c) => `<option>${c}</option>`).join('')}
      </select></div>
    </div>`).join('');
  const n = p.options.length + 2;
  $$('.js-step', f.form).forEach((el, i) => { el.textContent = String(n + i).padStart(2, '0'); });

  f.info.hidden = !p.info;
  f.info.textContent = p.info || '';
  f.unit.textContent = p.unit;
  f.addonsWrap.hidden = p.addons.length === 0;
  f.addons.innerHTML = p.addons.map((a, i) => `
    <div class="addon">
      <input type="checkbox" id="a-${i}" value="${i}">
      <label for="a-${i}"><b>${a.label}</b><small>${a.price < 0 ? '−' : '+'}${rupiah(Math.abs(a.price))}/pcs</small></label>
    </div>`).join('');
  if (+f.qtyNum.value < p.min) setQty(p.min);
  update();
}

function readOptions(p) {
  const o = {};
  p.options.forEach((opt) => { o[opt.key] = opt.choices[$(`#c-opt-${opt.key}`).value]; });
  return o;
}

function calc() {
  const p = PRODUCTS[f.product.value];
  const qty = Math.max(1, Math.min(1000, parseInt(f.qtyNum.value, 10) || 1));
  const prices = p.prices(readOptions(p));
  let idx = 0;
  p.tiers.forEach((t, i) => { if (qty >= t.from) idx = i; });
  // tier tanpa harga (mis. >500 untuk setelan panjang emboss) → pakai tier sebelumnya
  let pi = idx; while (pi > 0 && prices[pi] == null) pi--;
  const addons = $$('input:checked', f.addons).map((cb) => p.addons[+cb.value]);
  const unit = prices[pi] + addons.reduce((s, a) => s + a.price, 0);
  return { p, qty, prices, idx, unit, total: unit * qty, free: p.tiers[idx].free, addons, fallback: pi !== idx };
}

function update() {
  const r = calc();
  f.total.innerHTML = `<span class="nw">${rupiah(r.total)}</span>`;
  f.per.textContent = `${rupiah(r.unit)} / ${r.p.unit} × ${r.qty} ${r.p.unit}`;
  f.bonus.hidden = !r.free;
  f.bonus.innerHTML = `<span>+ Bonus ${r.free} pcs gratis</span>`;

  f.tiers.innerHTML = r.p.tiers.map((t, i) => `
    <li class="tier${i === r.idx ? ' is-active' : ''}">
      <b>${r.prices[i] != null ? shortK(r.prices[i]) : '—'}</b><span>${t.label}</span>${t.free ? `<em>+${t.free} free</em>` : ''}
    </li>`).join('');

  const next = r.p.tiers[r.idx + 1];
  if (r.fallback) {
    f.tierNote.innerHTML = 'Harga untuk jumlah ini <strong>tanya admin</strong> — sementara dihitung pakai tier sebelumnya.';
  } else if (next && r.prices[r.idx + 1] != null) {
    const save = r.prices[r.idx] - r.prices[r.idx + 1];
    f.tierNote.innerHTML = `Tambah <strong>${next.from - r.qty} ${r.p.unit}</strong> lagi → hemat <strong>${rupiah(save)}/pcs</strong>${next.free ? ` + bonus <strong>${next.free} pcs</strong>` : ''}.`;
  } else {
    f.tierNote.innerHTML = r.p.tiers.length > 1 ? 'Kamu sudah dapat <strong>harga terbaik</strong> di pricelist.' : '';
  }

  const adm = ADMINS[r.p.admin];
  $('#c-admin').textContent = `Dilayani ${adm.name} · ${adm.display}`;
  f.minNote.hidden = r.qty >= r.p.min;
  f.minNote.textContent = `Minimal order ${r.p.label} ${r.p.min} ${r.p.unit}.`;
  f.qty.style.setProperty('--p', `${((r.qty - 1) / 999) * 100}%`);
}

function setQty(v) { f.qty.value = v; f.qtyNum.value = v; }

f.product.addEventListener('change', onProductChange);
f.options.addEventListener('change', update);
f.addons.addEventListener('change', update);
f.qty.addEventListener('input', () => { f.qtyNum.value = f.qty.value; update(); });
f.qtyNum.addEventListener('input', () => {
  f.qty.value = Math.max(1, Math.min(1000, parseInt(f.qtyNum.value, 10) || 1)); update();
});
f.qtyNum.addEventListener('blur', () => { f.qtyNum.value = f.qty.value; });

f.form.addEventListener('submit', (e) => {
  e.preventDefault();
  const r = calc();
  const opts = r.p.options.map((o) => `• ${o.label}: ${$(`#c-opt-${o.key}`).value}`);
  const msg = [
    'Halo TMTN Supply.co, saya mau order / konsultasi:',
    '',
    `• Produk: ${r.p.label}`,
    ...opts,
    `• Jumlah: ${r.qty} ${r.p.unit}${r.free ? ` (+ bonus ${r.free} pcs)` : ''}`,
    `• Tambahan: ${r.addons.length ? r.addons.map((a) => a.label).join(', ') : '-'}`,
    `• Estimasi web: ${rupiah(r.unit)}/${r.p.unit} — total ${rupiah(r.total)}`,
    '',
    'Mohon info harga final & jadwal produksinya. Terima kasih!',
  ].join('\n');
  window.open(waLink(msg, ADMINS[r.p.admin].number), '_blank', 'noopener');
});

// Kartu layanan → pilih produk di kalkulator
$$('[data-product]').forEach((a) => a.addEventListener('click', () => {
  f.product.value = a.dataset.product;
  onProductChange();
}));

onProductChange();

/* ---------------------------------------------------------------------------
   Bahan tabs
   --------------------------------------------------------------------------- */
const fabTabs = $('#fabric-tabs');
fabTabs.innerHTML = FABRICS.map((fb, i) =>
  `<button class="fab-tab" role="tab" id="fab-${fb.key}" aria-controls="fabric-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${fb.name}</button>`
).join('');

function showFabric(i, focus) {
  const fb = FABRICS[i];
  $$('.fab-tab', fabTabs).forEach((t, n) => { t.setAttribute('aria-selected', String(n === i)); t.tabIndex = n === i ? 0 : -1; });
  if (focus) $$('.fab-tab', fabTabs)[i].focus();
  $('#fabric-panel').setAttribute('aria-labelledby', `fab-${fb.key}`);
  const media = $('#fabric-media');
  media.style.setProperty('--tex-a', fb.tex[0]);
  media.style.setProperty('--tex-b', fb.tex[1]);
  media.style.setProperty('--tex-s', fb.tex[2]);
  media.dataset.label = `FOTO CLOSE-UP — Tekstur ${fb.name}`;
  $('#fabric-kicker').textContent = fb.kicker;
  $('#fabric-name').textContent = fb.name;
  $('#fabric-desc').textContent = fb.desc;
  $('#fabric-meters').innerHTML = Object.entries(fb.meters).map(([k, v]) =>
    `<div class="meter"><dt class="mono">${k}</dt><dd aria-label="${v} dari 5">${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= v ? 'on' : ''}"></i>`).join('')}</dd><b>${v}/5</b></div>`
  ).join('');
  $('#fabric-use').innerHTML = fb.use.map((u) => `<li>${u}</li>`).join('');
  const body = $('.fabrics__body');
  body.classList.remove('is-swapping'); void body.offsetWidth; body.classList.add('is-swapping');
}
$$('.fab-tab', fabTabs).forEach((t, i) => t.addEventListener('click', () => showFabric(i)));
fabTabs.addEventListener('keydown', (e) => {
  const cur = $$('.fab-tab', fabTabs).findIndex((t) => t.getAttribute('aria-selected') === 'true');
  if (e.key === 'ArrowRight') showFabric((cur + 1) % FABRICS.length, true);
  if (e.key === 'ArrowLeft') showFabric((cur - 1 + FABRICS.length) % FABRICS.length, true);
});
showFabric(0);

$('#collar-list').innerHTML = COLLARS.map((c) => `<li>${c}</li>`).join('');

/* ---------------------------------------------------------------------------
   Size chart
   --------------------------------------------------------------------------- */
function renderSizes(kind) {
  $('#size-table tbody').innerHTML = SIZES[kind].map(([s, pj, lb, note]) =>
    `<tr><td>${s}${note ? `<small>${note}</small>` : ''}</td><td>${pj}</td><td>${lb}</td></tr>`).join('');
}
$$('.seg__btn').forEach((b) => b.addEventListener('click', () => {
  $$('.seg__btn').forEach((x) => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-selected', String(x === b)); });
  renderSizes(b.dataset.size);
}));
renderSizes('dewasa');

/* ---------------------------------------------------------------------------
   Misc
   --------------------------------------------------------------------------- */
$('#year').textContent = new Date().getFullYear();
