const firebaseConfig = {
  apiKey: "AIzaSyDrpQJIzhcY3R495k9TgmbbLeOvDt9SZio",
  authDomain: "ozuka-fe.firebaseapp.com",
  databaseURL: "https://ozuka-fe-default-rtdb.firebaseio.com",
  projectId: "ozuka-fe",
  storageBucket: "ozuka-fe.firebasestorage.app",
  messagingSenderId: "199268087560",
  appId: "1:199268087560:web:b2fc733d0fbc59a51bdebd"
};
let db = null;
if (window.firebase && typeof firebase.initializeApp === 'function') {
  try {
    if (!firebase.apps || !firebase.apps.length) firebase.initializeApp(firebaseConfig);
    db = firebase.database();
  } catch (error) {
    console.warn('Firebase tidak tersedia; menu tetap ditampilkan dari data lokal.', error);
  }
}

const NO_WA = "6288809391903";
let IS_ADMIN = new URLSearchParams(window.location.search).has('oz-adm');
document.body.classList.toggle('admin-mode', IS_ADMIN);
const IMG_MIE = "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=300";
const IMG_NASI = "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=300";
const IMG_AYAM = "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=300";
const IMG_SNACK = "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300";
const IMG_WINGS = "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=300";
const IMG_KOPI = "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=300";

let menus = [
  // --- MINUMAN BARU OZUKA-FE ---
  { id: 80, kat: "Minuman", nama: "Thai Tea Milkshake", desc: "Thai Tea creamy + milkshake lembut", harga: 12000, img: "https://images.unsplash.com/photo-1553787499-6f9133860278?w=300" },
  { id: 81, kat: "Minuman", nama: "Green Tea Milkshake", desc: "Green tea + susu creamy", harga: 12000, img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=300" },
  { id: 82, kat: "Minuman", nama: "Choco Oreo Milkshake", desc: "Coklat + Oreo diblender halus", harga: 12000, img: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=300" },
  { id: 83, kat: "Minuman", nama: "Strawberry Shake", desc: "Strawberry segar + susu", harga: 12000, img: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=300" },
  { id: 84, kat: "Minuman", nama: "Americano (Hot)", desc: "Hot Americano, bold & pahit nikmat", harga: 15000, img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300" },
  { id: 85, kat: "Minuman", nama: "Cappuccino (Hot)", desc: "Hot Cappuccino + foam lembut", harga: 18000, img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=300" },
  { id: 86, kat: "Minuman", nama: "Coffee Latte (Hot)", desc: "Hot Coffee Latte creamy", harga: 18000, img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=300" },
  { id: 87, kat: "Minuman", nama: "Americano (Ice)", desc: "Ice Americano seger banget", harga: 17000, img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=300" },
  { id: 88, kat: "Minuman", nama: "Cappuccino (Ice)", desc: "Ice Cappuccino dingin creamy", harga: 20000, img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=300" },
  { id: 89, kat: "Minuman", nama: "Coffee Latte (Ice)", desc: "Ice Coffee Latte dingin creamy", harga: 20000, img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=300" },
  { id: 90, kat: "Minuman", nama: "Local Coffee (Ice)", desc: "Kopi lokal khas Ozuka", harga: 20000, img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300" },
  { id: 91, kat: "Minuman", nama: "De'Local Coffee (Ice)", desc: "De'Local Coffee spesial Ozuka", harga: 20000, img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300" },
  { id: 92, kat: "Minuman", nama: "Teh Tawar (Hot/Ice)", desc: "Teh tawar panas / dingin", harga: 3000, img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=300" },
  { id: 93, kat: "Minuman", nama: "Teh Manis (Hot/Ice)", desc: "Teh manis panas / dingin", harga: 5000, img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=300" },
  { id: 94, kat: "Minuman", nama: "Ice Lemon Tea", desc: "Teh + lemon seger", harga: 8000, img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300" },
  { id: 95, kat: "Minuman", nama: "Lemon Squash", desc: "Lemon squash asam manis seger", harga: 12000, img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300" },
  { id: 96, kat: "Minuman", nama: "Ice Lychee Tea", desc: "Teh + leci manis seger", harga: 20000, img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300" },
  { id: 97, kat: "Minuman", nama: "Soda Susu", desc: "Soda + susu creamy", harga: 17000, img: "https://images.unsplash.com/photo-1553787499-6f9133860278?w=300" },
  { id: 98, kat: "Minuman", nama: "Ice Cool Ala Ozuka", desc: "Ice Cool spesial racikan Ozuka", harga: 25000, img: "https://images.unsplash.com/photo-1553787499-6f9133860278?w=300" },
  { id: 99, kat: "Minuman", nama: "Mojito Mint", desc: "Mojito mint seger banget", harga: 20000, img: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=300" },
  { id: 100, kat: "Minuman", nama: "Blue Boop", desc: "Minuman biru lucu + seger", harga: 15000, img: "https://images.unsplash.com/photo-1553787499-6f9133860278?w=300" },
  { id: 101, kat: "Minuman", nama: "Juice Melon", desc: "Jus melon segar", harga: 15000, img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300" },
  { id: 102, kat: "Minuman", nama: "Juice Mangga", desc: "Jus mangga manis", harga: 15000, img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300" },
  { id: 103, kat: "Minuman", nama: "Juice Jeruk", desc: "Jus jeruk peras segar", harga: 15000, img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300" },
  { id: 104, kat: "Minuman", nama: "Juice Strawberry", desc: "Jus strawberry asam manis", harga: 15000, img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300" },
  { id: 105, kat: "Minuman", nama: "Juice Buah Naga", desc: "Jus buah naga segar", harga: 15000, img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300" },
  { id: 106, kat: "Minuman", nama: "Juice Jambu", desc: "Jus jambu segar", harga: 15000, img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300" },
  { id: 11, kat: "Makanan", nama: "Aneka Indomie", desc: "Indomie favorit kamu", harga: 7000, img: IMG_MIE },
  { id: 12, kat: "Makanan", nama: "Aneka Indomie + Telur", desc: "Indomie + telur", harga: 10000, img: IMG_MIE },
  { id: 13, kat: "Makanan", nama: "Bakmi Ayam Jamur", desc: "Bakmi ayam jamur spesial", harga: 17000, img: IMG_MIE },
  { id: 14, kat: "Makanan", nama: "Bakmi Chilli Oil", desc: "Pedas gurih chilli oil", harga: 19000, img: "bakmi-chilli-oil.jpg" },
  { id: 15, kat: "Makanan", nama: "Bakmi Ayam Charsiu", desc: "Ayam charsiu manis gurih", harga: 21000, img: "bakmi-ayam-charsiu.jpg" },
  { id: 16, kat: "Makanan", nama: "Katsumie", desc: "Mie + katsu renyah", harga: 17000, img: IMG_MIE },
  { id: 17, kat: "Makanan", nama: "Indomie Gassin", desc: "Indomie pedas gassin", harga: 17000, img: IMG_MIE },
  { id: 18, kat: "Makanan", nama: "Mie Cobek", desc: "Mie cobek khas Ozuka", harga: 19000, img: IMG_MIE },
  { id: 19, kat: "Makanan", nama: "Mie Tomyam Ozuka", desc: "Tomyam asam pedas segar", harga: 21000, img: IMG_MIE },
  { id: 20, kat: "Makanan", nama: "Lomie Ayam Baso", desc: "Lomie kental + ayam baso", harga: 25000, img: IMG_MIE },
  { id: 21, kat: "Makanan", nama: "Nasi Telur Kecap Ebi", desc: "Nasi + telur kecap ebi", harga: 17000, img: "nasi-telur-kecap-ebi.jpg" },
  { id: 22, kat: "Makanan", nama: "Nasi Goreng Kecombrang", desc: "Wangi kecombrang", harga: 21000, img: "nasi-goreng-kecombrang.jpg" },
  { id: 23, kat: "Makanan", nama: "Nasi Goreng Kampung ala Ozuka", desc: "Kampung style Ozuka", harga: 21000, img: IMG_NASI },
  { id: 24, kat: "Makanan", nama: "Nasi Goreng Cabe Ijo", desc: "Pedas cabe ijo", harga: 21000, img: "nasi-goreng-cabe-ijo.jpg" },
  { id: 25, kat: "Makanan", nama: "Nasi Goreng Kunci", desc: "Nasi goreng kunci", harga: 21000, img: "nasi-goreng-kunci.jpg" },
  { id: 26, kat: "Makanan", nama: "Nasgoryap", desc: "Nasgor spesial Ozuka", harga: 25000, img: IMG_NASI },
  { id: 27, kat: "Makanan", nama: "Nasi Goreng Seafood", desc: "Seafood melimpah", harga: 25000, img: IMG_NASI },
  { id: 28, kat: "Makanan", nama: "Nasi Goreng Ayam Bbq", desc: "Ayam BBQ smokey", harga: 25000, img: IMG_NASI },
  { id: 29, kat: "Makanan", nama: "Nasi Capcay", desc: "Capcay segar + nasi", harga: 23000, img: IMG_NASI },
  { id: 30, kat: "Makanan", nama: "Nasi Sapo Tahu", desc: "Sapo tahu hangat", harga: 23000, img: IMG_NASI },
  { id: 31, kat: "Makanan", nama: "Nasi Soto Betawi Ayam", desc: "Soto betawi gurih", harga: 23000, img: "nasi-soto-ayam-betawi.jpg" },
  { id: 32, kat: "Makanan", nama: "Nasi Ayam Geprek", desc: "Ayam geprek pedas", harga: 20000, img: IMG_AYAM },
  { id: 33, kat: "Makanan", nama: "Nasi Ayam Goreng Bawang Putih", desc: "Wangi bawang putih", harga: 22000, img: IMG_AYAM },
  { id: 34, kat: "Makanan", nama: "Paket Ayam Kampung Goreng", desc: "Ayam kampung goreng + nasi", harga: 27000, img: IMG_AYAM },
  { id: 35, kat: "Makanan", nama: "Paket Ayam Kampung Bakar", desc: "Ayam kampung bakar + nasi", harga: 30000, img: IMG_AYAM },
  { id: 36, kat: "Makanan", nama: "Paket Gepuk Komplit", desc: "Gepuk komplit + nasi", harga: 32500, img: IMG_AYAM },
  { id: 37, kat: "Makanan", nama: "Ayam Lada Garam + Nasi", desc: "Ayam lada garam", harga: 25000, img: IMG_AYAM },
  { id: 38, kat: "Makanan", nama: "Cumi / Udang Lada Garam + Nasi", desc: "Cumi / udang lada garam", harga: 30000, img: IMG_NASI },
  { id: 39, kat: "Makanan", nama: "Benki Rice Bowl", desc: "Rice bowl Benki", harga: 25000, img: IMG_NASI },
  { id: 40, kat: "Makanan", nama: "Chicken Rice Bowl", desc: "Rice bowl ayam", harga: 20000, img: IMG_NASI },
  { id: 41, kat: "Makanan", nama: "Oyakodon", desc: "Oyakodon khas Jepang", harga: 25000, img: IMG_NASI },
  { id: 42, kat: "Makanan", nama: "Chicken Katsu + Nasi", desc: "Katsu renyah + nasi", harga: 20000, img: IMG_AYAM },
  { id: 43, kat: "Makanan", nama: "Chicken Teriyaki + Nasi", desc: "Teriyaki manis gurih", harga: 23000, img: IMG_AYAM },
  { id: 44, kat: "Makanan", nama: "Beef Teriyaki + Nasi", desc: "Beef teriyaki + nasi", harga: 27000, img: IMG_AYAM },
  { id: 51, kat: "Cemilan", nama: "Baso Goreng", desc: "Baso goreng renyah", harga: 15000, img: IMG_SNACK },
  { id: 52, kat: "Cemilan", nama: "Pangsit Chilli Oil", desc: "Pangsit pedas chilli oil", harga: 17000, img: IMG_SNACK },
  { id: 53, kat: "Cemilan", nama: "Toppoki", desc: "Toppoki pedas manis Korea", harga: 17000, img: IMG_SNACK },
  { id: 54, kat: "Cemilan", nama: "Chicken Potato with Ozuka Sauce", desc: "Ayam + kentang saus Ozuka", harga: 20000, img: IMG_SNACK },
  { id: 55, kat: "Cemilan", nama: "Sweet Fried Wings", desc: "Sayap goreng manis", harga: 17500, img: IMG_WINGS },
  { id: 56, kat: "Cemilan", nama: "Korean Spicy Wings", desc: "Sayap pedas Korea", harga: 20000, img: IMG_WINGS },
  { id: 57, kat: "Cemilan", nama: "Flying Chicken", desc: "Flying chicken crispy", harga: 20000, img: IMG_WINGS },
  { id: 58, kat: "Cemilan", nama: "Fish & Chips", desc: "Ikan goreng + kentang", harga: 25000, img: IMG_SNACK },
  { id: 59, kat: "Cemilan", nama: "Chicken Korean Mozarella", desc: "Ayam Korea + mozarella lumer", harga: 30000, img: IMG_WINGS },
  { id: 60, kat: "Cemilan", nama: "BBQ Sausage Mozarella", desc: "Sosis BBQ + mozarella", harga: 30000, img: IMG_SNACK },
  { id: 61, kat: "Cemilan", nama: "Mix Platter", desc: "Platter campur buat rame-rame", harga: 40000, img: IMG_SNACK },
  { id: 62, kat: "Cemilan", nama: "Pisang Goreng Gula / Keju", desc: "Pisang goreng gula / keju", harga: 12500, img: IMG_SNACK },
  { id: 63, kat: "Cemilan", nama: "Singkong Goreng Keju", desc: "Singkong keju gurih", harga: 12500, img: IMG_SNACK },
  { id: 64, kat: "Cemilan", nama: "U Bee Stick Goreng", desc: "U Bee stick goreng", harga: 12500, img: "ubee-stick.jpg" },
  { id: 65, kat: "Cemilan", nama: "Enoki Goreng Krispi", desc: "Enoki krispi", harga: 12500, img: IMG_SNACK },
  { id: 66, kat: "Cemilan", nama: "Sosis Bakar", desc: "Sosis bakar", harga: 12000, img: IMG_SNACK },
  { id: 67, kat: "Cemilan", nama: "French Fries", desc: "Kentang goreng + saus", harga: 12500, img: IMG_SNACK },
  { id: 68, kat: "Cemilan", nama: "Kentang Sosis", desc: "Kentang + sosis", harga: 20000, img: IMG_SNACK },
  { id: 69, kat: "Cemilan", nama: "Pangsit Kuah per Porsi", desc: "Pangsit kuah hangat", harga: 15000, img: IMG_SNACK },
  { id: 70, kat: "Cemilan", nama: "Yam Pangsit per Porsi", desc: "Yam pangsit", harga: 15000, img: IMG_SNACK },
  // --- LAIN LAIN ---
  { id: 120, kat: "Lain Lain", nama: "Chicken Steak", desc: "Chicken steak juicy + saus", harga: 35000, img: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=300" },
  { id: 121, kat: "Lain Lain", nama: "Beef Steak", desc: "Beef steak premium + saus", harga: 50000, stok: 2, img: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=300" },
  { id: 122, kat: "Lain Lain", nama: "Nasi Putih", desc: "Nasi putih hangat", harga: 5000, img: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=300" },
  { id: 123, kat: "Lain Lain", nama: "Nasi Daun Jeruk", desc: "Nasi wangi daun jeruk", harga: 7000, img: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=300" },
  { id: 124, kat: "Lain Lain", nama: "Telur", desc: "Telur tambahan", harga: 5000, img: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=300" },
  { id: 125, kat: "Lain Lain", nama: "Mozarella", desc: "Mozarella lumer tambahan", harga: 11000, img: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=300" },
  { id: 126, kat: "Lain Lain", nama: "Baso per 2 pcs", desc: "Baso tambahan 2 pcs", harga: 6000, img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300" },
  { id: 127, kat: "Lain Lain", nama: "Pangsit per 2 pcs", desc: "Pangsit tambahan 2 pcs", harga: 6000, img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300" },
  { id: 128, kat: "Lain Lain", nama: "Ayam Charsiu per porsi", desc: "Ayam charsiu tambahan 1 porsi", harga: 10000, img: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=300" },
];

// Foto lokal diprioritaskan agar URL lama di Firebase tidak menimpa foto baru.
const FOTO_MENU_LOKAL = {
  14: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/bakmi-chilli-oil.jpg",
  15: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/bakmi-ayam-charsiu.jpg",
  19: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/mie-tomyam.jpg",
  21: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/nasi-telur-kecap-ebi.jpg",
  22: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/nasi-goreng-kecombrang.jpg",
  24: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/nasi-goreng-cabe-ijo.jpg",
  25: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/nasi-goreng-kunci.jpg",
  31: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/nasi-soto-ayam-betawi.jpg",
  32: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/ayam-geprek.jpg",
  64: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/ubee-stick.jpg",
  90: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/Local-coffee.jpg"
};
function terapkanFotoMenu(data) {
  const daftar = Array.isArray(data) ? data : Object.values(data || {});
  return daftar.map(menu => ({
    ...menu,
    ...(FOTO_MENU_LOKAL[menu.id] ? { img: FOTO_MENU_LOKAL[menu.id] } : {})
  }));
}

// --- SYNC FIREBASE ---
if (db) {
  db.ref('menus').on('value', (snap) => {
    let data = snap.val();
    if (data) {
      menus = terapkanFotoMenu(data);
      render();
    } else {
      db.ref('menus').set(menus);
    }
  }, (error) => {
    console.warn('Gagal membaca menu dari Firebase. Menampilkan menu lokal.', error);
  });
}
// kalo admin edit, panggil ini
function simpanKeFirebase() {
  if (db) db.ref('menus').set(menus);
}

let cart = {};
let pilihGula = {};
let pilihEs = {};
let page = 1;
let perPage = 4;
let katAktif = 'Minuman';
let kataPencarianMenu = '';
let riwayatOrder = [];
let nomorOrder = 1;

function gantiKat(kat, el) {
  katAktif = kat;
  page = 1;
  document.querySelectorAll('.kat-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  render();
}

function chipGroup(id, type, options) {
  return `<div class="chips">` + options.map(o => {
    let aktif = (type == 'gula' ? (pilihGula[id] || 'Normal Sugar') : (pilihEs[id] || 'Normal Ice')) == o ? 'active' : '';
    return `<button class="chip ${aktif}" onclick="pilih('${type}',${id},'${o}',this)">${o}</button>`
  }).join('') + `</div>`;
}

function pilih(type, id, val, el) {
  if (type == 'gula') pilihGula[id] = val;
  else pilihEs[id] = val;
  let parent = el.parentElement;
  parent.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
}

function cariMenu(teks) {
  kataPencarianMenu = String(teks || '').trim().toLocaleLowerCase('id-ID');
  page = 1;
  render();
}

function getFiltered() {
  if (kataPencarianMenu) {
    return menus.filter(m => {
      const nama = String(m.nama || '').toLocaleLowerCase('id-ID');
      const deskripsi = String(m.desc || '').toLocaleLowerCase('id-ID');
      const kategori = String(m.kat || '').toLocaleLowerCase('id-ID');
      return nama.includes(kataPencarianMenu) || deskripsi.includes(kataPencarianMenu) || kategori.includes(kataPencarianMenu);
    });
  }

  let k = katAktif.toLowerCase().replace(/\s/g,'');
  return menus.filter(m => {
    let mk = String(m.kat || '').toLowerCase().replace(/\s/g,'');
    if (k === 'cemilan') return mk === 'cemilan' || mk === 'snack';
    if (k === 'lainlain') return mk === 'lainlain' || mk === 'lainnya';
    return mk === k;
  });
}
function render() {
  let filtered = getFiltered();
  let start = (page - 1) * perPage;
  let show = filtered.slice(start, start + perPage);
  document.getElementById('menu').innerHTML = show.length ? show.map(m => {
    let opsi = m.kat == 'Minuman' ? `<div class="label">Gula: ` + chipGroup(m.id, 'gula', ['Normal Sugar', 'Less Sugar', 'No Sugar', 'Extra Sugar']) + `</div><div class="label">Es: ` + chipGroup(m.id, 'es', ['Normal Ice', 'Less Ice', 'No Ice', 'Extra Ice']) + `</div>` : '';
    let tombol = '<button class="add" onclick="add(\'' + m.id + '\')">+ Tambah</button>';
    if (m.stok <= 0) {
      tombol = `<button class="add" disabled style="background:#ccc !important; color:#888 !important; cursor:not-allowed;">HABIS</button>`;
    }
    return `<div class="card"><img src="${m.img}" alt="${m.nama}"><h3>${m.nama}</h3><p class="desc">${m.desc}</p><b>Rp ${m.harga.toLocaleString('id-ID')}</b>${opsi}${tombol}</div>`;
  }).join('') : '<p class="menu-empty">Menu tidak ditemukan. Coba kata kunci lain.</p>';
  document.getElementById('pageInfo').innerText = filtered.length
    ? (kataPencarianMenu ? filtered.length + " menu ditemukan" : "Halaman " + page + " dari " + Math.ceil(filtered.length / perPage))
    : "0 menu ditemukan";
  updateCart();
  renderRiwayat();
}

function renderRiwayat() {
  if (riwayatOrder.length == 0) {
    document.getElementById('riwayat').innerHTML = '';
    return;
  }
  document.getElementById('riwayat').innerHTML = riwayatOrder.map(o => `<div class="orderList"><b>✅ Order #${o.no} - Udah Masuk!</b><br><small>${o.nama} - ${o.meja} - ${o.waktu}</small><br>${o.isi}<br><b>Total: Rp ${o.total.toLocaleString('id-ID')}</b><br><span style="color:green;font-weight:bold;font-size:13px">🟢 Status: Lagi Disiapin</span></div>`).join('');
}

function nextPage() {
  let t = Math.ceil(getFiltered().length / perPage);
  if (page < t) { page++; render(); }
}

function prevPage() {
  if (page > 1) { page--; render(); }
}

function add(id) {
  let m = menus.find(x => x.id == id);
  if (!m) return;
  if (m.stok <= 0) { alert('Stok habis!'); return; }
  let gula = m.kat == 'Minuman' ? (pilihGula[id] || 'Normal Sugar') : '-';
  let es = m.kat == 'Minuman' ? (pilihEs[id] || 'Normal Ice') : '-';
  let key = id + '|' + gula + '|' + es;
  cart[key] = (cart[key] || 0) + 1;
  updateCart();
}

function min(key) {
  cart[key]--;
  if (cart[key] <= 0) delete cart[key];
  updateCart();
}

function updateCart() {
  let html = "", total = 0;
  for (let key in cart) {
    let p = key.split("|");
    let m = menus.find(x => x.id == p[0]);
    let sub = m.harga * cart[key];
    total += sub;
    let ket = m.kat == 'Minuman' ? `<br><small style="color:#BDD3A7">${p[1]} - ${p[2]}</small>` : '';
    html += `<div style="margin-bottom:6px">${m.nama} x ${cart[key]}${ket}<br><span>Rp ${sub.toLocaleString('id-ID')} <button onclick="min('${key}')">-</button></span></div>`
  }
  document.getElementById('cartList').innerHTML = html || "Keranjang kosong";
  document.getElementById('total').innerText = "Total: Rp " + total.toLocaleString('id-ID');
}

function tutupPopup() {
  document.getElementById('popupSukses').classList.remove('show');
}

let pendingWhatsAppUrl = "";

function lanjutWhatsApp() {
  if (!pendingWhatsAppUrl) {
    alert("Link WhatsApp belum tersedia. Silakan coba checkout lagi ya.");
    return;
  }
  const waWindow = window.open(pendingWhatsAppUrl, "_blank");
  if (!waWindow) {
    alert("WhatsApp tidak bisa dibuka. Izinkan pop-up browser, lalu coba lagi.");
    return;
  }
  tutupPopup();
  pendingWhatsAppUrl = "";
}

function checkout() {
  if (!cart || Object.keys(cart).length === 0) {
    alert("Pilih menu dulu ya!");
    return;
  }

  const items = Object.entries(cart).map(([key, qty]) => {
    const [id, gula = "-", es = "-"] = key.split("|");
    const menu = menus.find(x => String(x.id) === String(id));
    return menu ? { id: menu.id, nama: menu.nama, harga: Number(menu.harga) || 0, qty, gula, es } : null;
  }).filter(Boolean);

  if (!items.length) {
    alert("Menu di keranjang tidak ditemukan. Silakan pilih ulang ya!");
    return;
  }

  const total = items.reduce((sum, item) => sum + item.harga * item.qty, 0);
  const nama = document.getElementById("nama")?.value?.trim() || "Customer";
  const catatan = document.getElementById("catatan")?.value?.trim() || "-";
  const meja = document.getElementById("meja")?.value || new URLSearchParams(location.search).get("meja") || "1";
  const timestamp = Date.now();
  const waktu = new Date(timestamp).toLocaleString("id-ID");
  const detailItems = items.map(item => {
    const opsi = item.gula !== "-" ? ` (Gula: ${item.gula}, Es: ${item.es})` : "";
    return `${item.qty}x ${item.nama}${opsi} - Rp ${(item.harga * item.qty).toLocaleString("id-ID")}`;
  }).join("\n");
  const pesan = `Halo OZUKA! Order ${meja} - ${nama}\n${detailItems}\nTotal: Rp ${total.toLocaleString("id-ID")}\nCatatan: ${catatan}`;
  pendingWhatsAppUrl = "https://wa.me/" + NO_WA + "?text=" + encodeURIComponent(pesan);

  // Simpan pesanan dahulu ke Firebase; riwayat dibaca ulang secara realtime dari node yang sama.
  if (!db) {
    alert("WhatsApp terbuka, tetapi database belum tersambung. Pesanan belum tercatat di riwayat.");
  } else {
    const orderRef = db.ref("orders").push();
    const orderData = { meja, nama, catatan, items, total, status: "baru", waktu, timestamp };
    orderRef.set(orderData).then(() => {
      localStorage.setItem("ozuka_last_order", orderRef.key);
      const detailBox = document.getElementById("detailOrder");
      const safe = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
      if (detailBox) {
        const rows = items.map(item => {
          const option = item.gula !== "-" ? '<br><small>' + safe(item.gula) + ' · ' + safe(item.es) + '</small>' : "";
          return '<div style="display:flex;justify-content:space-between;gap:10px;margin:7px 0"><span>' + item.qty + 'x ' + safe(item.nama) + option + '</span><b>Rp ' + (item.harga * item.qty).toLocaleString("id-ID") + '</b></div>';
        }).join("");
        detailBox.innerHTML = '<b>Atas nama ' + safe(nama) + '</b><br><small>' + safe(meja) + ' · ' + safe(waktu) + '</small><hr style="border:0;border-top:1px dashed #9aaa8a">' + rows + '<hr style="border:0;border-top:1px dashed #9aaa8a"><div style="display:flex;justify-content:space-between"><b>Total</b><b>Rp ' + total.toLocaleString("id-ID") + '</b></div>' + (catatan !== "-" ? '<small>Catatan: ' + safe(catatan) + '</small>' : "");
      }
      document.getElementById("popupSukses")?.classList.add("show");
      muatRiwayatOrder();
    }).catch(error => {
      console.error("Gagal menyimpan order ke Firebase:", error);
      alert("WhatsApp terbuka, tetapi pesanan gagal disimpan ke riwayat. Periksa izin Firebase Database.");
    });
  }

  items.forEach(item => {
    const menu = menus.find(x => String(x.id) === String(item.id));
    if (menu) menu.stok = Math.max(0, (menu.stok ?? 999) - item.qty);
  });
  saveStok();
  if (typeof tampilStock === "function") tampilStock();

  cart = {};
  updateCart();
  render();
  renderCustomerOrderStatus();
}
async function cetakBluetooth() {
  if (Object.keys(cart).length === 0) {
    alert("Pilih menu dulu yaa!");
    return;
  }
  let nama = document.getElementById('nama').value || "Customer";
  let meja = document.getElementById('meja').value;
  let catatan = document.getElementById('catatan').value || "-";
  let total = 0;
  let isi = "      OZUKA-FE\n   Bandung\n----------------\n";
  isi += `Nama: ${nama}\n${meja}\nCatatan: ${catatan}\n----------------\n`;
  for (let key in cart) {
    let p = key.split("|");
    let m = menus.find(x => x.id == p[0]);
    isi += `${m.nama} x${cart[key]}\n`;
    if (m.kat == 'Minuman') isi += ` ${p[1]} - ${p[2]}\n`;
    isi += ` Rp ${(m.harga * cart[key]).toLocaleString('id-ID')}\n`;
    total += m.harga * cart[key];
  }
  isi += `----------------\nTOTAL: Rp ${total.toLocaleString('id-ID')}\n----------------\nTerima Kasih!\n\n\n\n`;
  try {
    if (!navigator.bluetooth) {
      alert("HP ini gak support Bluetooth Web. Coba buka di Chrome Android yaa.");
      return;
    }
    const device = await navigator.bluetooth.requestDevice({
      acceptAllDevices: true,
      optionalServices: ['000018f0-0000-1000-8000-00805f9b34fb', '0000ff00-0000-1000-8000-00805f9b34fb']
    });
    const server = await device.gatt.connect();
    const services = await server.getPrimaryServices();
    let charToUse = null;
    for (let s of services) {
      let chars = await s.getCharacteristics();
      for (let c of chars) {
        if (c.properties.write || c.properties.writeWithoutResponse) { charToUse = c; break; }
      }
      if (charToUse) break;
    }
    if (!charToUse) {
      alert("Printer ketemu tapi gak bisa ditulis.");
      return;
    }
    const encoder = new TextEncoder();
    const data = encoder.encode(isi);
    for (let i = 0; i < data.length; i += 20) {
      await charToUse.writeValueWithoutResponse(data.slice(i, i + 20));
    }
    alert("Struk berhasil dikirim ke printer!");
  } catch (e) {
    alert("Gagal / dibatalkan: " + e.message);
  }
}

render();

// --- KODE ADMIN - TEMPEL PALING BAWAH ---
function ubahStokAdmin(namaMenu, delta) {
  let m = menus.find(x => x.nama === namaMenu);
  if (!m) return;
  m.stok = Math.max(0, (m.stok ?? 0) + delta);
  if (m.stok === 0) m.habis = true;
  else m.habis = false;

  if (typeof firebase !== 'undefined') {
    firebase.database().ref('menus').once('value', snap => {
      snap.forEach(child => {
        if (child.val().id === m.id || child.val().nama === m.nama) {
          firebase.database().ref('menus/' + child.key).update({ stok: m.stok, habis: m.habis });
        }
      });
    });
  }

  render();
  tampilAdminPanel();
  tampilStok();
  simpanMenu();
  localStorage.setItem('ozukaStokTerakhir', JSON.stringify(menus.map(m => ({ nama: m.nama, stok: m.stok, habis: m.habis }))));
}

function tampilAdminPanel() {
  let lama = document.getElementById('panelAdmin');
  if (lama) lama.remove();

  // PANEL ADMIN BARU - BISA UBAH HARGA + STOK SEMUA MENU
  let html = `<div id="panelAdmin" style="background:#FFEB3B;padding:12px;border-radius:12px;margin:10px;text-align:center;border:2px dashed #F98000">
  <b>👑 MODE ADMIN AKTIF</b><br><small>Ubah harga / stok disini, langsung keubah di Firebase & customer!</small><br><br>
  <button onclick="keluarModeAdmin()" style="background:#b3261e;color:white;border:none;border-radius:8px;padding:9px 14px;font-weight:700;cursor:pointer;margin-bottom:10px">Keluar Mode Admin</button><br>`;

  menus.forEach(m => {
    html += `<div style="background:white;padding:8px;margin:6px 0;border-radius:8px;text-align:left">
    <b>${m.nama}</b> - Rp ${m.harga.toLocaleString('id-ID')}<br>
    Harga: <input id="harga-${m.id}" type="number" value="${m.harga}" style="width:90px;padding:6px">
    <button onclick="ubahHargaAdmin('${m.nama}')" style="padding:6px 10px;background:#4CAF50;color:white;border:none;border-radius:6px">SAVE HARGA</button><br>
    Stok: <b>${m.stok ?? 999}</b>
    <button onclick="ubahStokAdmin('${m.nama}',-1)" style="padding:4px 10px">-</button>
    <button onclick="ubahStokAdmin('${m.nama}',1)" style="padding:4px 10px">+</button>
    </div>`;
  });

  html += `</div>`;
  let menuEl = document.getElementById('menu');
  if (menuEl) menuEl.insertAdjacentHTML('beforebegin', html);
}

function ubahHargaAdmin(namaMenu) {
  let m = menus.find(x => x.nama === namaMenu);
  if (!m) return;
  let input = document.getElementById('harga-' + m.id);
  let hargaBaru = parseInt(input.value);
  if (!hargaBaru || hargaBaru < 0) {
    alert("Harga gak valid!");
    return;
  }
  m.harga = hargaBaru;
  // KIRIM KE FIREBASE
  if (typeof firebase !== 'undefined') {
    // cari key di Firebase yang id-nya sama
    firebase.database().ref('menus').once('value', snap => {
      snap.forEach(child => {
        if (child.val().id === m.id || child.val().nama === m.nama) {
          firebase.database().ref('menus/' + child.key).update({ harga: hargaBaru });
        }
      });
    });
  }
  render();
  tampilAdminPanel();
  tampilStok();
  alert("Harga " + m.nama + " jadi Rp " + hargaBaru.toLocaleString('id-ID') + " ✅");
}

if (IS_ADMIN) {
  setTimeout(tampilAdminPanel, 500);
}

// --- KODE STATUS PESANAN - TEMPEL PALING BAWAH ---
function tandaiSelesai(no) {
  const o = riwayatOrder.find(x => String(x.no) === String(no));
  if (!o) return;
  if (!db || !o.firebaseKey) {
    alert("Order tidak terhubung ke Firebase, status belum bisa diperbarui.");
    return;
  }
  db.ref("orders/" + o.firebaseKey + "/status").set("Selesai")
    .then(() => { o.status = "Selesai"; renderRiwayat(); renderCustomerOrderStatus(); })
    .catch(error => { console.error(error); alert("Gagal memperbarui status pesanan."); });
}

function teksStatusSelesai(order) {
  const dineIn = String(order && order.meja || '').toLowerCase().startsWith('dine in');
  return dineIn ? '🔵 Sedang diantar ke meja' : '🔵 Selesai, silakan diambil';
}

let selectedOrderKeyForPrint = "";

function pilihOrderCetak(firebaseKey) {
  selectedOrderKeyForPrint = firebaseKey;
  renderRiwayat();
}

function renderRiwayat() {
  const box = document.getElementById('riwayat');
  if (!box) return;

  // Tampilan Admin hanya memuat pesanan 24 jam terakhir.
  // Data lengkap tetap berada di riwayatOrder dan Firebase tidak diubah.
  const batasWaktu = 24 * 60 * 60 * 1000;
  const sekarang = Date.now();
  const daftarTerbaru = riwayatOrder
    .filter(o => {
      const waktuOrder = Number(o.timestamp);
      return Number.isFinite(waktuOrder) && waktuOrder > 0 &&
        Math.abs(sekarang - waktuOrder) < batasWaktu;
    })
    .slice()
    .reverse();

  if (selectedOrderKeyForPrint && !daftarTerbaru.some(o => o.firebaseKey === selectedOrderKeyForPrint)) {
    selectedOrderKeyForPrint = "";
  }

  if (!daftarTerbaru.length) {
    box.innerHTML = '<p>Belum ada pesanan dalam 24 jam terakhir.</p>';
    renderCustomerOrderStatus();
    return;
  }

  const daftar = daftarTerbaru.map(o => {
    const selesai = o.status === 'Selesai';
    const terpilih = selectedOrderKeyForPrint === o.firebaseKey;
    const tombolSelesai = (IS_ADMIN && !selesai) ? `<br><button onclick="event.stopPropagation();tandaiSelesai('${o.no}')" style="background:#4CAF50;color:white;border:none;padding:8px 12px;border-radius:8px;margin-top:6px">✅ Tandai Selesai</button>` : '';
    const tombolHapus = IS_ADMIN ? `<button onclick="event.stopPropagation();hapusSatuOrder('${o.firebaseKey}')" style="background:#d93025;color:white;border:none;padding:8px 12px;border-radius:8px;margin:6px 0 0 6px">🗑️ Hapus Pesanan Ini</button>` : '';
    const tombol = tombolSelesai + tombolHapus;
    const itemOrder = Array.isArray(o.items) ? o.items : Object.values(o.items || {});
    const isi = itemOrder.map(i => `${i.qty}x ${i.nama}${i.gula && i.gula !== '-' ? ' ('+i.gula+', '+i.es+')' : ''}`).join('<br>');
    return `<div onclick="pilihOrderCetak('${o.firebaseKey}')" style="cursor:pointer;border:2px solid ${terpilih ? '#123F1B' : '#ddd'};background:${terpilih ? '#edf5e9' : '#fff'};padding:10px;border-radius:10px;margin:8px 0">
      <b>${terpilih ? '🔘 ' : '⚪ '}Order #${o.no}</b><br><small>${o.nama} - ${o.meja} - ${o.waktu}</small><br>${isi}<br><b>Total: Rp ${Number(o.total || 0).toLocaleString('id-ID')}</b><br><span style="color:${selesai ? 'blue' : 'green'};font-weight:bold">${selesai ? '🔵 Status: ' + teksStatusSelesai(o) : '🟢 Status: Lagi Disiapin'}</span>${tombol}
    </div>`;
  }).join('');
  const tombolCetak = IS_ADMIN
    ? `<button onclick="cetakStrukOrderBluetooth(selectedOrderKeyForPrint)" ${selectedOrderKeyForPrint ? '' : 'disabled'} style="width:100%;background:${selectedOrderKeyForPrint ? '#123F1B' : '#999'};color:white;border:none;padding:11px 12px;border-radius:8px;margin:8px 0;font-weight:bold">${selectedOrderKeyForPrint ? '🖨️ Cetak Pesanan Terpilih' : 'Pilih satu pesanan untuk dicetak'}</button>`
    : '';
  box.innerHTML = '<p style="font-size:12px;color:#777">Menampilkan pesanan 24 jam terakhir. Arsip lama tetap tersimpan di Firebase.</p>' + tombolCetak + daftar;
  renderCustomerOrderStatus();
}

// Perbarui tampilan berkala agar pesanan otomatis hilang setelah melewati 24 jam.
setInterval(() => {
  if (IS_ADMIN) renderRiwayat();
}, 60 * 1000);

async function hapusSatuOrder(firebaseKey) {
  if (!IS_ADMIN) return;
  const order = riwayatOrder.find(o => o.firebaseKey === firebaseKey);
  if (!order) { alert("Pesanan tidak ditemukan."); return; }
  if (!(await window.confirm(`Hapus Order #${order.no} atas nama ${order.nama || "Customer"}? Pesanan lain tidak akan terhapus.`))) return;
  if (!db) { alert("Koneksi database tidak tersedia. Riwayat tidak dihapus."); return; }
  try {
    await db.ref("orders/" + firebaseKey).remove();
    if (selectedOrderKeyForPrint === firebaseKey) selectedOrderKeyForPrint = "";
    alert(`Order #${order.no} berhasil dihapus.`);
  } catch (error) {
    console.error("Gagal menghapus pesanan:", error);
    alert("Gagal menghapus pesanan. Periksa koneksi atau izin Firebase.");
  }
}

function renderCustomerOrderStatus() {
  const box = document.getElementById("customerOrderStatus");
  if (!box) return;

  // Status pesanan pribadi hanya untuk pelanggan, bukan tampilan admin/kasir.
  if (IS_ADMIN) {
    box.style.display = "none";
    box.innerHTML = "";
    return;
  }
  box.style.display = "";

  const key = localStorage.getItem("ozuka_last_order");
  const order = key ? riwayatOrder.find(o => o.firebaseKey === key) : null;
  const batasWaktu = 24 * 60 * 60 * 1000; // Status customer aktif selama 1 hari
  const sudahKedaluwarsa = order && order.timestamp && (Date.now() - Number(order.timestamp) >= batasWaktu);

  if (sudahKedaluwarsa) {
    localStorage.removeItem("ozuka_last_order");
    box.innerHTML = '<p>Belum ada pesanan aktif di perangkat ini.</p>';
    return;
  }

  box.innerHTML = order
    ? `<div class="orderList"><b>Status Pesanan Kamu</b><br>Order #${order.no} - ${order.nama}<br><b style="color:${order.status === 'Selesai' ? 'blue' : 'green'}">${order.status === 'Selesai' ? teksStatusSelesai(order) : '🟢 Diterima, sedang disiapkan'}</b><br><small>Status ditampilkan selama 1 hari sejak pemesanan.</small></div>`
    : '<p>Belum ada pesanan aktif di perangkat ini.</p>';
}

function muatRiwayatOrder() {
  if (!db) return;
  db.ref("orders").on("value", snap => {
    const data = snap.val() || {};
    riwayatOrder = Object.entries(data).map(([key, o], index) => ({
      ...o,
      firebaseKey: key,
      no: o.no || index + 1,
      waktu: o.waktu || (o.timestamp ? new Date(o.timestamp).toLocaleString("id-ID") : "-")
    })).sort((a,b) => (a.timestamp || 0) - (b.timestamp || 0));
    nomorOrder = riwayatOrder.length + 1;
    renderRiwayat();
    renderOrders();
  }, error => console.error("Gagal membaca riwayat pesanan Firebase:", error));
}
// // SIMPAN PESANAN - NGIKUTIN RIWAYAT LAMA
function saveOrder() {
  // biar adminOrders nampilin riwayatOrder yang asli
  renderRiwayat();
  renderOrders();
}

//// TAMPILIN DI ADMIN - RIWAYAT
function renderOrders() {
  let box = document.getElementById('adminOrders');
  if (!box) return;
  if (!IS_ADMIN) return;
  box.style.display = 'block';
  // pakai data asli dari riwayatOrder
  renderRiwayat();
}

// CETAK STRUK - PAKAI riwayatOrder
function printStruk(no) {
  let o = riwayatOrder.find(x => x.no == no);
  if (!o) return;
  let w = window.open('', '', 'width=300,height=500');
  w.document.write(
    `<html><body style="font-family:monospace; text-align:center;">
    <h2>OZUKA-FE</h2>
    <p>Order #${o.no}<br>${o.nama} - Meja ${o.meja}<br>${o.waktu}</p>
    <hr>
    <p>${o.isi}</p>
    <hr>
    <p>Total: Rp ${o.total.toLocaleString('id-ID')}</p>
    <hr>
    <p>Terima Kasih!</p>
    <button onclick="window.print()">PRINT</button>
    </body></html>`
  );
}


async function cetakStrukOrderBluetooth(firebaseKey) {
  const o = riwayatOrder.find(x => x.firebaseKey === firebaseKey);
  if (!o) { alert("Data pesanan tidak ditemukan."); return; }
  const items = Array.isArray(o.items) ? o.items : [];
  if (!items.length) { alert("Detail item pesanan ini tidak tersedia."); return; }

  const tanggalPesanan = o.timestamp ? new Date(Number(o.timestamp)) : new Date(o.waktu || "");
  const tanggalStruk = Number.isNaN(tanggalPesanan.getTime())
    ? "-"
    : tanggalPesanan.toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta", day: "2-digit", month: "2-digit", year: "numeric" });
  const jamStruk = Number.isNaN(tanggalPesanan.getTime())
    ? "-"
    : tanggalPesanan.toLocaleTimeString("id-ID", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
  let isi = "        OZUKA-FE\n          Cianjur\n";
  isi += "--------------------------------\n";
  isi += `Order #${o.no}\nNama: ${o.nama || "Customer"}\n${o.meja || "-"}\nTanggal: ${tanggalStruk}\nJam: ${jamStruk}\n`;
  isi += "--------------------------------\n";
  for (const item of items) {
    const qty = Number(item.qty || 0);
    const harga = Number(item.harga || 0);
    isi += `${item.nama || "Menu"} x${qty}\n`;
    if (item.gula && item.gula !== "-") isi += `  ${item.gula} - ${item.es || "-"}\n`;
    isi += `  Rp ${(harga * qty).toLocaleString("id-ID")}\n`;
  }
  isi += "--------------------------------\n";
  isi += `TOTAL: Rp ${Number(o.total || 0).toLocaleString("id-ID")}\n`;
  if (o.catatan && o.catatan !== "-") isi += `Catatan: ${o.catatan}\n`;
  isi += "--------------------------------\nTerima Kasih!\n\n\n\n";

  try {
    if (!navigator.bluetooth) {
      alert("HP ini tidak mendukung Bluetooth Web. Coba buka di Chrome Android.");
      return;
    }
    const device = await navigator.bluetooth.requestDevice({
      acceptAllDevices: true,
      optionalServices: ['000018f0-0000-1000-8000-00805f9b34fb', '0000ff00-0000-1000-8000-00805f9b34fb']
    });
    const server = await device.gatt.connect();
    const services = await server.getPrimaryServices();
    let charToUse = null;
    for (const service of services) {
      const chars = await service.getCharacteristics();
      for (const ch of chars) {
        if (ch.properties.write || ch.properties.writeWithoutResponse) { charToUse = ch; break; }
      }
      if (charToUse) break;
    }
    if (!charToUse) { alert("Printer terhubung, tetapi tidak ditemukan jalur cetak."); return; }
    const data = new TextEncoder().encode(isi);
    for (let i = 0; i < data.length; i += 20) {
      const chunk = data.slice(i, i + 20);
      if (charToUse.properties.writeWithoutResponse) await charToUse.writeValueWithoutResponse(chunk);
      else await charToUse.writeValue(chunk);
    }
    alert(`Struk Order #${o.no} berhasil dikirim ke printer!`);
  } catch (e) {
    alert("Gagal mencetak / koneksi dibatalkan: " + e.message);
  }
}

function clearOrders() {
  riwayatOrder = [];
  localStorage.removeItem('ozuka_riwayat');
  renderRiwayat();
  renderOrders();
}

function saveStok() {
  localStorage.setItem('menus', JSON.stringify(menus));
  if (typeof db !== 'undefined' && db) {
    db.ref('menus').set(menus);
  }
}

// BACA STOK DARI FIREBASE
if (typeof db !== 'undefined' && db) {
  db.ref('menus').on('value', (snap) => {
    let data = snap.val();
    if (data && data.length > 0) {
      menus = terapkanFotoMenu(data);
      render();
      if (typeof renderGrid === 'function') renderGrid();
      if (typeof tampilStock === 'function') tampilStock();
    }
  });
}

// Jalankan saat buka
renderOrders();
muatRiwayatOrder();

// BIAR RIWAYAT GAK ILANG PAS REFRESH
let savedRiwayat = localStorage.getItem('ozuka_riwayat');
if (savedRiwayat) {
  riwayatOrder = JSON.parse(savedRiwayat);
  renderRiwayat();
}
let savedNomor = localStorage.getItem('ozuka_nomor');
if (savedNomor) { nomorOrder = parseInt(savedNomor); }

function pindahHalaman(nama, tombolAktif) {
  // Aktifkan tombol navigasi yang dipilih tanpa bergantung pada global event.
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  if (tombolAktif) tombolAktif.classList.add('active');

  const halamanMenu = nama === 'menu';
  const halamanStock = nama === 'stock';
  const halamanRiwayat = nama === 'riwayat';

  const pageRiwayat = document.getElementById('page-riwayat');
  const pageStock = document.getElementById('page-stock');
  const menu = document.getElementById('menu');
  const kategori = document.querySelector('.kat-bar');
  const pencarian = document.querySelector('.menu-search-wrap');
  const panelAdmin = document.getElementById('panelAdmin');

  if (pageRiwayat) pageRiwayat.style.display = halamanRiwayat ? 'block' : 'none';
  if (pageStock) pageStock.style.display = halamanStock ? 'block' : 'none';
  if (menu) menu.style.display = halamanMenu ? '' : 'none';
  if (kategori) kategori.style.display = halamanMenu ? 'flex' : 'none';
  if (pencarian) pencarian.style.display = halamanMenu ? '' : 'none';
  if (panelAdmin) panelAdmin.style.display = halamanMenu ? '' : 'none';

  if (halamanRiwayat) {
    renderRiwayat();
    renderCustomerOrderStatus();
  }
}

function tampilStock() {
  let el = document.getElementById('isiStock');
  if (!el) return;
  el.innerHTML = menus.map(m => {
    if (m.stok === undefined) m.stok = 20;
    let label = m.stok <= 0
      ? `<b style="color:red">HABIS</b>`
      : `<b>${m.stok}</b>`;
    return `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #eee">
      <span>${m.nama}</span>
      <span>${label}
      <button onclick="ubahStokAdmin('${m.nama}',-1)">-</button>
      <button onclick="ubahStokAdmin('${m.nama}',1)">+</button></span>
    </div>`;
  }).join('');
}

// panggil stock pas awal buka web
tampilStock();

function hapusRiwayat() {
  localStorage.removeItem('ozuka_riwayat2');
  riwayatOrder = [];
  renderRiwayat();
}

// --- SEMBUNYIIN ADMIN BUAT CUSTOMER ---
if (!IS_ADMIN) {
  let btns = document.querySelectorAll('.nav-btn');
  if (btns[1]) btns[1].style.display = 'none';
  if (btns[2]) btns[2].style.display = 'none';
  let printBtn = document.getElementById('btnPrint');
  if (printBtn) printBtn.style.display = 'none';
  let ps = document.getElementById('page-stock');
  let pr = document.getElementById('page-riwayat');
  if (ps) ps.style.display = 'none';
  if (pr) pr.style.display = 'none';
} else {
  document.body.classList.add('admin-mode');
  let navBtns = document.querySelectorAll('.nav-btn');
  navBtns.forEach(btn => { btn.style.removeProperty('display'); });
  let badge = document.getElementById('adminBadge');
  if (badge) badge.style.setProperty('display', 'block', 'important');
  let printBtn = document.getElementById('btnPrint');
  if (printBtn) {
    printBtn.classList.add('show');
    printBtn.style.setProperty('display', 'block', 'important');
    printBtn.style.visibility = 'visible';
  }
}

// Tombol titik admin sudah ditangani oleh onclick="cekPin()" di HTML.
// Hindari listener kedua agar PIN tidak dipanggil dua kali.

function keluarModeAdmin() {
  // Hapus penanda admin dari URL, lalu muat ulang tampilan customer.
  const url = new URL(window.location.href);
  url.searchParams.delete('oz-adm');
  window.location.replace(url.pathname + url.search + url.hash);
}

function cekPin() {
  document.getElementById('pin-modal').style.display = 'flex';
  document.getElementById('pin-input').value = '';
  setTimeout(() => document.getElementById('pin-input').focus(), 100);
}

function tutupPin() {
  document.getElementById('pin-modal').style.display = 'none';
}

function aktifkanModeAdmin() {
  IS_ADMIN = true;
  document.body.classList.add('admin-mode');

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.style.removeProperty('display');
  });

  const badge = document.getElementById('adminBadge');
  if (badge) badge.style.setProperty('display', 'block', 'important');

  const printBtn = document.getElementById('btnPrint');
  if (printBtn) {
    printBtn.classList.add('show');
    printBtn.style.setProperty('display', 'block', 'important');
    printBtn.style.visibility = 'visible';
  }

  const stockPage = document.getElementById('page-stock');
  const historyPage = document.getElementById('page-riwayat');
  if (stockPage) stockPage.style.display = 'none';
  if (historyPage) historyPage.style.display = 'none';

  tampilStock();
  tampilAdminPanel();
  renderOrders();
  renderRiwayat();
}

function kirimPin() {
  var pin = document.getElementById('pin-input').value;
  tutupPin();
  if (pin === '778878') {
    aktifkanModeAdmin();
  } else if (pin !== '') {
    alert('PIN salah! ❌');
  }
}


// --- DIALOG OZUKA: mengganti alert/confirm bawaan browser ---
function buatDialogOzuka() {
  let overlay = document.getElementById("ozuka-dialog");
  if (overlay) return overlay;
  overlay = document.createElement("div");
  overlay.id = "ozuka-dialog";
  overlay.className = "ozuka-dialog-overlay";
  overlay.innerHTML = `
    <section class="ozuka-dialog-card" role="dialog" aria-modal="true" aria-labelledby="ozuka-dialog-title">
      <div class="ozuka-dialog-mark">O</div>
      <h2 id="ozuka-dialog-title">OZUKA-FE</h2>
      <p id="ozuka-dialog-message"></p>
      <div class="ozuka-dialog-actions">
        <button type="button" id="ozuka-dialog-cancel" class="ozuka-dialog-secondary">Batal</button>
        <button type="button" id="ozuka-dialog-ok" class="ozuka-dialog-primary">Mengerti</button>
      </div>
    </section>`;
  document.body.appendChild(overlay);
  return overlay;
}

function ozukaAlert(message) {
  const overlay = buatDialogOzuka();
  overlay.querySelector("#ozuka-dialog-title").textContent = "Informasi";
  overlay.querySelector("#ozuka-dialog-message").textContent = String(message ?? "");
  overlay.querySelector("#ozuka-dialog-cancel").style.display = "none";
  const ok = overlay.querySelector("#ozuka-dialog-ok");
  ok.textContent = "Mengerti";
  ok.onclick = () => { overlay.classList.remove("show"); };
  overlay.classList.add("show");
}

function ozukaConfirm(message) {
  const overlay = buatDialogOzuka();
  overlay.querySelector("#ozuka-dialog-title").textContent = "Konfirmasi";
  overlay.querySelector("#ozuka-dialog-message").textContent = String(message ?? "");
  const cancel = overlay.querySelector("#ozuka-dialog-cancel");
  const ok = overlay.querySelector("#ozuka-dialog-ok");
  cancel.style.display = "";
  ok.textContent = "Ya, lanjutkan";
  overlay.classList.add("show");
  return new Promise(resolve => {
    const selesai = hasil => {
      overlay.classList.remove("show");
      cancel.onclick = null;
      ok.onclick = null;
      resolve(hasil);
    };
    cancel.onclick = () => selesai(false);
    ok.onclick = () => selesai(true);
  });
}

window.alert = ozukaAlert;
window.confirm = ozukaConfirm;
