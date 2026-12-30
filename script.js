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

/* Popup informasi OZUKA menggantikan alert bawaan browser agar tampil konsisten di HP. */
function ozukaAlert(pesan) {
  const lama = document.getElementById("ozukaInfoPopup");
  if (lama) lama.remove();
  const teks = String(pesan ?? "");
  const gagal = /(gagal|error|tidak|belum|habis|salah|dibatalkan|failed)/i.test(teks);
  const overlay = document.createElement("div");
  overlay.id = "ozukaInfoPopup";
  overlay.className = "ozuka-info-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "ozukaInfoTitle");
  const panel = document.createElement("div");
  panel.className = "ozuka-info-card";
  const icon = document.createElement("div");
  icon.className = "ozuka-info-icon " + (gagal ? "is-error" : "is-success");
  icon.textContent = gagal ? "!" : "✓";
  const title = document.createElement("h2");
  title.id = "ozukaInfoTitle";
  title.textContent = gagal ? "Perlu diperiksa" : "Berhasil";
  const body = document.createElement("p");
  body.className = "ozuka-info-message";
  body.textContent = teks;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "ozuka-info-button";
  button.textContent = "Oke";
  button.addEventListener("click", () => overlay.remove());
  overlay.addEventListener("click", event => { if (event.target === overlay) overlay.remove(); });
  panel.append(icon, title, body, button);
  overlay.appendChild(panel);
  document.body.appendChild(overlay);
  button.focus();
}

let IS_ADMIN = new URLSearchParams(window.location.search).has('oz-adm');
if (IS_ADMIN) document.body.classList.add('admin-mode');

// PWA hanya didaftarkan pada halaman Admin; halaman QR pelanggan tidak menautkan manifest.
if (IS_ADMIN) {
  const manifestAdmin = document.createElement('link');
  manifestAdmin.rel = 'manifest';
  manifestAdmin.href = 'manifest-admin.webmanifest?v=2';
  document.head.appendChild(manifestAdmin);

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw-admin.js', { scope: './' })
        .catch(error => console.warn('PWA Admin belum dapat diaktifkan:', error));
    }, { once: true });
  }
}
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
  // --- BBQ & GRILL OZUKA ---
  { id: 130, kat: "BBQ & Grill", nama: "Paket 50K - Bakso + Sayur", desc: "Bakso dan sayur dengan kuah kaldu", harga: 50000, img: IMG_AYAM },
  { id: 131, kat: "BBQ & Grill", nama: "Paket Komplit 110K", desc: "Baso, sayur, kuah kaldu, dan BBQ komplit", harga: 110000, img: IMG_AYAM },
  { id: 132, kat: "BBQ & Grill", nama: "Paket Komplit BBQ 85K", desc: "BBQ komplit, puding 2, nasi 2, dan teapot untuk 2 orang", harga: 85000, img: IMG_AYAM },
  { id: 133, kat: "BBQ & Grill", nama: "Paket Suki Bakso Sayur 85K", desc: "Bakso, sayur, puding 2, nasi 2, dan Lemon Tea 2", harga: 85000, img: IMG_AYAM },
  { id: 134, kat: "BBQ & Grill", nama: "Paket Ramen 45K", desc: "Paket ramen untuk 2 orang", harga: 45000, img: IMG_MIE },
  { id: 135, kat: "BBQ & Grill", nama: "Sapi", desc: "Daging sapi untuk BBQ", harga: 12000, img: IMG_AYAM },
  { id: 136, kat: "BBQ & Grill", nama: "Shortplate Beef Slice", desc: "Irisan shortplate beef", harga: 17500, img: IMG_AYAM },
  { id: 137, kat: "BBQ & Grill", nama: "Wagyu Beef Cube", desc: "Potongan wagyu beef cube", harga: 20000, img: IMG_AYAM },
  { id: 138, kat: "BBQ & Grill", nama: "Beef Mozarella", desc: "Beef mozzarella per pcs", harga: 7000, img: IMG_AYAM },
  { id: 139, kat: "BBQ & Grill", nama: "Beef Enoki Roll", desc: "Beef enoki roll per pcs", harga: 5000, img: IMG_AYAM },
  { id: 140, kat: "BBQ & Grill", nama: "Ayam", desc: "Potongan ayam untuk BBQ", harga: 10000, img: IMG_AYAM },
  { id: 141, kat: "BBQ & Grill", nama: "Cumi", desc: "Cumi untuk BBQ", harga: 12000, img: IMG_AYAM },
  { id: 142, kat: "BBQ & Grill", nama: "Udang", desc: "Udang untuk BBQ", harga: 12000, img: IMG_AYAM },
  { id: 143, kat: "BBQ & Grill", nama: "Tahu Jepang", desc: "Tahu Jepang per porsi", harga: 3000, img: IMG_SNACK },
  { id: 144, kat: "BBQ & Grill", nama: "Soun", desc: "Soun per porsi", harga: 3000, img: IMG_MIE },
  { id: 145, kat: "BBQ & Grill", nama: "Kwetiau", desc: "Kwetiau per porsi", harga: 3000, img: IMG_MIE },
  { id: 146, kat: "BBQ & Grill", nama: "Mie Udon", desc: "Mie udon per porsi", harga: 4000, img: IMG_MIE },
  { id: 147, kat: "BBQ & Grill", nama: "Pakcoy", desc: "Pakcoy per porsi", harga: 3000, img: IMG_SNACK },
  { id: 148, kat: "BBQ & Grill", nama: "Sawi Putih", desc: "Sawi putih per porsi", harga: 3000, img: IMG_SNACK },
  { id: 149, kat: "BBQ & Grill", nama: "Kangkung", desc: "Kangkung per porsi", harga: 3000, img: IMG_SNACK },
  { id: 150, kat: "BBQ & Grill", nama: "Jamur Enoki", desc: "Jamur enoki per porsi", harga: 3000, img: IMG_SNACK },
  { id: 151, kat: "BBQ & Grill", nama: "Brokoli", desc: "Brokoli per porsi", harga: 3000, img: IMG_SNACK },
  { id: 152, kat: "BBQ & Grill", nama: "Kembang Kol", desc: "Kembang kol per porsi", harga: 3000, img: IMG_SNACK },
  { id: 153, kat: "BBQ & Grill", nama: "Jagung Semi", desc: "Jagung semi per porsi", harga: 3000, img: IMG_SNACK },
  { id: 154, kat: "BBQ & Grill", nama: "Jamur Lember", desc: "Jamur lember per porsi", harga: 3000, img: IMG_SNACK },
  { id: 155, kat: "BBQ & Grill", nama: "Sate Seafood Tusuk Kombinasi (1 pcs)", desc: "Sate seafood tusuk kombinasi, 10.000/pcs", harga: 10000, img: IMG_AYAM },
  { id: 156, kat: "BBQ & Grill", nama: "Sate Seafood Tusuk Kombinasi (3 pcs)", desc: "Paket 3 tusuk sate seafood kombinasi", harga: 25000, img: IMG_AYAM },
  { id: 157, kat: "BBQ & Grill", nama: "Aneka Suki", desc: "Aneka pilihan suki, 3.000/pcs", harga: 3000, img: IMG_SNACK },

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
  90: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/Local-coffee.jpg",
  51: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/baso-goreng.jpg",
  62: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/pisang-keju.jpg",
  63: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/singkong-keju.jpg",
  65: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/enoki-crispy.jpg",
  66: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/sosis-bakar.jpg",
  67: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/french-fries.jpg",
  80: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/thai-tea.jpg",
  81: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/greentea.jpg",
  82: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/choco-oreo.jpg"
,
  18: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/mie-cobek.jpg",
  20: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/lomie-ayam-baso.jpg",
  23: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/nasi-goreng-kampung.jpg",
  26: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/nasgoryap.jpg",
  27: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/nasi-goreng-seafood.jpg",
  28: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/nasi-goreng-bbq.jpg",
  30: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/sapotahu.jpg",
  39: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/benki-rice-bowl.jpg",
  40: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/chicken-rice-bowl.jpg",
  41: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/oyakodon.jpg",
  42: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/chicken-katsu.jpg",
  44: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/beef-teriyaki.jpg",
  52: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/pangsit-chilli-oil.jpg",
  53: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/topokki.jpg",
  56: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/spicy-wings.jpg",
  60: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/bbq-sausage.jpg",
  83: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/strawberry-shake.jpg",
  94: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/lemon-tea.jpg",
  96: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/lychee-tea.jpg",
  99: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/mojito-mint.jpg",
  100: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/blue-boop.jpg",
  92: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/Teh-tawar.jpg",
  130: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/paket-50.jpg",
  131: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/paket-komplit.jpg",
  132: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/paket-85.jpg",
  133: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/paket-90.jpg",
  134: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/paket-ramen.jpg",
  135: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/sapi.jpg",
  136: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/shortplate-beef.jpg",
  137: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/wagyu-beef-cube.jpg",
  138: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/beef-mozarella.jpg",
  139: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/beef-enoki-roll.jpg",
  140: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/ayam.jpg",
  141: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/cumi.jpg",
  142: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/udang.jpg",
  143: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/tahu-jepang.jpg",
  144: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/soun.jpg",
  145: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/kwetiaw.jpg",
  146: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/mie-udon.jpg",
  147: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/pakcoy.jpg",
  148: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/sawi-putih.jpg",
  149: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/kangkung.jpg",
  150: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/jamur-enoki.jpg",
  151: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/brokoli.jpg",
  152: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/kembang-kol.jpg",
  153: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/jagung-semi.jpg",
  154: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/jamur-lember.jpg",
  155: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/sate-kombinasi.jpg",
  156: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/sate-kombinasi.jpg",
  157: "https://raw.githubusercontent.com/userkv422/ozuka-fe/main/aneka-baso.jpg"
};
function terapkanFotoMenu(data) {
  const daftar = Array.isArray(data) ? data : Object.values(data || {});
  return daftar.map(menu => ({
    ...menu,
    ...(FOTO_MENU_LOKAL[menu.id] ? { img: FOTO_MENU_LOKAL[menu.id] } : {})
  }));
}

// Terapkan foto lokal sejak data awal agar foto bawaan tidak sempat tampil saat refresh.
menus = terapkanFotoMenu(menus);

// --- SYNC FIREBASE ---
if (db) {
  db.ref('menus').on('value', (snap) => {
    let data = snap.val();
    if (data) {
      const dataMenu = Array.isArray(data) ? data.slice() : Object.values(data || {});
      const idTersedia = new Set(dataMenu.map(item => Number(item.id)));
      const menuTambahan = menus.filter(item => item.kat === "BBQ & Grill" && !idTersedia.has(Number(item.id)));
      if (menuTambahan.length) {
        const gabungan = dataMenu.concat(menuTambahan);
        db.ref('menus').set(gabungan);
        menus = terapkanFotoMenu(gabungan);
      } else {
        menus = terapkanFotoMenu(dataMenu);
      }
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

let cart = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem("ozuka_customer_cart") || "{}");
    return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  } catch (_) { return {}; }
})();
let pilihGula = {};
let pilihEs = {};
let page = 1;
let perPage = 4;
let katAktif = 'Minuman';
let riwayatOrder = [];
let firebaseOrderSiap = false;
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

let kataKunciMenu = '';

function cariMenu(value) {
  kataKunciMenu = String(value || '').trim().toLowerCase();
  page = 1;
  render();
}

function getFiltered() {
  if (kataKunciMenu) {
    return menus.filter(m =>
      [m.nama, m.desc, m.kat].some(teks =>
        String(teks || '').toLowerCase().includes(kataKunciMenu)
      )
    );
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
  document.getElementById('menu').innerHTML = show.map(m => {
    let opsi = m.kat == 'Minuman' ? `<div class="label">Gula: ` + chipGroup(m.id, 'gula', ['Normal Sugar', 'Less Sugar', 'No Sugar', 'Extra Sugar']) + `</div><div class="label">Es: ` + chipGroup(m.id, 'es', ['Normal Ice', 'Less Ice', 'No Ice', 'Extra Ice']) + `</div>` : '';
    let tombol = '<button class="add" onclick="add(\'' + m.id + '\')">+ Tambah</button>';
    if (m.stok <= 0) {
      tombol = `<button class="add" disabled style="background:#ccc !important; color:#888 !important; cursor:not-allowed;">HABIS</button>`;
    }
    return `<div class="card"><img src="${m.img}" alt="${m.nama}"><h3>${m.nama}</h3><p class="desc">${m.desc}</p><b>Rp ${m.harga.toLocaleString('id-ID')}</b>${opsi}${tombol}</div>`;
  }).join('');
  document.getElementById('pageInfo').innerText = "Halaman " + page + " dari " + Math.ceil(filtered.length / perPage);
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
  if (IS_ADMIN && document.body.classList.contains('admin-page-riwayat')) {
    const total = Math.max(1, Math.ceil(riwayatOrder.length / orderPerHalamanAdmin));
    if (halamanRiwayatAdmin < total) { halamanRiwayatAdmin++; renderRiwayat(); }
    return;
  }
  if (IS_ADMIN && document.body.classList.contains('admin-page-sesi')) {
    const total = Math.max(1, Math.ceil(daftarSesiAdmin.length / sesiPerHalaman));
    if (halamanSesiAdmin < total) { halamanSesiAdmin++; renderHalamanSesiAdmin(); }
    return;
  }
  let t = Math.ceil(getFiltered().length / perPage);
  if (page < t) { page++; render(); }
}

function prevPage() {
  if (IS_ADMIN && document.body.classList.contains('admin-page-riwayat')) {
    if (halamanRiwayatAdmin > 1) { halamanRiwayatAdmin--; renderRiwayat(); }
    return;
  }
  if (IS_ADMIN && document.body.classList.contains('admin-page-sesi')) {
    if (halamanSesiAdmin > 1) { halamanSesiAdmin--; renderHalamanSesiAdmin(); }
    return;
  }
  if (page > 1) { page--; render(); }
}

function add(id) {
  let m = menus.find(x => x.id == id);
  if (!m) return;
  if (m.stok <= 0) { ozukaAlert('Stok habis!'); return; }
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
  try { localStorage.setItem("ozuka_customer_cart", JSON.stringify(cart)); } catch (error) {
    console.warn("Keranjang belum bisa disimpan di perangkat ini:", error);
  }
}

function tutupPopup() {
  document.getElementById('popupSukses').classList.remove('show');
  pendingOrderData = null;
}

let pendingOrderData = null;
let sedangMenyimpanOrder = false;

function checkout() {
  if (!IS_ADMIN && typeof sesiPelangganAktif === "function" && !sesiPelangganAktif()) {
    tampilkanGerbangSesiPelanggan();
    ozukaAlert("Sesi sudah berakhir. Mulai sesi baru dulu ya.");
    return;
  }
  if (!cart || Object.keys(cart).length === 0) {
    ozukaAlert("Pilih menu dulu ya!");
    return;
  }

  const items = Object.entries(cart).map(([key, qty]) => {
    const [id, gula = "-", es = "-"] = key.split("|");
    const menu = menus.find(x => String(x.id) === String(id));
    return menu ? { id: menu.id, nama: menu.nama, harga: Number(menu.harga) || 0, qty, gula, es } : null;
  }).filter(Boolean);

  if (!items.length) {
    ozukaAlert("Menu di keranjang tidak ditemukan. Silakan pilih ulang ya!");
    return;
  }

  const total = items.reduce((sum, item) => sum + item.harga * item.qty, 0);
  const nama = document.getElementById("nama")?.value?.trim() || "Customer";
  const catatan = document.getElementById("catatan")?.value?.trim() || "-";
  const meja = document.getElementById("meja")?.value || new URLSearchParams(location.search).get("meja") || "1";
  const timestamp = Date.now();
  const waktu = new Date(timestamp).toLocaleString("id-ID");

  pendingOrderData = { meja, nama, catatan, items, total, noStruk: String(Math.floor(100000 + Math.random() * 900000)), status: "baru", waktu, timestamp };
  const safe = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const rows = items.map(item => {
    const option = item.gula !== "-" ? '<br><small>' + safe(item.gula) + ' · ' + safe(item.es) + '</small>' : "";
    return '<div style="display:flex;justify-content:space-between;gap:10px;margin:7px 0"><span>' + item.qty + 'x ' + safe(item.nama) + option + '</span><b>Rp ' + (item.harga * item.qty).toLocaleString("id-ID") + '</b></div>';
  }).join("");
  const detailBox = document.getElementById("detailOrder");
  if (detailBox) {
    detailBox.innerHTML = '<b>Atas nama ' + safe(nama) + '</b><br><small>' + safe(meja) + ' · ' + safe(waktu) + '</small><hr style="border:0;border-top:1px dashed #9aaa8a">' + rows + '<hr style="border:0;border-top:1px dashed #9aaa8a"><div style="display:flex;justify-content:space-between"><b>Total</b><b>Rp ' + total.toLocaleString("id-ID") + '</b></div>' + (catatan !== "-" ? '<small>Catatan: ' + safe(catatan) + '</small>' : "");
  }
  const popup = document.getElementById("popupSukses");
  popup.querySelector("h2").textContent = "Periksa Pesanan Kamu";
  popup.querySelector("p[style*='color:#666']").textContent = "Pastikan detail pesanan sudah benar sebelum dikirim ke kasir.";
  popup.querySelectorAll("p")[1].textContent = "Jika sudah benar, tekan tombol konfirmasi agar pesanan langsung masuk ke Admin.";
  const tombol = popup.querySelector(".btnOk");
  tombol.textContent = "Konfirmasi & Kirim Pesanan";
  tombol.onclick = konfirmasiPesanan;
  popup.classList.add("show");
}

async function konfirmasiPesanan() {
  if (!IS_ADMIN && typeof sesiPelangganAktif === "function" && !sesiPelangganAktif()) {
    tampilkanGerbangSesiPelanggan();
    ozukaAlert("Sesi sudah berakhir. Mulai sesi baru dulu sebelum mengirim pesanan.");
    return;
  }
  if (!pendingOrderData || sedangMenyimpanOrder) return;
  if (!db) {
    ozukaAlert("Database belum tersambung. Pesanan belum dikirim. Coba lagi setelah koneksi tersedia.");
    return;
  }

  sedangMenyimpanOrder = true;
  const tombol = document.querySelector("#popupSukses .btnOk");
  if (tombol) { tombol.disabled = true; tombol.textContent = "Mengirim pesanan..."; }

  const orderData = pendingOrderData;
  try {
    const orderRef = db.ref("orders").push();
    await orderRef.set(orderData);
    localStorage.setItem("ozuka_last_order", orderRef.key);

    orderData.items.forEach(item => {
      const menu = menus.find(x => String(x.id) === String(item.id));
      if (menu) menu.stok = Math.max(0, (menu.stok ?? 999) - item.qty);
    });
    saveStok();
    if (typeof tampilStock === "function") tampilStock();

    cart = {};
    updateCart();
    render();
    muatRiwayatOrder();
    renderCustomerOrderStatus();

    document.querySelector("#popupSukses h2").textContent = "Pesanan Berhasil Dikirim!";
    document.querySelector("#popupSukses p[style*='color:#666']").textContent = "Pesanan kamu sudah masuk ke Admin OZUKA-FE.";
    document.querySelectorAll("#popupSukses p")[1].textContent = "Terima kasih sudah memesan. Kasir akan segera menyiapkan pesananmu.";
    if (tombol) {
      tombol.disabled = false;
      tombol.textContent = "Selesai";
      tombol.onclick = tutupPopup;
    }
    pendingOrderData = null;
  } catch (error) {
    console.error("Gagal menyimpan order ke Firebase:", error);
    ozukaAlert("Pesanan gagal dikirim. Keranjang kamu tetap tersimpan, silakan coba lagi.");
    if (tombol) { tombol.disabled = false; tombol.textContent = "Konfirmasi & Kirim Pesanan"; }
  } finally {
    sedangMenyimpanOrder = false;
  }
}
async function cetakBluetooth() {
  if (Object.keys(cart).length === 0) {
    ozukaAlert("Pilih menu dulu yaa!");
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
      ozukaAlert("HP ini gak support Bluetooth Web. Coba buka di Chrome Android yaa.");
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
      ozukaAlert("Printer ketemu tapi gak bisa ditulis.");
      return;
    }
    const encoder = new TextEncoder();
    const data = encoder.encode(isi);
    for (let i = 0; i < data.length; i += 20) {
      await charToUse.writeValueWithoutResponse(data.slice(i, i + 20));
    }
    ozukaAlert("Struk berhasil dikirim ke printer!");
  } catch (e) {
    ozukaAlert("Gagal / dibatalkan: " + e.message);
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
  <b>👑 KELOLA HARGA &amp; STOK</b><br><small>Ubah harga / stok disini, langsung keubah di Firebase &amp; customer!</small><br><br>`;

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
    ozukaAlert("Harga gak valid!");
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
  ozukaAlert("Harga " + m.nama + " jadi Rp " + hargaBaru.toLocaleString('id-ID') + " ✅");
}

if (IS_ADMIN) {
  setTimeout(tampilAdminPanel, 500);
}

// --- KODE STATUS PESANAN - TEMPEL PALING BAWAH ---
function tandaiSelesai(no) {
  const o = riwayatOrder.find(x => String(x.no) === String(no));
  if (!o) return;
  if (!db || !o.firebaseKey) {
    ozukaAlert("Order tidak terhubung ke Firebase, status belum bisa diperbarui.");
    return;
  }
  db.ref("orders/" + o.firebaseKey + "/status").set("Selesai")
    .then(() => { o.status = "Selesai"; renderRiwayat(); renderCustomerOrderStatus(); })
    .catch(error => { console.error(error); ozukaAlert("Gagal memperbarui status pesanan."); });
}

function teksStatusSelesai(order) {
  const dineIn = String(order && order.meja || '').toLowerCase().startsWith('dine in');
  return dineIn ? '🔵 Sedang diantar ke meja' : '🔵 Selesai, silakan diambil';
}

let selectedOrderKeyForPrint = "";

function pilihOrderCetak(firebaseKey) {
  selectedOrderKeyForPrint = firebaseKey;
  tandaiNotifikasiDilihat(firebaseKey);
  renderRiwayat();
}

function renderRiwayat() {
  const box = document.getElementById('riwayat');
  if (!box) return;
  if (!riwayatOrder.length) {
    box.innerHTML = '<p>Belum ada pesanan.</p>';
    const infoKosong = document.getElementById('pageInfo');
    if (infoKosong && IS_ADMIN && document.body.classList.contains('admin-page-riwayat')) infoKosong.textContent = 'Halaman 1 dari 1';
    renderCustomerOrderStatus();
    return;
  }
  const daftarSemua = riwayatOrder.slice().reverse();
  const totalHalaman = Math.max(1, Math.ceil(daftarSemua.length / orderPerHalamanAdmin));
  halamanRiwayatAdmin = Math.min(Math.max(1, halamanRiwayatAdmin), totalHalaman);
  const daftarHalaman = IS_ADMIN && document.body.classList.contains('admin-page-riwayat')
    ? daftarSemua.slice((halamanRiwayatAdmin - 1) * orderPerHalamanAdmin, halamanRiwayatAdmin * orderPerHalamanAdmin)
    : daftarSemua;
  const daftar = daftarHalaman.map(o => {
    const selesai = o.status === 'Selesai';
    const terpilih = selectedOrderKeyForPrint === o.firebaseKey;
    const tombol = (IS_ADMIN && !selesai) ? `<br><button onclick="event.stopPropagation();tandaiSelesai('${o.no}')" style="background:#4CAF50;color:white;border:none;padding:8px 12px;border-radius:8px;margin-top:6px">✅ Tandai Selesai</button>` : '';
    const isi = (o.items || []).map(i => `${i.qty}x ${i.nama}${i.gula && i.gula !== '-' ? ' ('+i.gula+', '+i.es+')' : ''}`).join('<br>');
    return `<div id="order-${o.firebaseKey}" onclick="pilihOrderCetak('${o.firebaseKey}')" style="cursor:pointer;border:2px solid ${terpilih ? '#123F1B' : '#ddd'};background:${terpilih ? '#edf5e9' : '#fff'};padding:10px;border-radius:10px;margin:8px 0">
      <b>${terpilih ? '🔘 ' : '⚪ '}Order #${o.no}</b><br><small>${o.nama} - ${o.meja} - ${o.waktu}</small><br>${isi}<br><b>Total: Rp ${Number(o.total || 0).toLocaleString('id-ID')}</b><br><span style="color:${selesai ? 'blue' : 'green'};font-weight:bold">${selesai ? '🔵 Status: ' + teksStatusSelesai(o) : '🟢 Status: Lagi Disiapin'}</span>${tombol}
    </div>`;
  }).join('');
  const tombolCetak = IS_ADMIN
    ? `<button onclick="cetakStrukOrderBluetooth(selectedOrderKeyForPrint)" ${selectedOrderKeyForPrint ? '' : 'disabled'} style="width:100%;background:${selectedOrderKeyForPrint ? '#123F1B' : '#999'};color:white;border:none;padding:11px 12px;border-radius:8px;margin:8px 0;font-weight:bold">${selectedOrderKeyForPrint ? '🖨️ Cetak Pesanan Terpilih' : 'Pilih satu pesanan untuk dicetak'}</button>`
    : '';
  box.innerHTML = tombolCetak + daftar;
  const info = document.getElementById('pageInfo');
  if (info && IS_ADMIN && document.body.classList.contains('admin-page-riwayat')) {
    info.textContent = 'Halaman ' + halamanRiwayatAdmin + ' dari ' + totalHalaman;
  }
  renderCustomerOrderStatus();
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

  // Jangan tampilkan status kosong sebelum pembacaan awal Firebase selesai.
  if (!firebaseOrderSiap) {
    box.innerHTML = '<p>Memuat status pesanan...</p>';
    return;
  }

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

let kunciOrderDikenal = null;
let konteksSuaraAdmin = null;
let audioAdminSiap = false;
let pesananBelumDilihat = [];

function siapkanAudioAdmin() {
  if (!IS_ADMIN) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx && !konteksSuaraAdmin) konteksSuaraAdmin = new AudioCtx();

    // Panggil resume langsung di dalam event sentuhan/klik pengguna,
    // jangan menundanya dengan await agar Chrome mengenali interaksi tersebut.
    if (konteksSuaraAdmin && konteksSuaraAdmin.state !== "running") {
      const prosesResume = konteksSuaraAdmin.resume();
      if (prosesResume && typeof prosesResume.then === "function") {
        prosesResume.then(() => {
          audioAdminSiap = konteksSuaraAdmin.state === "running";
        }).catch(error => {
          audioAdminSiap = false;
          console.warn("Audio belum diizinkan browser:", error);
        });
      }
    } else if (konteksSuaraAdmin) {
      audioAdminSiap = true;
    }
  } catch (error) {
    audioAdminSiap = false;
    console.warn("Persiapan suara notifikasi gagal:", error);
  }
}

// Tangkap sentuhan pertama di Chrome Android serta klik/keyboard di perangkat lain.
if (IS_ADMIN) {
  document.addEventListener("touchstart", siapkanAudioAdmin, { passive: true });
  document.addEventListener("pointerdown", siapkanAudioAdmin);
  document.addEventListener("keydown", siapkanAudioAdmin);
}
try {
  pesananBelumDilihat = JSON.parse(localStorage.getItem("ozuka_admin_pesanan_baru") || "[]");
  if (!Array.isArray(pesananBelumDilihat)) pesananBelumDilihat = [];
} catch (error) {
  pesananBelumDilihat = [];
}

// Tombol tes manual hanya untuk Admin; tidak menyentuh data pesanan.
function tesSuaraAdmin() {
  if (!IS_ADMIN) return;
  siapkanAudioAdmin();
  bunyikanPesananBaru();
}

if (IS_ADMIN) {
  const tombolTesSuara = document.getElementById("adminTestSoundBtn");
  if (tombolTesSuara) tombolTesSuara.style.display = "inline-block";
}

function tampilkanNotifikasiPesananBaru() {
  const banner = document.getElementById("adminNewOrderAlert");
  if (!banner || !IS_ADMIN) return;
  const jumlah = pesananBelumDilihat.length;
  banner.style.display = jumlah ? "block" : "none";
  banner.textContent = jumlah
    ? "🔔 " + jumlah + (jumlah === 1 ? " pesanan baru belum dicek. Ketuk untuk buka pesanan." : " pesanan baru belum dicek. Ketuk untuk buka pesanan.")
    : "";
}

function bukaPesananBaru() {
  if (!IS_ADMIN || !pesananBelumDilihat.length) return;
  const order = riwayatOrder.slice().reverse().find(o => pesananBelumDilihat.includes(o.firebaseKey));
  if (!order) return;
  pindahHalaman("riwayat");
  pilihOrderCetak(order.firebaseKey);
  const kartu = document.getElementById("order-" + order.firebaseKey);
  if (kartu) kartu.scrollIntoView({ behavior: "smooth", block: "center" });
}

function tandaiNotifikasiDilihat(firebaseKey) {
  if (!IS_ADMIN || !firebaseKey) return;
  pesananBelumDilihat = pesananBelumDilihat.filter(key => key !== firebaseKey);
  try { localStorage.setItem("ozuka_admin_pesanan_baru", JSON.stringify(pesananBelumDilihat)); } catch (error) {}
  tampilkanNotifikasiPesananBaru();
}

function bunyikanPesananBaru() {
  if (!IS_ADMIN) return;

  // Panggil ucapan langsung saat event Firebase diterima, tanpa menunggu
  // AudioContext.resume() yang bisa kehilangan izin autoplay di Chrome Android.
  try {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      for (let i = 0; i < 3; i++) {
        const ucapan = new SpeechSynthesisUtterance("Pesanan baru diterima");
        ucapan.lang = "id-ID";
        ucapan.rate = 0.95;
        window.speechSynthesis.speak(ucapan);
      }
    }
  } catch (error) {
    console.warn("Gagal memutar suara ucapan pesanan:", error);
  }

  const putarNada = () => {
    try {
      if (!konteksSuaraAdmin || konteksSuaraAdmin.state !== "running") return;
      const now = konteksSuaraAdmin.currentTime;
      [0, 0.22, 0.44].forEach((offset, index) => {
        const oscillator = konteksSuaraAdmin.createOscillator();
        const gain = konteksSuaraAdmin.createGain();
        oscillator.frequency.value = index === 1 ? 880 : 660;
        gain.gain.setValueAtTime(0.0001, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.18, now + offset + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.16);
        oscillator.connect(gain);
        gain.connect(konteksSuaraAdmin.destination);
        oscillator.start(now + offset);
        oscillator.stop(now + offset + 0.17);
      });
    } catch (error) {
      console.warn("Gagal memutar nada pesanan:", error);
    }
  };

  try {
    if (konteksSuaraAdmin && konteksSuaraAdmin.state === "running") {
      putarNada();
    } else if (konteksSuaraAdmin) {
      // Coba pulihkan audio; jika browser menolak, ucapan/banner tetap berjalan.
      konteksSuaraAdmin.resume().then(putarNada).catch(error => {
        console.warn("Audio otomatis diblokir browser:", error);
      });
    }
  } catch (error) {
    console.warn("Gagal menyiapkan nada pesanan:", error);
  }
}

let listenerRiwayatTerpasang = false;

function muatRiwayatOrder() {
  if (!db || listenerRiwayatTerpasang) return;
  listenerRiwayatTerpasang = true;
  db.ref("orders").on("value", snap => {
    const data = snap.val() || {};
    firebaseOrderSiap = true;
    const kunciSekarang = Object.keys(data);

    // Sinkronkan notifikasi tersimpan dengan pesanan yang benar-benar masih ada di Firebase.
    if (IS_ADMIN) {
      // Pesanan yang sudah ditandai selesai di Firebase tidak boleh memunculkan notifikasi lagi.
      pesananBelumDilihat = pesananBelumDilihat.filter(key => kunciSekarang.includes(key) && data[key] && data[key].status !== "Selesai");
      try { localStorage.setItem("ozuka_admin_pesanan_baru", JSON.stringify(pesananBelumDilihat)); } catch (error) {}
    }

    if (IS_ADMIN) {
      // Simpan daftar order yang pernah diketahui agar order saat Admin offline
      // tetap terdeteksi ketika halaman Admin dibuka kembali.
      let kunciDikenalTersimpan = null;
      try {
        const tersimpan = localStorage.getItem("ozuka_admin_order_keys_dikenal");
        if (tersimpan !== null) {
          const parsed = JSON.parse(tersimpan);
          if (Array.isArray(parsed)) kunciDikenalTersimpan = parsed;
        }
      } catch (error) {}

      if (kunciDikenalTersimpan === null) {
        // Pemasangan pertama: jadikan riwayat yang sudah ada sebagai baseline,
        // supaya pesanan lama tidak tiba-tiba dianggap baru.
        try { localStorage.setItem("ozuka_admin_order_keys_dikenal", JSON.stringify(kunciSekarang)); } catch (error) {}
      } else {
        const kunciBaru = kunciSekarang.filter(key => !kunciDikenalTersimpan.includes(key) && data[key] && data[key].status !== "Selesai");
        if (kunciBaru.length) {
          pesananBelumDilihat = Array.from(new Set([...pesananBelumDilihat, ...kunciBaru]));
          try { localStorage.setItem("ozuka_admin_pesanan_baru", JSON.stringify(pesananBelumDilihat)); } catch (error) {}
          bunyikanPesananBaru();
        }
        try { localStorage.setItem("ozuka_admin_order_keys_dikenal", JSON.stringify(kunciSekarang)); } catch (error) {}
      }
    }
    kunciOrderDikenal = kunciSekarang;
    riwayatOrder = Object.entries(data).map(([key, o], index) => ({
      ...o,
      firebaseKey: key,
      no: o.no || index + 1,
      waktu: o.waktu || (o.timestamp ? new Date(o.timestamp).toLocaleString("id-ID") : "-")
    })).sort((a,b) => (a.timestamp || 0) - (b.timestamp || 0));
    nomorOrder = riwayatOrder.length + 1;
    renderRiwayat();
    renderOrders();
    tampilkanNotifikasiPesananBaru();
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
  if (!o) { ozukaAlert("Data pesanan tidak ditemukan."); return; }
  const items = Array.isArray(o.items) ? o.items : [];
  if (!items.length) { ozukaAlert("Detail item pesanan ini tidak tersedia."); return; }
  const garis = "--------------------------------";
  const waktuStruk = o.timestamp ? new Date(o.timestamp).toLocaleDateString("id-ID") + " " + new Date(o.timestamp).toLocaleTimeString("id-ID", { hour12: false }) : (o.waktu || "-").replace(",", "");
  const noStruk = o.noStruk || String(Number(o.timestamp || Date.now()) % 1000000).padStart(6, "0");
  const rupiah = angka => "Rp. " + Number(angka || 0).toLocaleString("en-US");
  const rataTengah = "\x1B\x61\x01";
  const rataKiri = "\x1B\x61\x00";
  const rataKanan = "\x1B\x61\x02";
  let isi = rataTengah + "OZUKA-FE\n" + "Jln. Hos Cokroaminoto No. 73\n" + "(Lantai 2 Local Barbershop)\n" + "Cianjur - 43214\n";
  isi += rataKiri + garis + "\n";
  isi += "Nama : " + (o.nama || "Customer") + "\n" + (o.meja || "-") + "\n" + "Waktu : " + waktuStruk + "\n" + garis + "\n";
  for (const item of items) {
    const qty = Number(item.qty || 0);
    const harga = Number(item.harga || 0);
    isi += (item.nama || "Menu") + " x" + qty + "\n";
    if (item.gula && item.gula !== "-") isi += "  " + item.gula + " - " + (item.es || "-") + "\n";
    isi += rupiah(harga * qty) + "\n";
  }
  isi += rataKiri + garis + "\n";
  isi += rataKiri + "TOTAL : " + rupiah(o.total) + "\n";
  isi += rataKiri + "No.Struk : " + noStruk + "\n\n";
  isi += rataTengah + "** Terima Kasih **\nBuka Setiap Hari\nPkl 08:00 - 20:00\n\n\n";
  try {
    if (!navigator.bluetooth) { ozukaAlert("HP ini tidak mendukung Bluetooth Web. Coba buka di Chrome Android."); return; }
    const device = await navigator.bluetooth.requestDevice({ acceptAllDevices: true, optionalServices: ["000018f0-0000-1000-8000-00805f9b34fb", "0000ff00-0000-1000-8000-00805f9b34fb"] });
    const server = await device.gatt.connect();
    const services = await server.getPrimaryServices();
    let charToUse = null;
    for (const service of services) {
      const chars = await service.getCharacteristics();
      for (const ch of chars) { if (ch.properties.write || ch.properties.writeWithoutResponse) { charToUse = ch; break; } }
      if (charToUse) break;
    }
    if (!charToUse) { ozukaAlert("Printer terhubung, tetapi tidak ditemukan jalur cetak."); return; }
    const data = new TextEncoder().encode(isi);
    for (let i = 0; i < data.length; i += 20) {
      const chunk = data.slice(i, i + 20);
      if (charToUse.properties.writeWithoutResponse) await charToUse.writeValueWithoutResponse(chunk);
      else await charToUse.writeValue(chunk);
    }
    ozukaAlert("Struk No. " + noStruk + " berhasil dikirim ke printer!");
  } catch (e) { ozukaAlert("Gagal mencetak / koneksi dibatalkan: " + e.message); }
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

// Riwayat pesanan menggunakan Firebase sebagai sumber utama.
// Jangan pulihkan salinan localStorage lama karena dapat memunculkan pesanan yang sudah dihapus.
localStorage.removeItem('ozuka_riwayat');
localStorage.removeItem('ozuka_riwayat2');
let savedNomor = localStorage.getItem('ozuka_nomor');
if (savedNomor) { nomorOrder = parseInt(savedNomor); }

function toggleAdminSidebar() {
  if (!IS_ADMIN) return;
  const sidebar = document.getElementById('adminSidebar');
  const backdrop = document.getElementById('adminSidebarBackdrop');
  const tombol = document.getElementById('adminSidebarToggle');
  if (!sidebar || !backdrop) return;
  const terbuka = !sidebar.classList.contains('open');
  sidebar.classList.toggle('open', terbuka);
  backdrop.classList.toggle('show', terbuka);
  if (tombol) {
    tombol.classList.toggle('open', terbuka);
    tombol.textContent = terbuka ? '✕' : '☰';
    tombol.setAttribute('aria-label', terbuka ? 'Tutup menu Admin' : 'Buka menu Admin');
    tombol.setAttribute('aria-expanded', String(terbuka));
  }
}

function tutupAdminSidebar() {
  const sidebar = document.getElementById('adminSidebar');
  const backdrop = document.getElementById('adminSidebarBackdrop');
  const tombol = document.getElementById('adminSidebarToggle');
  if (sidebar) sidebar.classList.remove('open');
  if (backdrop) backdrop.classList.remove('show');
  if (tombol) {
    tombol.classList.remove('open');
    tombol.textContent = '☰';
    tombol.setAttribute('aria-label', 'Buka menu Admin');
    tombol.setAttribute('aria-expanded', 'false');
  }
}

function sinkronkanNavigasiAdmin(nama) {
  document.querySelectorAll('[data-admin-page]').forEach(tombol => {
    tombol.classList.toggle('active', tombol.getAttribute('data-admin-page') === nama);
  });
}

function navigasiAdmin(nama) {
  if (!IS_ADMIN || !['menu', 'stock', 'riwayat', 'sesi'].includes(nama)) return;
  pindahHalaman(nama);
  tutupAdminSidebar();
}

function pindahHalaman(nama) {
  // Simpan tab terakhir agar tetap terbuka setelah halaman di-refresh.
  if (nama === 'sesi') halamanSesiAdmin = 1;
  if (nama === 'riwayat') halamanRiwayatAdmin = 1;
  if (IS_ADMIN) localStorage.setItem('ozuka_halaman_admin', nama);

  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const tombolAktif = document.querySelector('.nav-btn[onclick="pindahHalaman(\'' + nama + '\')"]');
  if (tombolAktif) tombolAktif.classList.add('active');

  document.getElementById('page-riwayat').style.display = nama === 'riwayat' ? 'block' : 'none';
  document.getElementById('page-stock').style.display = nama === 'stock' ? 'block' : 'none';
  const halamanSesi = document.getElementById('page-sesi');
  if (halamanSesi) halamanSesi.style.display = nama === 'sesi' ? 'block' : 'none';
  if (IS_ADMIN && nama === 'sesi') tampilkanManajemenSesi();
  document.querySelector('.kat-bar').style.display = nama === 'menu' ? 'flex' : 'none';
  document.getElementById('menu').style.display = nama === 'menu' ? '' : 'none';
  if (IS_ADMIN) {
    document.body.classList.toggle('admin-page-stock', nama === 'stock');
    document.body.classList.toggle('admin-page-riwayat', nama === 'riwayat');
    document.body.classList.toggle('admin-page-sesi', nama === 'sesi');
    sinkronkanNavigasiAdmin(nama);
  }
}

function pulihkanHalamanAdmin() {
  if (!IS_ADMIN) return;
  halamanSesiAdmin = 1;
  halamanRiwayatAdmin = 1;
  const terakhir = localStorage.getItem('ozuka_halaman_admin');
  const halaman = ['menu', 'stock', 'riwayat', 'sesi'].includes(terakhir) ? terakhir : 'menu';
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const tombolAktif = document.querySelector('.nav-btn[onclick="pindahHalaman(\'' + halaman + '\')"]');
  if (tombolAktif) tombolAktif.classList.add('active');
  document.getElementById('page-riwayat').style.display = halaman === 'riwayat' ? 'block' : 'none';
  document.getElementById('page-stock').style.display = halaman === 'stock' ? 'block' : 'none';
  const halamanSesi = document.getElementById('page-sesi');
  if (halamanSesi) halamanSesi.style.display = halaman === 'sesi' ? 'block' : 'none';
  if (halaman === 'sesi') tampilkanManajemenSesi();
  document.querySelector('.kat-bar').style.display = halaman === 'menu' ? 'flex' : 'none';
  document.getElementById('menu').style.display = halaman === 'menu' ? '' : 'none';
  document.body.classList.toggle('admin-page-stock', halaman === 'stock');
  document.body.classList.toggle('admin-page-riwayat', halaman === 'riwayat');
  document.body.classList.toggle('admin-page-sesi', halaman === 'sesi');
  sinkronkanNavigasiAdmin(halaman);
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


function tampilkanPopupRiwayatSukses() {
  const popup = document.getElementById('popupRiwayatSukses');
  if (popup) popup.classList.add('show');
}

function tutupPopupRiwayatSukses() {
  const popup = document.getElementById('popupRiwayatSukses');
  if (popup) popup.classList.remove('show');
}

function hapusRiwayat() {
  if (!IS_ADMIN) return;
  if (!db) {
    ozukaAlert('Database belum tersambung. Riwayat belum dihapus.');
    return;
  }
  const popup = document.getElementById('popupKonfirmasiHapusRiwayat');
  if (popup) popup.classList.add('show');
}

function tutupPopupKonfirmasiHapusRiwayat() {
  const popup = document.getElementById('popupKonfirmasiHapusRiwayat');
  if (popup) popup.classList.remove('show');
}

async function konfirmasiHapusRiwayat() {
  if (!IS_ADMIN || !db) return;
  tutupPopupKonfirmasiHapusRiwayat();
  try {
    await db.ref('orders').remove();
    riwayatOrder = [];
    selectedOrderKeyForPrint = '';
    pesananBelumDilihat = [];
    localStorage.setItem('ozuka_admin_pesanan_baru', '[]');
    localStorage.removeItem('ozuka_riwayat');
    localStorage.removeItem('ozuka_riwayat2');
    renderRiwayat();
    renderOrders();
    tampilkanNotifikasiPesananBaru();
    tampilkanPopupRiwayatSukses();
  } catch (error) {
    console.error('Gagal menghapus riwayat Firebase:', error);
    ozukaAlert('Riwayat gagal dihapus. Coba lagi setelah koneksi tersedia.');
  }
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
  let badge = document.getElementById('adminBadge');
  if (badge) badge.style.display = 'block';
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

function kirimPin() {
  var pin = document.getElementById('pin-input').value;
  tutupPin();
  if (pin === '778878') {
    window.location.href = window.location.pathname + '?oz-adm';
  } else if (pin !== '') {
    ozukaAlert('PIN salah! ❌');
  }
}


// Pulihkan tab Admin terakhir setelah halaman selesai dimuat.
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', pulihkanHalamanAdmin);
} else {
  pulihkanHalamanAdmin();
}


// --- SESI PELANGGAN (MODE GRATIS FIREBASE SPARK) ---
const DURASI_SESI_PELANGGAN = 2 * 60 * 60 * 1000;
const KUNCI_SESI_PELANGGAN = "ozuka_customer_session_v1";
let timerPantauSesiPelanggan = null;

function waktuTutupToko(hariIni = new Date()) {
  const tutup = new Date(hariIni);
  tutup.setHours(20, 0, 0, 0);
  return tutup.getTime();
}
function tokoSedangBuka(sekarang = new Date()) {
  return sekarang.getHours() >= 8 && sekarang.getHours() < 20;
}
function bacaSesiPelanggan() {
  try {
    const sesi = JSON.parse(localStorage.getItem(KUNCI_SESI_PELANGGAN) || "null");
    return sesi && Number.isFinite(Number(sesi.mulai)) && Number.isFinite(Number(sesi.berakhir)) ? sesi : null;
  } catch (_) { return null; }
}
function sesiPelangganAktif() {
  if (IS_ADMIN) return true;
  const sesi = bacaSesiPelanggan();
  return !!(sesi && Date.now() < Number(sesi.berakhir) &&
    new Date(Number(sesi.mulai)).toDateString() === new Date().toDateString());
}
function catatSesiPelanggan(sesi) {
  if (!db || !sesi || !sesi.id) return;
  const sekarang = Date.now();
  db.ref('sessions/' + sesi.id).update({
    mulai: Number(sesi.mulai),
    berakhir: Number(sesi.berakhir),
    terakhirAktif: sekarang,
    status: sekarang < Number(sesi.berakhir) ? 'aktif' : 'kedaluwarsa'
  }).catch(error => console.warn('Gagal mencatat sesi pelanggan:', error));
}
let timerHeartbeatSesi = null;
function mulaiHeartbeatSesi() {
  if (IS_ADMIN || timerHeartbeatSesi) return;
  const kirim = () => {
    const sesi = bacaSesiPelanggan();
    if (sesi && sesi.id && sesiPelangganAktif()) catatSesiPelanggan(sesi);
  };
  kirim();
  timerHeartbeatSesi = setInterval(kirim, 30000);
}
let listenerManajemenSesi = null;
let daftarSesiAdmin = [];
let halamanSesiAdmin = 1;
const sesiPerHalaman = 5;
let halamanRiwayatAdmin = 1;
const orderPerHalamanAdmin = 5;

function renderHalamanSesiAdmin() {
  const el = document.getElementById('isiSesi');
  if (!el) return;
  const totalHalaman = Math.max(1, Math.ceil(daftarSesiAdmin.length / sesiPerHalaman));
  halamanSesiAdmin = Math.min(Math.max(1, halamanSesiAdmin), totalHalaman);
  const mulaiIndex = (halamanSesiAdmin - 1) * sesiPerHalaman;
  const daftarHalaman = daftarSesiAdmin.slice(mulaiIndex, mulaiIndex + sesiPerHalaman);
  if (!daftarSesiAdmin.length) {
    el.innerHTML = '<p style="text-align:center;color:#667066;padding:24px 8px">Belum ada sesi pelanggan yang tercatat.</p>';
  } else {
    const sekarang = Date.now();
    const waktu = n => n ? new Date(n).toLocaleString('id-ID', { dateStyle:'short', timeStyle:'short' }) : '-';
    el.innerHTML = daftarHalaman.map(sesi => {
      const mulai = Number(sesi.mulai || 0);
      const akhir = Number(sesi.berakhir || 0);
      const aktif = akhir > sekarang;
      const baruAktif = aktif && sekarang - Number(sesi.terakhirAktif || mulai) < 120000;
      const status = aktif ? (baruAktif ? 'AKTIF' : 'MASIH BERLAKU · TIDAK AKTIF') : 'KEDALUWARSA';
      const warna = aktif ? '#18733a' : '#8a4b28';
      return '<article class="session-card"><div class="session-card-head"><strong>Sesi ' + String(sesi.id).slice(0,8) + '</strong><b style="color:' + warna + '">' + status + '</b></div><div class="session-meta">Mulai: ' + waktu(mulai) + '</div><div class="session-meta">Terakhir aktif: ' + waktu(Number(sesi.terakhirAktif || mulai)) + '</div><div class="session-meta">Berakhir: ' + waktu(akhir) + '</div></article>';
    }).join('');
  }
  const info = document.getElementById('pageInfo');
  if (info) info.textContent = 'Halaman ' + halamanSesiAdmin + ' dari ' + totalHalaman;
}

function tampilkanManajemenSesi() {
  if (!IS_ADMIN || !db) return;
  if (listenerManajemenSesi) { renderHalamanSesiAdmin(); return; }
  listenerManajemenSesi = db.ref('sessions').on('value', snap => {
    const data = snap.val() || {};
    daftarSesiAdmin = Object.entries(data).map(([id, sesi]) => ({ id, ...(sesi || {}) }))
      .sort((a,b) => Number(b.mulai || 0) - Number(a.mulai || 0));
    const totalHalaman = Math.max(1, Math.ceil(daftarSesiAdmin.length / sesiPerHalaman));
    halamanSesiAdmin = Math.min(halamanSesiAdmin, totalHalaman);
    renderHalamanSesiAdmin();
  }, error => console.warn('Gagal memuat manajemen sesi:', error));
}

function mulaiSesiPelanggan() {
  const sekarang = new Date();
  if (!tokoSedangBuka(sekarang)) {
    tampilkanGerbangSesiPelanggan();
    return;
  }
  const mulai = sekarang.getTime();
  const berakhir = Math.min(mulai + DURASI_SESI_PELANGGAN, waktuTutupToko(sekarang));
  const id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : ('sesi-' + mulai + '-' + Math.random().toString(36).slice(2, 10));
  const sesi = { id, mulai, berakhir };
  localStorage.setItem(KUNCI_SESI_PELANGGAN, JSON.stringify(sesi));
  catatSesiPelanggan(sesi);
  perbaruiGerbangSesiPelanggan();
}
function tampilkanGerbangSesiPelanggan() {
  if (IS_ADMIN) return;
  let gate = document.getElementById("ozukaSessionGate");
  if (!gate) {
    gate = document.createElement("div");
    gate.id = "ozukaSessionGate";
    gate.style.cssText = "position:fixed;inset:0;z-index:100000;background:rgba(8,24,12,.88);display:flex;align-items:center;justify-content:center;padding:22px";
    gate.innerHTML = '<div style="width:100%;max-width:360px;background:#fff;border-radius:18px;padding:25px 20px;text-align:center;color:#183b20;box-shadow:0 12px 40px rgba(0,0,0,.25)"><div style="font-size:38px">⏱️</div><h2 id="ozukaSessionTitle" style="margin:8px 0">Sesi pelanggan berakhir</h2><p id="ozukaSessionMessage" style="font-size:14px;line-height:1.5;color:#56645a">Keranjang kamu tetap tersimpan. Scan QR di restoran untuk memulai sesi baru.</p><button id="ozukaStartSession" onclick="ingatkanScanQrUlang()" style="width:100%;padding:13px;border:0;border-radius:10px;background:#123f1b;color:#fff;font-weight:bold;font-size:15px">Scan QR di Restoran</button></div>';
    document.body.appendChild(gate);
  }
  const buka = tokoSedangBuka();
  const title = document.getElementById("ozukaSessionTitle");
  const message = document.getElementById("ozukaSessionMessage");
  const button = document.getElementById("ozukaStartSession");
  if (title) title.textContent = buka ? "Sesi pelanggan berakhir" : "OZUKA-FE sedang tutup";
  if (message) message.textContent = buka
    ? "Waktu sesi kamu sudah habis. Keranjang tetap tersimpan. Scan QR di restoran untuk memulai sesi baru."
    : "Jam operasional OZUKA-FE pukul 08.00–20.00. Keranjang kamu tetap tersimpan. Scan QR saat toko sudah buka.";
  if (button) {
    button.style.display = buka ? "block" : "none";
    button.disabled = !buka;
    button.textContent = "Scan QR di Restoran";
  }
  gate.style.display = "flex";
}
function perbaruiGerbangSesiPelanggan() {
  if (IS_ADMIN) return;
  if (sesiPelangganAktif()) {
    const gate = document.getElementById("ozukaSessionGate");
    if (gate) gate.style.display = "none";
  } else tampilkanGerbangSesiPelanggan();
}
let scannerHtml5OZUKA = null;
let scannerAktifOZUKA = false;
let qrSedangDiprosesOZUKA = false;

async function tutupScannerOZUKA() {
  scannerAktifOZUKA = false;
  const scanner = scannerHtml5OZUKA;
  scannerHtml5OZUKA = null;
  if (scanner) {
    try {
      if (scanner.isScanning) await scanner.stop();
      scanner.clear();
    } catch (error) {
      console.warn("Penutupan kamera scanner:", error);
    }
  }
  const modal = document.getElementById("ozukaQrScanner");
  if (modal) modal.remove();
}

async function ingatkanScanQrUlang() {
  if (scannerHtml5OZUKA) return;

  let modal = document.getElementById("ozukaQrScanner");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "ozukaQrScanner";
    modal.style.cssText = "position:fixed;inset:0;z-index:100001;background:rgba(5,20,10,.88);display:flex;align-items:center;justify-content:center;padding:16px;overflow-y:auto;box-sizing:border-box";
    modal.innerHTML = '<div style="width:100%;max-width:390px;max-height:90vh;overflow-y:auto;background:#fff;border-radius:22px;padding:20px 18px;color:#183b20;text-align:center;box-shadow:0 15px 45px rgba(0,0,0,.3);box-sizing:border-box"><div style="width:54px;height:6px;border-radius:9px;background:#e5eadf;margin:0 auto 17px"></div><div style="font-size:22px;font-weight:800;margin-bottom:7px">Scan QR OZUKA</div><p style="font-size:14px;line-height:1.5;color:#5d6b60;margin:0 0 15px">Arahkan kamera belakang ke QR yang tersedia di restoran.</p><div id="ozukaQrReader" style="width:100%;min-height:210px;overflow:hidden;border-radius:15px;background:#101810"></div><div id="ozukaScannerStatus" role="status" aria-live="polite" style="font-size:13px;line-height:1.5;color:#526456;background:#f2f5ed;border-radius:12px;padding:12px;margin:13px 0;text-align:left">Menyiapkan kamera...</div><button id="ozukaScannerRetry" type="button" onclick="ingatkanScanQrUlang()" style="width:100%;padding:13px;border:0;border-radius:12px;background:#123f1b;color:#fff;font-weight:700;font-size:15px;margin-bottom:9px">Coba Lagi</button><button type="button" onclick="tutupScannerOZUKA()" style="width:100%;padding:12px;border:0;border-radius:12px;background:#e8eee5;color:#183b20;font-weight:700;font-size:15px">Tutup</button></div>';
    document.body.appendChild(modal);
  }

  const status = document.getElementById("ozukaScannerStatus");
  const tombolCoba = document.getElementById("ozukaScannerRetry");
  const tampilkanStatus = pesan => { if (status) status.textContent = pesan; };
  if (!window.isSecureContext || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    tampilkanStatus("Kamera tidak tersedia di browser ini. Buka OZUKA melalui Chrome atau Safari dengan koneksi HTTPS.");
    return;
  }
  if (typeof window.Html5Qrcode !== "function") {
    tampilkanStatus("Pemindai belum berhasil dimuat. Periksa koneksi internet, lalu tekan Coba Lagi.");
    return;
  }

  try {
    if (tombolCoba) tombolCoba.disabled = true;
    tampilkanStatus("Meminta izin kamera. Jika muncul pertanyaan dari browser, pilih Izinkan.");
    qrSedangDiprosesOZUKA = false;
    scannerAktifOZUKA = true;
    scannerHtml5OZUKA = new Html5Qrcode("ozukaQrReader", { verbose: false });
    await scannerHtml5OZUKA.start(
      { facingMode: "environment" },
      { fps: 10, qrbox: { width: 230, height: 230 }, aspectRatio: 1.0 },
      async decodedText => {
        if (!scannerAktifOZUKA || qrSedangDiprosesOZUKA) return;
        let tujuan;
        try { tujuan = new URL(String(decodedText || "").trim()); } catch (_) { tujuan = null; }
        if (tujuan && tujuan.origin === window.location.origin && tujuan.searchParams.get("ozuka-scan") === "1") {
          qrSedangDiprosesOZUKA = true;
          scannerAktifOZUKA = false;
          await tutupScannerOZUKA();
          window.location.href = tujuan.href;
          return;
        }
        tampilkanStatus("QR ini bukan QR sesi OZUKA. Scan QR yang tersedia di restoran.");
      },
      () => {}
    );
    if (tombolCoba) tombolCoba.style.display = "none";
    if (status && scannerAktifOZUKA) {
      status.style.textAlign = "center";
      tampilkanStatus("Kamera aktif. Arahkan ke QR OZUKA-FE.");
    }
  } catch (error) {
    console.error("Kamera scanner OZUKA gagal:", error);
    scannerAktifOZUKA = false;
    const scanner = scannerHtml5OZUKA;
    scannerHtml5OZUKA = null;
    if (scanner) {
      try { if (scanner.isScanning) await scanner.stop(); scanner.clear(); } catch (_) {}
    }
    if (tombolCoba) {
      tombolCoba.disabled = false;
      tombolCoba.style.display = "block";
    }
    tampilkanStatus("Kamera belum bisa dibuka. Tutup dulu ikon aplikasi mengambang (misalnya Shopee Partner/Grab Merchant), lalu izinkan Kamera untuk situs ini di pengaturan browser. Setelah itu tekan Coba Lagi.");
  }
}
function inisialisasiSesiPelanggan() {
  if (IS_ADMIN) return;
  const url = new URL(window.location.href);
  const scanQrValid = url.searchParams.get("ozuka-scan") === "1";
  if (scanQrValid) {
    // Hapus penanda scan dari address bar agar refresh biasa tidak memulai sesi lagi.
    url.searchParams.delete("ozuka-scan");
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    if (tokoSedangBuka()) { mulaiSesiPelanggan(); mulaiHeartbeatSesi(); }
    else tampilkanGerbangSesiPelanggan();
  } else if (sesiPelangganAktif()) {
    const sesiLama = bacaSesiPelanggan();
    if (sesiLama && !sesiLama.id) {
      sesiLama.id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : ('sesi-' + sesiLama.mulai + '-' + Math.random().toString(36).slice(2, 10));
      localStorage.setItem(KUNCI_SESI_PELANGGAN, JSON.stringify(sesiLama));
    }
    catatSesiPelanggan(sesiLama);
    mulaiHeartbeatSesi();
    perbaruiGerbangSesiPelanggan();
  } else {
    tampilkanGerbangSesiPelanggan();
  }
  if (!timerPantauSesiPelanggan) timerPantauSesiPelanggan = setInterval(perbaruiGerbangSesiPelanggan, 15000);
  window.addEventListener("focus", perbaruiGerbangSesiPelanggan);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) perbaruiGerbangSesiPelanggan(); });
}
if (!IS_ADMIN) {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inisialisasiSesiPelanggan, { once: true });
  else inisialisasiSesiPelanggan();
}


// --- NOTIFIKASI PUSH ADMIN VIA FIREBASE CLOUD MESSAGING ---
const OZUKA_VAPID_PUBLIC_KEY = "BHuNk7Npyzbmzx861-TPrNAmruXCvJ3YtFnooGZ7ym9RRkhqBbzOkCXJKANLw-TlyhYu91zQBapxvJZSvPYKjs0";
let ozukaMessagingAdmin = null;
let ozukaPushListenerTerpasang = false;
let ozukaPushSedangDipulihkan = false;

function popupNotifikasiAdmin(judul, pesan, sukses = true) {
  const lama = document.getElementById("ozukaPushInfoPopup");
  if (lama) lama.remove();
  const overlay = document.createElement("div");
  overlay.id = "ozukaPushInfoPopup";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.style.cssText = "position:fixed;inset:0;z-index:100020;background:rgba(10,25,13,.62);display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box";
  const warna = sukses ? "#287a3d" : "#a85b16";
  const ikon = sukses ? "✓" : "!";
  overlay.innerHTML = '<div style="width:100%;max-width:340px;background:#fff;border-radius:20px;padding:25px 22px 20px;box-sizing:border-box;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.25)">' +
    '<div style="width:58px;height:58px;margin:0 auto 14px;border-radius:50%;background:' + (sukses ? "#e8f4e9" : "#fff2df") + ';color:' + warna + ';display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800">' + ikon + '</div>' +
    '<h2 style="margin:0 0 9px;color:#173b20;font-size:20px">' + judul + '</h2>' +
    '<p style="margin:0 0 20px;color:#627064;font-size:14px;line-height:1.55;white-space:pre-line">' + pesan + '</p>' +
    '<button type="button" style="width:100%;padding:13px;border:0;border-radius:12px;background:#174b25;color:#fff;font-weight:700;font-size:15px">Mengerti</button></div>';
  overlay.querySelector("button").addEventListener("click", () => overlay.remove());
  overlay.addEventListener("click", e => { if (e.target === overlay) overlay.remove(); });
  document.body.appendChild(overlay);
}

function aturTampilanTombolPush(teks, aktif = false, nonaktif = false) {
  const tombol = document.getElementById("adminEnablePush");
  if (!tombol) return;
  tombol.style.display = "block";
  tombol.textContent = teks;
  tombol.style.background = aktif ? "#287a3d" : "#123f1b";
  tombol.disabled = !!nonaktif;
  tombol.setAttribute("aria-live", "polite");
}

async function simpanTokenPushAdmin(token) {
  const tokenLama = localStorage.getItem("ozuka_admin_fcm_token");
  let key = localStorage.getItem("ozuka_admin_fcm_token_key");
  if (!key || tokenLama !== token) {
    // Cari token yang sama terlebih dahulu agar refresh/perubahan localStorage tidak membuat duplikat.
    const hasil = await db.ref("adminFcmTokens").orderByChild("token").equalTo(token).once("value");
    if (hasil.exists()) key = Object.keys(hasil.val())[0];
    else {
      const refBaru = db.ref("adminFcmTokens").push();
      key = refBaru.key;
    }
  }
  await db.ref("adminFcmTokens/" + key).update({
    token,
    device: navigator.userAgent,
    platform: "web",
    updatedAt: Date.now(),
    active: true
  });
  localStorage.setItem("ozuka_admin_fcm_token_key", key);
  localStorage.setItem("ozuka_admin_fcm_token", token);
}

function pasangListenerPushAdmin() {
  if (ozukaPushListenerTerpasang || !ozukaMessagingAdmin) return;
  ozukaMessagingAdmin.onMessage(payload => {
    const n = payload.notification || {};
    if (Notification.permission === "granted" && "serviceWorker" in navigator) {
      navigator.serviceWorker.ready.then(reg => reg.showNotification(
        n.title || "Pesanan Baru - OZUKA",
        { body: n.body || "Pesanan baru diterima.", icon: "./ozuka-admin-icon.svg", tag: "ozuka-pesanan-baru" }
      )).catch(error => console.warn("Notifikasi saat halaman terbuka:", error));
    }
  });
  ozukaPushListenerTerpasang = true;
}

async function siapkanTokenPushAdmin(tampilkanPopup = false) {
  if (!db) throw new Error("Firebase Database belum tersambung.");
  const didukung = await firebase.messaging.isSupported();
  if (!didukung) throw new Error("Browser ini belum mendukung notifikasi web.");
  const registrasi = await navigator.serviceWorker.register("./sw-admin.js", { scope: "./" });
  await navigator.serviceWorker.ready;
  ozukaMessagingAdmin = firebase.messaging();
  const token = await ozukaMessagingAdmin.getToken({
    vapidKey: OZUKA_VAPID_PUBLIC_KEY,
    serviceWorkerRegistration: registrasi
  });
  if (!token) throw new Error("Token notifikasi belum berhasil dibuat. Coba aktifkan kembali.");
  await simpanTokenPushAdmin(token);
  pasangListenerPushAdmin();
  aturTampilanTombolPush("✓ Notifikasi Aktif di HP Ini", true, false);
  if (tampilkanPopup) popupNotifikasiAdmin("Notifikasi berhasil aktif", "HP ini sudah terdaftar untuk menerima pemberitahuan pesanan baru.", true);
}

async function pulihkanStatusNotifikasiAdmin() {
  if (!IS_ADMIN || ozukaPushSedangDipulihkan) return;
  ozukaPushSedangDipulihkan = true;
  if (!("serviceWorker" in navigator) || !("Notification" in window) || !window.firebase || !firebase.messaging) {
    aturTampilanTombolPush("Notifikasi tidak didukung browser ini", false, true);
    ozukaPushSedangDipulihkan = false;
    return;
  }
  if (Notification.permission === "granted") {
    aturTampilanTombolPush("Memeriksa notifikasi...", false, true);
    try {
      await siapkanTokenPushAdmin(false);
    } catch (error) {
      console.warn("Pemulihan token notifikasi:", error);
      aturTampilanTombolPush("↻ Perbarui Notifikasi", false, false);
    }
  } else if (Notification.permission === "denied") {
    aturTampilanTombolPush("Izin notifikasi diblokir — buka setelan Chrome", false, false);
  } else {
    aturTampilanTombolPush("🔔 Aktifkan Notifikasi di HP Ini", false, false);
  }
  ozukaPushSedangDipulihkan = false;
}

async function aktifkanNotifikasiAdmin() {
  if (!IS_ADMIN) return;
  if (!( "serviceWorker" in navigator) || !( "Notification" in window) || !window.firebase || !firebase.messaging) {
    popupNotifikasiAdmin("Browser belum mendukung", "Gunakan Chrome terbaru dan pastikan halaman OZUKA dibuka melalui HTTPS.", false);
    return;
  }
  aturTampilanTombolPush("Mengaktifkan notifikasi...", false, true);
  try {
    if (Notification.permission === "denied") {
      throw new Error("Izin notifikasi sedang diblokir oleh Chrome. Buka Setelan Situs > Notifikasi, ubah menjadi Izinkan, lalu muat ulang halaman OZUKA.");
    }
    if (Notification.permission !== "granted") {
      const izin = await Notification.requestPermission();
      if (izin !== "granted") throw new Error("Izin notifikasi belum diberikan. Pilih Izinkan pada pertanyaan dari Chrome.");
    }
    await siapkanTokenPushAdmin(false);
    popupNotifikasiAdmin("Notifikasi berhasil aktif", "HP ini sudah terdaftar untuk menerima pemberitahuan pesanan baru.", true);
  } catch (error) {
    console.error("Aktivasi FCM Admin gagal:", error);
    aturTampilanTombolPush("🔔 Coba Aktifkan Lagi", false, false);
    popupNotifikasiAdmin("Notifikasi belum aktif", error.message || "Terjadi kendala saat mengaktifkan notifikasi.", false);
  }
}

if (IS_ADMIN) {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", pulihkanStatusNotifikasiAdmin, { once: true });
  } else {
    pulihkanStatusNotifikasiAdmin();
  }
}