const NO_WA = "6288809391903";
const IS_ADMIN = new URLSearchParams(window.location.search).get('admin') === '1';
if(IS_ADMIN){
  document.getElementById('menu').classList.add('show');
  document.getElementById('menu').classList.add('show');
}
const IMG_MIE="https://images.unsplash.com/photo-1585032226651-759b368d7246?w=300";
const IMG_NASI="https://images.unsplash.com/photo-1512058564366-18510be2db19?w=300";
const IMG_AYAM="https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=300";
const IMG_SNACK="https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300";
const IMG_WINGS="https://images.unsplash.com/photo-1608039755401-742074f0548d?w=300";
const IMG_KOPI="https://images.unsplash.com/photo-1541167760496-1628856ab772?w=300";

const menus=[
  // --- MINUMAN BARU OZUKA-FE ---
 {id:80,kat:"Minuman",nama:"Thai Tea Milkshake",desc:"Thai Tea creamy + milkshake lembut",harga:12000,img:"https://images.unsplash.com/photo-1553787499-6f9133860278?w=300"},
 {id:81,kat:"Minuman",nama:"Green Tea Milkshake",desc:"Green tea + susu creamy",harga:12000,img:"https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=300"},
 {id:82,kat:"Minuman",nama:"Choco Oreo Milkshake",desc:"Coklat + Oreo diblender halus",harga:12000,img:"https://images.unsplash.com/photo-1577805947697-89e18249d767?w=300"},
 {id:83,kat:"Minuman",nama:"Strawberry Shake",desc:"Strawberry segar + susu",harga:12000,img:"https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=300"},
 {id:84,kat:"Minuman",nama:"Americano (Hot)",desc:"Hot Americano, bold & pahit nikmat",harga:15000,img:"https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300"},
 {id:85,kat:"Minuman",nama:"Cappuccino (Hot)",desc:"Hot Cappuccino + foam lembut",harga:18000,img:"https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=300"},
 {id:86,kat:"Minuman",nama:"Coffee Latte (Hot)",desc:"Hot Coffee Latte creamy",harga:18000,img:"https://images.unsplash.com/photo-1541167760496-1628856ab772?w=300"},
 {id:87,kat:"Minuman",nama:"Americano (Ice)",desc:"Ice Americano seger banget",harga:17000,img:"https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=300"},
 {id:88,kat:"Minuman",nama:"Cappuccino (Ice)",desc:"Ice Cappuccino dingin creamy",harga:20000,img:"https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=300"},
 {id:89,kat:"Minuman",nama:"Coffee Latte (Ice)",desc:"Ice Coffee Latte dingin creamy",harga:20000,img:"https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=300"},
 {id:90,kat:"Minuman",nama:"Local Coffee (Ice)",desc:"Kopi lokal khas Ozuka",harga:20000,img:"https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300"},
 {id:91,kat:"Minuman",nama:"De'Local Coffee (Ice)",desc:"De'Local Coffee spesial Ozuka",harga:20000,img:"https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300"},
 {id:92,kat:"Minuman",nama:"Teh Tawar (Hot/Ice)",desc:"Teh tawar panas / dingin",harga:3000,img:"https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=300"},
 {id:93,kat:"Minuman",nama:"Teh Manis (Hot/Ice)",desc:"Teh manis panas / dingin",harga:5000,img:"https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=300"},
 {id:94,kat:"Minuman",nama:"Ice Lemon Tea",desc:"Teh + lemon seger",harga:8000,img:"https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300"},
 {id:95,kat:"Minuman",nama:"Lemon Squash",desc:"Lemon squash asam manis seger",harga:12000,img:"https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300"},
 {id:96,kat:"Minuman",nama:"Ice Lychee Tea",desc:"Teh + leci manis seger",harga:20000,img:"https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300"},
 {id:97,kat:"Minuman",nama:"Soda Susu",desc:"Soda + susu creamy",harga:17000,img:"https://images.unsplash.com/photo-1553787499-6f9133860278?w=300"},
 {id:98,kat:"Minuman",nama:"Ice Cool Ala Ozuka",desc:"Ice Cool spesial racikan Ozuka",harga:25000,img:"https://images.unsplash.com/photo-1553787499-6f9133860278?w=300"},
 {id:99,kat:"Minuman",nama:"Mojito Mint",desc:"Mojito mint seger banget",harga:20000,img:"https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=300"},
 {id:100,kat:"Minuman",nama:"Blue Boop",desc:"Minuman biru lucu + seger",harga:15000,img:"https://images.unsplash.com/photo-1553787499-6f9133860278?w=300"},
 {id:101,kat:"Minuman",nama:"Juice Melon",desc:"Jus melon segar",harga:15000,img:"https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300"},
 {id:102,kat:"Minuman",nama:"Juice Mangga",desc:"Jus mangga manis",harga:15000,img:"https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300"},
 {id:103,kat:"Minuman",nama:"Juice Jeruk",desc:"Jus jeruk peras segar",harga:15000,img:"https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300"},
 {id:104,kat:"Minuman",nama:"Juice Strawberry",desc:"Jus strawberry asam manis",harga:15000,img:"https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300"},
 {id:105,kat:"Minuman",nama:"Juice Buah Naga",desc:"Jus buah naga segar",harga:15000,img:"https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300"},
 {id:106,kat:"Minuman",nama:"Juice Jambu",desc:"Jus jambu segar",harga:15000,img:"https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300"},
 {id:11,kat:"Makanan",nama:"Aneka Indomie",desc:"Indomie favorit kamu",harga:7000,img:IMG_MIE},
 {id:12,kat:"Makanan",nama:"Aneka Indomie + Telur",desc:"Indomie + telur",harga:10000,img:IMG_MIE},
 {id:13,kat:"Makanan",nama:"Bakmi Ayam Jamur",desc:"Bakmi ayam jamur spesial",harga:17000,img:IMG_MIE},
 {id:14,kat:"Makanan",nama:"Bakmi Chilli Oil",desc:"Pedas gurih chilli oil",harga:19000,img:IMG_MIE},
 {id:15,kat:"Makanan",nama:"Bakmi Ayam Charsiu",desc:"Ayam charsiu manis gurih",harga:21000,img:IMG_MIE},
 {id:16,kat:"Makanan",nama:"Katsumie",desc:"Mie + katsu renyah",harga:17000,img:IMG_MIE},
 {id:17,kat:"Makanan",nama:"Indomie Gassin",desc:"Indomie pedas gassin",harga:17000,img:IMG_MIE},
 {id:18,kat:"Makanan",nama:"Mie Cobek",desc:"Mie cobek khas Ozuka",harga:19000,img:IMG_MIE},
 {id:19,kat:"Makanan",nama:"Mie Tomyam Ozuka",desc:"Tomyam asam pedas segar",harga:21000,img:IMG_MIE},
 {id:20,kat:"Makanan",nama:"Lomie Ayam Baso",desc:"Lomie kental + ayam baso",harga:25000,img:IMG_MIE},
 {id:21,kat:"Makanan",nama:"Nasi Telur Kecap Ebi",desc:"Nasi + telur kecap ebi",harga:17000,img:IMG_NASI},
 {id:22,kat:"Makanan",nama:"Nasi Goreng Kecombrang",desc:"Wangi kecombrang",harga:21000,img:IMG_NASI},
 {id:23,kat:"Makanan",nama:"Nasi Goreng Kampung ala Ozuka",desc:"Kampung style Ozuka",harga:21000,img:IMG_NASI},
 {id:24,kat:"Makanan",nama:"Nasi Goreng Cabe Ijo",desc:"Pedas cabe ijo",harga:21000,img:IMG_NASI},
 {id:25,kat:"Makanan",nama:"Nasi Goreng Kunci",desc:"Nasi goreng kunci",harga:21000,img:IMG_NASI},
 {id:26,kat:"Makanan",nama:"Nasgoryap",desc:"Nasgor spesial Ozuka",harga:25000,img:IMG_NASI},
 {id:27,kat:"Makanan",nama:"Nasi Goreng Seafood",desc:"Seafood melimpah",harga:25000,img:IMG_NASI},
 {id:28,kat:"Makanan",nama:"Nasi Goreng Ayam Bbq",desc:"Ayam BBQ smokey",harga:25000,img:IMG_NASI},
 {id:29,kat:"Makanan",nama:"Nasi Capcay",desc:"Capcay segar + nasi",harga:23000,img:IMG_NASI},
 {id:30,kat:"Makanan",nama:"Nasi Sapo Tahu",desc:"Sapo tahu hangat",harga:23000,img:IMG_NASI},
 {id:31,kat:"Makanan",nama:"Nasi Soto Betawi Ayam",desc:"Soto betawi gurih",harga:23000,img:IMG_NASI},
 {id:32,kat:"Makanan",nama:"Nasi Ayam Geprek",desc:"Ayam geprek pedas",harga:20000,img:IMG_AYAM},
 {id:33,kat:"Makanan",nama:"Nasi Ayam Goreng Bawang Putih",desc:"Wangi bawang putih",harga:22000,img:IMG_AYAM},
 {id:34,kat:"Makanan",nama:"Paket Ayam Kampung Goreng",desc:"Ayam kampung goreng + nasi",harga:27000,img:IMG_AYAM},
 {id:35,kat:"Makanan",nama:"Paket Ayam Kampung Bakar",desc:"Ayam kampung bakar + nasi",harga:30000,img:IMG_AYAM},
 {id:36,kat:"Makanan",nama:"Paket Gepuk Komplit",desc:"Gepuk komplit + nasi",harga:32500,img:IMG_AYAM},
 {id:37,kat:"Makanan",nama:"Ayam Lada Garam + Nasi",desc:"Ayam lada garam",harga:25000,img:IMG_AYAM},
 {id:38,kat:"Makanan",nama:"Cumi / Udang Lada Garam + Nasi",desc:"Cumi / udang lada garam",harga:30000,img:IMG_NASI},
 {id:39,kat:"Makanan",nama:"Benki Rice Bowl",desc:"Rice bowl Benki",harga:25000,img:IMG_NASI},
 {id:40,kat:"Makanan",nama:"Chicken Rice Bowl",desc:"Rice bowl ayam",harga:20000,img:IMG_NASI},
 {id:41,kat:"Makanan",nama:"Oyakodon",desc:"Oyakodon khas Jepang",harga:25000,img:IMG_NASI},
 {id:42,kat:"Makanan",nama:"Chicken Katsu + Nasi",desc:"Katsu renyah + nasi",harga:20000,img:IMG_AYAM},
 {id:43,kat:"Makanan",nama:"Chicken Teriyaki + Nasi",desc:"Teriyaki manis gurih",harga:23000,img:IMG_AYAM},
 {id:44,kat:"Makanan",nama:"Beef Teriyaki + Nasi",desc:"Beef teriyaki + nasi",harga:27000,img:IMG_AYAM},
 {id:51,kat:"Cemilan",nama:"Baso Goreng",desc:"Baso goreng renyah",harga:15000,img:IMG_SNACK},
 {id:52,kat:"Cemilan",nama:"Pangsit Chilli Oil",desc:"Pangsit pedas chilli oil",harga:17000,img:IMG_SNACK},
 {id:53,kat:"Cemilan",nama:"Toppoki",desc:"Toppoki pedas manis Korea",harga:17000,img:IMG_SNACK},
 {id:54,kat:"Cemilan",nama:"Chicken Potato with Ozuka Sauce",desc:"Ayam + kentang saus Ozuka",harga:20000,img:IMG_SNACK},
 {id:55,kat:"Cemilan",nama:"Sweet Fried Wings",desc:"Sayap goreng manis",harga:17500,img:IMG_WINGS},
 {id:56,kat:"Cemilan",nama:"Korean Spicy Wings",desc:"Sayap pedas Korea",harga:20000,img:IMG_WINGS},
 {id:57,kat:"Cemilan",nama:"Flying Chicken",desc:"Flying chicken crispy",harga:20000,img:IMG_WINGS},
 {id:58,kat:"Cemilan",nama:"Fish & Chips",desc:"Ikan goreng + kentang",harga:25000,img:IMG_SNACK},
 {id:59,kat:"Cemilan",nama:"Chicken Korean Mozarella",desc:"Ayam Korea + mozarella lumer",harga:30000,img:IMG_WINGS},
 {id:60,kat:"Cemilan",nama:"BBQ Sausage Mozarella",desc:"Sosis BBQ + mozarella",harga:30000,img:IMG_SNACK},
 {id:61,kat:"Cemilan",nama:"Mix Platter",desc:"Platter campur buat rame-rame",harga:40000,img:IMG_SNACK},
 {id:62,kat:"Cemilan",nama:"Pisang Goreng Gula / Keju",desc:"Pisang goreng gula / keju",harga:12500,img:IMG_SNACK},
 {id:63,kat:"Cemilan",nama:"Singkong Goreng Keju",desc:"Singkong keju gurih",harga:12500,img:IMG_SNACK},
 {id:64,kat:"Cemilan",nama:"U Bee Stick Goreng",desc:"U Bee stick goreng",harga:12500,img:IMG_SNACK},
 {id:65,kat:"Cemilan",nama:"Enoki Goreng Krispi",desc:"Enoki krispi",harga:12500,img:IMG_SNACK},
 {id:66,kat:"Cemilan",nama:"Sosis Bakar",desc:"Sosis bakar",harga:12000,img:IMG_SNACK},
 {id:67,kat:"Cemilan",nama:"French Fries",desc:"Kentang goreng + saus",harga:12500,img:IMG_SNACK},
 {id:68,kat:"Cemilan",nama:"Kentang Sosis",desc:"Kentang + sosis",harga:20000,img:IMG_SNACK},
 {id:69,kat:"Cemilan",nama:"Pangsit Kuah per Porsi",desc:"Pangsit kuah hangat",harga:15000,img:IMG_SNACK},
 {id:70,kat:"Cemilan",nama:"Yam Pangsit per Porsi",desc:"Yam pangsit",harga:15000,img:IMG_SNACK},
   // --- LAIN LAIN ---
 {id:120,kat:"Lain Lain",nama:"Chicken Steak",desc:"Chicken steak juicy + saus",harga:35000,img:"https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=300"},
{id:121,kat:"Lain Lain",nama:"Beef Steak",desc:"Beef steak premium + saus",harga:50000,stok:2,img:"https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=300"},
 {id:122,kat:"Lain Lain",nama:"Nasi Putih",desc:"Nasi putih hangat",harga:5000,img:"https://images.unsplash.com/photo-1516684732162-798a0062be99?w=300"},
 {id:123,kat:"Lain Lain",nama:"Nasi Daun Jeruk",desc:"Nasi wangi daun jeruk",harga:7000,img:"https://images.unsplash.com/photo-1516684732162-798a0062be99?w=300"},
 {id:124,kat:"Lain Lain",nama:"Telur",desc:"Telur tambahan",harga:5000,img:"https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=300"},
 {id:125,kat:"Lain Lain",nama:"Mozarella",desc:"Mozarella lumer tambahan",harga:11000,img:"https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=300"},
 {id:126,kat:"Lain Lain",nama:"Baso per 2 pcs",desc:"Baso tambahan 2 pcs",harga:6000,img:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300"},
 {id:127,kat:"Lain Lain",nama:"Pangsit per 2 pcs",desc:"Pangsit tambahan 2 pcs",harga:6000,img:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300"},
 {id:128,kat:"Lain Lain",nama:"Ayam Charsiu per porsi",desc:"Ayam charsiu tambahan 1 porsi",harga:10000,img:"https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=300"},
];
let cart={};
let pilihGula={};
let pilihEs={};
let page=1;let perPage=4;
let katAktif='Minuman';
let riwayatOrder=[];
let nomorOrder=1;
function gantiKat(kat,el){ katAktif=kat; page=1; document.querySelectorAll('.kat-btn').forEach(b=>b.classList.remove('active')); el.classList.add('active'); render(); }
function chipGroup(id,type,options){ return `<div class="chips">`+options.map(o=>{ let aktif = (type=='gula' ? (pilihGula[id]||'Normal Sugar') : (pilihEs[id]||'Normal Ice'))==o ? 'active' : ''; return `<button class="chip ${aktif}" onclick="pilih('${type}',${id},'${o}',this)">${o}</button>` }).join('')+`</div>`; }
function pilih(type,id,val,el){ if(type=='gula') pilihGula[id]=val; else pilihEs[id]=val; let parent=el.parentElement; parent.querySelectorAll('.chip').forEach(c=>c.classList.remove('active')); el.classList.add('active'); }
function getFiltered(){ return menus.filter(m=>m.kat==katAktif); }
function render(){
  let filtered=getFiltered();
  let start=(page-1)*perPage;
  let show=filtered.slice(start,start+perPage);
  document.getElementById('menu').innerHTML=show.map(m=>{
    let opsi = m.kat=='Minuman' ? `<div class="label">Gula:</div>${chipGroup(m.id,'gula',['Normal Sugar','Less Sugar','No Sugar','Extra Sugar'])}<div class="label">Es:</div>${chipGroup(m.id,'es',['Normal Ice','Less Ice','No Ice','Extra Ice'])}` : '';
    return `<div class="card"><div class="card-top"><img src="${m.img}"><div style="flex:1"><h3 style="margin:0">${m.nama}</h3><p style="margin:4px 0;color:#666;font-size:13px">${m.desc}</p><b>Rp ${m.harga.toLocaleString('id-ID')}</b></div></div>${opsi}<button class="add" onclick="add(${m.id})">+ Tambah</button></div>`
  }).join('');
  document.getElementById('pageInfo').innerText="Halaman "+page+" dari "+Math.ceil(filtered.length/perPage);
  updateCart();
  renderRiwayat();
}
function renderRiwayat(){
  if(riwayatOrder.length==0){ document.getElementById('riwayat').innerHTML=''; return; }
  document.getElementById('riwayat').innerHTML = riwayatOrder.map(o=>`<div class="orderList"><b>✅ Order #${o.no} - Udah Masuk!</b><br><small>${o.nama} - ${o.meja} - ${o.waktu}</small><br>${o.isi}<br><b>Total: Rp ${o.total.toLocaleString('id-ID')}</b><br><span style="color:green;font-weight:bold;font-size:13px">🟢 Status: Lagi Disiapin</span></div>`).join('');
}
function nextPage(){let t=Math.ceil(getFiltered().length/perPage);if(page<t){page++;render();}}
function prevPage(){if(page>1){page--;render();}}
function add(id){ let m=menus.find(x=>x.id==id); let gula = m.kat=='Minuman' ? (pilihGula[id]||'Normal Sugar') : '-'; let es = m.kat=='Minuman' ? (pilihEs[id]||'Normal Ice') : '-'; let key=id+"|"+gula+"|"+es; cart[key]=(cart[key]||0)+1; updateCart(); }
function min(key){cart[key]--;if(cart[key]<=0)delete cart[key];updateCart();}
function updateCart(){
  let html="",total=0;
  for(let key in cart){ let p=key.split("|"); let m=menus.find(x=>x.id==p[0]); let sub=m.harga*cart[key];total+=sub; let ket = m.kat=='Minuman' ? `<br><small style="color:#BDD3A7">${p[1]} - ${p[2]}</small>` : ''; html+=`<div style="margin-bottom:6px">${m.nama} x ${cart[key]}${ket}<br><span>Rp ${sub.toLocaleString('id-ID')} <button onclick="min('${key}')">-</button></span></div>` }
  document.getElementById('cartList').innerHTML=html||"Keranjang kosong";
  document.getElementById('total').innerText="Total: Rp "+total.toLocaleString('id-ID');
}
function tutupPopup(){ document.getElementById('popupSukses').classList.remove('show'); }
function checkout(){
  if(Object.keys(cart).length===0){alert("Pilih menu dulu yaa!");return;}
  let nama=document.getElementById('nama').value||"Customer";
  let meja=document.getElementById('meja').value;
  let catatan=document.getElementById('catatan').value||"-";
  let pesan=`Halo OZUKA-FE! Saya mau order:%0A%0ANama: ${nama}%0A${meja}%0ACatatan: ${catatan}%0A----------------%0A`;
  let total=0; let isiHTML="";
  for(let key in cart){ let p=key.split("|"); let m=menus.find(x=>x.id==p[0]); let ket = m.kat=='Minuman' ? `%0A(${p[1]} - ${p[2]})` : ''; pesan+=`${m.nama} x ${cart[key]}${ket} = Rp ${(m.harga*cart[key]).toLocaleString('id-ID')}%0A`; total+=m.harga*cart[key]; isiHTML+=`${m.nama} x ${cart[key]}<br>`; }
  pesan+=`----------------%0ATotal: Rp ${total.toLocaleString('id-ID')}`;
  let no = "OZ"+String(nomorOrder).padStart(3,'0');
  let waktu = new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
  riwayatOrder.unshift({no:no,nama:nama,meja:meja,waktu:waktu,isi:isiHTML,total:total});
  nomorOrder++;
  document.getElementById('detailOrder').innerHTML=`<b>Order ${no}</b><br>${nama} - ${meja}<br><br>${isiHTML}<b>Total: Rp ${total.toLocaleString('id-ID')}</b>`;
  document.getElementById('popupSukses').classList.add('show');
  renderRiwayat();
  cart={}; updateCart();
  window.open(`https://wa.me/${NO_WA}?text=${pesan}`,'_blank');
}
async function cetakBluetooth(){
  if(Object.keys(cart).length===0){alert("Pilih menu dulu dd!");return;}
  let nama=document.getElementById('nama').value||"Customer";
  let meja=document.getElementById('meja').value;
  let catatan=document.getElementById('catatan').value||"-";
  let total=0;
  let isi="      OZUKA-FE\n   Bandung\n----------------\n";
  isi+=`Nama: ${nama}\n${meja}\nCatatan: ${catatan}\n----------------\n`;
  for(let key in cart){ let p=key.split("|"); let m=menus.find(x=>x.id==p[0]); isi+=`${m.nama} x${cart[key]}\n`; if(m.kat=='Minuman') isi+=` ${p[1]} - ${p[2]}\n`; isi+=` Rp ${(m.harga*cart[key]).toLocaleString('id-ID')}\n`; total+=m.harga*cart[key]; }
  isi+=`----------------\nTOTAL: Rp ${total.toLocaleString('id-ID')}\n----------------\nTerima Kasih!\n\n\n\n`;
  try{
    if(!navigator.bluetooth){ alert("HP ini gak support Bluetooth Web. Coba buka di Chrome Android ya dd."); return; }
    const device = await navigator.bluetooth.requestDevice({ acceptAllDevices:true, optionalServices:['000018f0-0000-1000-8000-00805f9b34fb','0000ff00-0000-1000-8000-00805f9b34fb'] });
    const server = await device.gatt.connect();
    const services = await server.getPrimaryServices();
    let charToUse=null;
    for(let s of services){ let chars = await s.getCharacteristics(); for(let c of chars){ if(c.properties.write || c.properties.writeWithoutResponse){ charToUse=c; break; } } if(charToUse) break; }
    if(!charToUse){ alert("Printer ketemu tapi gak bisa ditulis."); return; }
    const encoder = new TextEncoder();
    const data = encoder.encode(isi);
    for(let i=0;i<data.length;i+=20){ await charToUse.writeValueWithoutResponse(data.slice(i,i+20)); }
    alert("Struk berhasil dikirim ke printer!");
  }catch(e){ alert("Gagal / dibatalkan: "+e.message); }
}
render();
// === TAMBAHAN BUAT ADMIN / STOCK / RIWAYAT / PIN ===

function pindahHalaman(h){
  // sembunyikan semua dulu
  let menuEl = document.getElementById('menu');
  let riwayatPage = document.getElementById('page-riwayat');
  let stockPage = document.getElementById('page-stock');
  let pagination = document.querySelector('.pagination');

  if(menuEl) menuEl.style.display = h=='menu' ? 'grid' : 'none';
  if(riwayatPage) riwayatPage.style.display = h=='riwayat' ? 'block' : 'none';
  if(stockPage) stockPage.style.display = h=='stock' ? 'block' : 'none';
  if(pagination) pagination.style.display = h=='menu' ? 'flex' : 'none';

  // highlight tombol nav
  document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
  if(event && event.target) event.target.classList.add('active');

  if(h=='riwayat') renderRiwayat();
  if(h=='stock') renderStock();
}

function hapusRiwayat(){
  if(confirm("Hapus semua riwayat order?")){
    riwayatOrder = [];
    renderRiwayat();
    alert("Riwayat udah dihapus!");
  }
}

function renderStock(){
  let el = document.getElementById('isiStock');
  if(!el) return;
  el.innerHTML = menus.map(m=>{
    let stok = m.stok !== undefined ? m.stok : "Tersedia";
    let warna = m.stok !== undefined && m.stok <= 2 ? "red" : "green";
    return `<div style="display:flex;justify-content:space-between;padding:10px;background:#fff;border:1px solid #eee;border-radius:10px;margin-bottom:6px">
      <span>${m.nama} - ${m.kat}</span>
      <b style="color:${warna}">Stok: ${stok}</b>
    </div>`;
  }).join("");
}

function cekPin(){
  let pinModal = document.getElementById('pin-modal');
  if(pinModal) pinModal.style.display = "flex";
  else {
    let pin = prompt("Masukkan PIN Admin (coba 1234):");
    if(pin=="1234"){ alert("Mode Admin Aktif!"); pindahHalaman('stock'); }
    else alert("PIN Salah!");
  }
}

function tutupPin(){
  let pinModal = document.getElementById('pin-modal');
  if(pinModal) pinModal.style.display = "none";
}

function kirimPin(){
  let input = document.getElementById('pin-input');
  let pin = input ? input.value : "";
  if(pin=="778878"){
    tutupPin();
    alert("Mode Admin Aktif! Sekarang bisa liat Stock!");
    document.getElementById('adminBadge').style.display = "inline-block";
    pindahHalaman('stock');
  } else {
    alert("PIN Salah! Coba 778878");
  }
}
// === FIX FINAL - TIMPA SEMUA FUNGSI LAMA YANG ERROR ===
function pindahHalaman(h){
  let menu = document.getElementById('menu');
  let riwayatPage = document.getElementById('page-riwayat');
  let stockPage = document.getElementById('page-stock');
  let pagination = document.querySelector('.pagination');

  // Kalo halaman stock/riwayat ga ada di index.html, bikin sendiri
  if(!stockPage){
    stockPage = document.createElement('div');
    stockPage.id = 'page-stock';
    stockPage.style.display = 'none';
    stockPage.innerHTML = `<h2 style="padding:15px">Stock</h2><div id="isiStock" style="padding:0 15px"></div><button onclick="pindahHalaman('menu')" style="margin:15px;padding:12px 20px;border-radius:10px;border:none;background:#1a4d2e;color:#fff">Kembali ke Menu</button>`;
    if(menu) menu.parentNode.insertBefore(stockPage, menu.nextSibling);
  }
  if(!riwayatPage){
    riwayatPage = document.createElement('div');
    riwayatPage.id = 'page-riwayat';
    riwayatPage.style.display = 'none';
    riwayatPage.innerHTML = `<h2 style="padding:15px">Riwayat</h2><div id="isiRiwayat" style="padding:0 15px"></div><button onclick="pindahHalaman('menu')" style="margin:15px;padding:12px 20px;border-radius:10px;border:none;background:#1a4d2e;color:#fff">Kembali ke Menu</button>`;
    if(menu) menu.parentNode.insertBefore(riwayatPage, menu.nextSibling);
  }

  if(menu) menu.style.display = (h=='menu' ? 'grid' : 'none');
  if(riwayatPage) riwayatPage.style.display = (h=='riwayat' ? 'block' : 'none');
  if(stockPage) stockPage.style.display = (h=='stock' ? 'block' : 'none');
  if(pagination) pagination.style.display = (h=='menu' ? 'flex' : 'none');

  document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
  if(event && event.target) event.target.classList.add('active');

  if(h=='riwayat') renderRiwayat();
  if(h=='stock') renderStock();
}

function cekPin(){
  let pin = prompt("Masukkan PIN Admin:");
  if(pin=="778878"){
    alert("Mode Admin Aktif!");
    pindahHalaman('stock');
  } else if(pin!=null) {
    alert("PIN Salah! PIN nya 778878");
  }
}
function kirimPin(){ cekPin(); }
function tutupPin(){}
function renderStock(){
  let el = document.getElementById('isiStock');
  if(!el) return;
  el.innerHTML = menus.map(m=>{
    let stok = m.stok;
    let txt = (stok===undefined ? "Tersedia" : "Stok: "+stok);
    return `<div style="display:flex;justify-content:space-between;padding:10px;background:#fff;border:1px solid #eee;border-radius:10px;margin-bottom:8px"><span>${m.nama}</span><b>${txt}</b></div>`;
  }).join("");
}
function renderRiwayat(){
  let el = document.getElementById('isiRiwayat');
  if(!el) return;
  if(!riwayatOrder || riwayatOrder.length==0){ el.innerHTML="Belum ada riwayat"; return; }
  el.innerHTML = riwayatOrder.map((o,i)=>`<div style="padding:10px;background:#fff;border:1px solid #eee;border-radius:10px;margin-bottom:8px">Order ${i+1} - Rp ${o.total||0}</div>`).join("");
}
