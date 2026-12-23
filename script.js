// Data contoh dari database kasir_restoran (simulasi front-end)
const kategori={KT01:'Makanan Berat',KT02:'Minuman',KT03:'Camilan',KT04:'Dessert'};
const ikon={KT01:'🍛',KT02:'🥤',KT03:'🍟',KT04:'🍨'};
let menu=`MNU01,KT01,Nasi Goreng Spesial,27000
MNU02,KT01,Mie Goreng,22000
MNU03,KT01,Ayam Bakar,30000
MNU04,KT01,Soto Ayam,20000
MNU05,KT02,Es Teh Manis,6300
MNU06,KT02,Jus Jeruk,12600
MNU07,KT02,Kopi Susu,15750
MNU08,KT02,Air Mineral,4200
MNU09,KT03,Kentang Goreng,15000
MNU10,KT03,Tahu Crispy,12000
MNU11,KT04,Es Krim Vanila,10000
MNU12,KT04,Pudding Coklat,12000`.split('\n').map(b=>{const [id,k,nama,h]=b.split(',');return{id,k,nama,harga:+h,ada:true}});
const meja=[2,2,4,4,4,6,6,8].map((kap,i)=>({id:'MJ0'+(i+1),no:i+1,kap,status:i<2?'Terisi':'Kosong'}));
const pelanggan=[['PLG01','Budi Santoso','081311110001'],['PLG02','Citra Lestari','081311110002'],['PLG03','Dodi Pratama','081311110003'],['PLG04','Eka Putri','081311110004'],['PLG05','Fajar Nugroho','-']];
const pegawai=[['PGW01','Sari Wulandari','Kasir','081234560001'],['PGW02','Andi Prasetyo','Pelayan','081234560002'],['PGW03','Dewi Anggraini','Manajer','081234560003'],['PGW04','Rudi Hartono','Kasir','081299990004'],['PGW05','Lina Marlina','Kasir','081234560005']];

const P=(id,waktu,plg,mj,items,metode='',diskon=0)=>({id,waktu,plg,mj,items,metode,diskon,status:metode?'Dibayar':'Diproses'});
let pesanan=[
P('PSN001','2026-09-29 12:15','Budi Santoso','MJ05',[['Nasi Goreng Spesial',2,25000,'Tidak pedas'],['Es Teh Manis',2,6000]],'Tunai'),
P('PSN002','2026-09-29 12:40','Umum','MJ02',[['Ayam Bakar',1,30000],['Kopi Susu',1,15000],['Kentang Goreng',1,15000,'Tanpa saus']],'QRIS'),
P('PSN003','2026-09-29 13:05','Citra Lestari','',[['Mie Goreng',2,22000,'Pedas'],['Jus Jeruk',1,12000]],'QRIS'),
P('PSN004','2026-09-29 18:30','Dodi Pratama','MJ06',[['Nasi Goreng Spesial',3,25000],['Soto Ayam',1,20000],['Es Teh Manis',4,6000],['Es Krim Vanila',2,10000]],'Kartu',10000),
P('PSN005','2026-09-30 11:50','Umum','MJ03',[['Soto Ayam',2,20000],['Air Mineral',2,4000]],'Tunai'),
P('PSN006','2026-09-30 12:20','Umum','',[['Tahu Crispy',1,12000],['Kopi Susu',2,15000,'Kurang manis']],'Tunai'),
P('PSN007','2026-09-30 19:00','Eka Putri','MJ08',[['Ayam Bakar',2,30000],['Jus Jeruk',2,12000],['Es Krim Vanila',2,10000]],'Tunai'),
P('PSN008','2026-10-01 12:10','Budi Santoso','MJ01',[['Mie Goreng',1,22000],['Es Teh Manis',1,6000]]),
P('PSN010','2026-10-01 18:45','Citra Lestari','',[['Kentang Goreng',2,15000],['Es Teh Manis',2,6000,'Es sedikit'],['Tahu Crispy',1,12000]],'QRIS',5000),
P('PSN011','2026-10-02 12:00','Umum','MJ02',[['Ayam Bakar',1,30000]])];
let keranjang=[],nomor=12,noBayar=9;

'01 02 01 04 02 05 01 04 05 01'.split(' ').forEach((n,i)=>pesanan[i].pgw='PGW'+n);

Object.entries({PSN001:['BYR001','2026-09-29 13:00',70000],PSN002:['BYR002','2026-09-29 13:10',66000],PSN003:['BYR003','2026-09-29 13:30',61600],PSN004:['BYR004','2026-09-29 19:15',142900],PSN005:['BYR005','2026-09-30 12:30',60000],PSN006:['BYR006','2026-09-30 12:45',50000],PSN010:['BYR007','2026-10-01 19:10',54400],PSN007:['BYR008','2026-09-30 20:00',120000]})
.forEach(([id,[byr,tgl,jml]])=>Object.assign(pesanan.find(p=>p.id===id),{byr,tgl,jml}));
const sekarang=()=>{const d=new Date();return d.toLocaleDateString('sv')+' '+d.toTimeString().slice(0,5)};
const namaPgw=id=>pegawai.find(p=>p[0]===id)?.[1];
const aturMeja=(id,status)=>{const m=meja.find(x=>x.id===id);if(m)m.status=status};

const $=s=>document.querySelector(s);
const rp=n=>'Rp'+Math.round(n).toLocaleString('id-ID');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sub=i=>i.reduce((t,x)=>t+x[1]*x[2],0);
const total=p=>sub(p.items)*1.1-p.diskon;
const terisi=id=>meja.find(m=>m.id===id)?.status==='Terisi';
const noMeja=id=>meja.find(m=>m.id===id)?.no;
const opsi=(v,t)=>`<option value="${v}">${t}</option>`;
const baris=a=>a.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('');

function tampilMenu(){
  const q=$('#cari').value.toLowerCase(),k=$('#kat').value;
  $('#daftarMenu').innerHTML=menu.filter(m=>m.nama.toLowerCase().includes(q)&&(!k||m.k===k)).map(m=>`
  <div class="col-sm-6 col-lg-3"><div class="card h-100">
   <div class="foto"><span>${ikon[m.k]}</span><img src="img/${m.id}.jpg" alt="${esc(m.nama)}" onerror="this.remove()"></div>
   <div class="card-body"><span class="badge text-bg-success">${kategori[m.k]}</span> <span class="badge text-bg-${m.ada?'light':'danger'}">${m.ada?'Tersedia':'Habis'}</span>
    <h6 class="mt-2 fw-bold">${esc(m.nama)}</h6><p>${rp(m.harga)}</p>
    <button class="btn btn-sm btn-outline-success" onclick="detailMenu('${m.id}')">Detail</button>
    <button class="btn btn-sm btn-outline-secondary" onclick="ubah('${m.id}')">Ubah</button>
    <button class="btn btn-sm btn-outline-danger" onclick="hapusMenu('${m.id}')">Hapus</button>
   </div></div></div>`).join('')||'<p class="text-center">Menu tidak ditemukan. Coba kata kunci lain.</p>';
}
function modal(judul,isi,label,aksi){
  $('#mJudul').textContent=judul;$('#mIsi').innerHTML=isi;
  $('#mKaki').innerHTML='<button class="btn btn-secondary" data-bs-dismiss="modal">Tutup</button>';
  const m=bootstrap.Modal.getOrCreateInstance($('#modal'));
  if(label){const b=document.createElement('button');b.className='btn btn-success';b.textContent=label;
    b.onclick=()=>{if(aksi()!==false)m.hide()};$('#mKaki').append(b);}
  m.show();
}
function detailMenu(id){const m=menu.find(x=>x.id===id);
  modal(m.nama,`<p>Kode: ${m.id}<br>Kategori: ${kategori[m.k]}</p><h5 class="text-success">${rp(m.harga)}</h5>`,m.ada?'Pesan Sekarang':'',()=>{$('#item').value=id;$('#form').scrollIntoView()});}
function ubah(id){const m=menu.find(x=>x.id===id);
  modal('Ubah menu '+m.nama,`<input id="baru" type="number" min="1000" class="form-control" value="${m.harga}"><small>Minimal Rp1.000</small><select id="sedia" class="form-select mt-2"><option value="1">Tersedia</option><option value="">Habis</option></select>`,'Simpan',()=>{
    const h=+$('#baru').value;if(h<1000)return false;m.harga=h;m.ada=!!$('#sedia').value;
    if(!m.ada)keranjang=keranjang.filter(x=>x[4]!==id);render();});
  $('#sedia').value=m.ada?'1':'';}
function hapusMenu(id){const nm=menu.find(m=>m.id===id).nama;
  if(pesanan.some(p=>p.items.some(i=>i[0]===nm)))return modal('Tidak bisa dihapus','Menu ini sudah tercatat di detail pesanan. Ubah statusnya menjadi Habis.');
  modal('Hapus menu','Menu ini akan dihapus dari daftar.','Hapus',()=>{
  menu=menu.filter(m=>m.id!==id);keranjang=keranjang.filter(x=>x[4]!==id);render();});}

function tampilTrx(){
  const q=$('#cariT').value.toLowerCase(),s=$('#stat').value;
  $('#trx').innerHTML=baris(pesanan.filter(p=>(p.id+p.plg).toLowerCase().includes(q)&&(!s||p.status===s)).map(p=>[
    p.id,p.waktu,esc(p.plg),p.mj?'Meja '+noMeja(p.mj):'Take-away',rp(total(p)),
    `<span class="badge text-bg-${p.status==='Dibayar'?'success':'warning'}">${p.status}</span>`,
    `<button class="btn btn-sm btn-outline-success" onclick="detail('${p.id}')">Detail</button> `+
    (p.status==='Diproses'?`<button class="btn btn-sm btn-success" onclick="bayar('${p.id}')">Bayar</button> <button class="btn btn-sm btn-outline-danger" onclick="batal('${p.id}')">Hapus</button>`:'')]))||'<tr><td colspan="7">Data tidak ditemukan.</td></tr>';
}
function detail(id){const p=pesanan.find(x=>x.id===id);
  modal('Struk '+id,p.items.map(i=>`<div class="d-flex justify-content-between"><span>${esc(i[0])} × ${i[1]}${i[3]?` <small class="text-muted">(${esc(i[3])})</small>`:''}</span><span>${rp(i[1]*i[2])}</span></div>`).join('')+
  `<hr>Subtotal: ${rp(sub(p.items))}<br>Pajak 10%: ${rp(sub(p.items)*.1)}<br>Diskon: ${rp(p.diskon)}<br><b>Total: ${rp(total(p))}</b><br>Pegawai: ${namaPgw(p.pgw)}<br>Waktu pesan: ${p.waktu}<br>${p.byr?`ID Pembayaran: ${p.byr}<br>Tanggal bayar: ${p.tgl}<br>Metode: ${p.metode}<br>Jumlah bayar: ${rp(p.jml)}<br>Kembalian: ${rp(p.jml-total(p))}`:'Belum dibayar'}`);}
function bayar(id){const p=pesanan.find(x=>x.id===id),t=Math.round(total(p));
  modal('Bayar '+id,`<p>Total: <b>${rp(t)}</b></p><select id="met" class="form-select mb-2"><option>Tunai</option><option>QRIS</option><option>Kartu</option></select><input id="disk" type="number" min="0" class="form-control mb-2" placeholder="Diskon (Rp), boleh kosong"><input id="uang" type="number" class="form-control" placeholder="Uang diterima (tunai)"><div id="err" class="text-danger"></div>`,'Konfirmasi',()=>{
    const met=$('#met').value,d=+$('#disk').value;
    if(d<0||d>sub(p.items)){$('#err').textContent='Diskon harus 0 sampai subtotal.';return false;}
    const t=Math.round(sub(p.items)*1.1-d),u=+$('#uang').value;
    if(met==='Tunai'&&u<t){$('#err').textContent='Uang kurang dari total.';return false;}
    Object.assign(p,{metode:met,status:'Dibayar',diskon:d,byr:'BYR'+String(noBayar++).padStart(3,'0'),tgl:sekarang(),jml:met==='Tunai'?u:t});
    aturMeja(p.mj,'Kosong');render();
    if(met==='Tunai')setTimeout(()=>modal('Pembayaran berhasil','Kembalian: <b>'+rp(u-t)+'</b>'),400);});}
function batal(id){modal('Hapus pesanan','Hapus '+id+'?','Hapus',()=>{aturMeja(pesanan.find(p=>p.id===id).mj,'Kosong');pesanan=pesanan.filter(p=>p.id!==id);render();});}

function laporan(){
  const lunas=pesanan.filter(p=>p.status==='Dibayar'),omzet=lunas.reduce((t,p)=>t+total(p),0);
  $('#ringkas').innerHTML=[['Pendapatan',rp(omzet)],['Transaksi Dibayar',lunas.length],['Masih Diproses',pesanan.length-lunas.length],['Rata-rata',rp(lunas.length?omzet/lunas.length:0)]]
   .map(([a,b])=>`<div class="col-6 col-lg-3"><div class="kartu">${a}<h4 class="text-success fw-bold">${b}</h4></div></div>`).join('');
  const porsi={},met={};
  lunas.forEach(p=>{p.items.forEach(i=>porsi[i[0]]=(porsi[i[0]]||0)+i[1]);met[p.metode]=(met[p.metode]||0)+1});
  const batang=(o,sat)=>{const a=Object.entries(o).sort((x,y)=>y[1]-x[1]).slice(0,5);
    return a.map(([n,v])=>`<div class="mt-2">${esc(n)}: ${v} ${sat}<div class="progress"><div class="progress-bar bg-success" style="width:${v/a[0][1]*100}%"></div></div></div>`).join('')};
  $('#laris').innerHTML=batang(porsi,'porsi');$('#metode').innerHTML=batang(met,'transaksi');
}
function tampilKeranjang(){
  $('#keranjang').innerHTML=keranjang.map((i,n)=>`<li class="list-group-item d-flex justify-content-between"><span>${esc(i[0])} × ${i[1]} ${i[3]?'('+esc(i[3])+')':''}</span><span>${rp(i[1]*i[2])} <button type="button" class="btn-close ms-2" aria-label="Hapus item" onclick="keranjang.splice(${n},1);tampilKeranjang()"></button></span></li>`).join('');
  const s=sub(keranjang);$('#total').innerHTML=`Subtotal ${rp(s)} + Pajak ${rp(s*.1)}<b>Total: ${rp(s*1.1)}</b>`;
}
function render(){
  const pilih=$('#item').value,mj=$('#meja').value;
  $('#item').innerHTML=menu.filter(m=>m.ada).map(m=>opsi(m.id,esc(m.nama)+' - '+rp(m.harga))).join('');
  if(menu.some(m=>m.id===pilih))$('#item').value=pilih;
  $('#meja').innerHTML=opsi('','Pilih meja')+meja.filter(m=>!terisi(m.id)).map(m=>opsi(m.id,`Meja ${m.no} (${m.kap} orang)`)).join('');
  if(!terisi(mj))$('#meja').value=mj;
  $('#daftarMeja').innerHTML=meja.map(m=>`<div class="col-6 col-md-3"><div class="kartu text-center"><h5>Meja ${m.no}</h5><p>${m.kap} kursi</p><span class="badge text-bg-${terisi(m.id)?'danger':'success'}">${terisi(m.id)?'Terisi':'Kosong'}</span></div></div>`).join('');
  $('#plg').innerHTML=baris(pelanggan.map(r=>r.map(esc)));
  $('#ktg').innerHTML=baris(Object.entries(kategori).map(([id,n])=>[id,n,menu.filter(m=>m.k===id).length]));
  tampilMenu();tampilTrx();laporan();tampilKeranjang();
}

$('#kat').innerHTML+=Object.entries(kategori).map(a=>opsi(...a)).join('');
$('#mKat').innerHTML=Object.entries(kategori).map(a=>opsi(...a)).join('');
$('#kasir').innerHTML=opsi('','Pilih pegawai')+pegawai.map(p=>opsi(p[0],p[1])).join('');
$('#pgw').innerHTML=baris(pegawai);
['#cari','#kat'].forEach(s=>$(s).oninput=tampilMenu);
['#cariT','#stat'].forEach(s=>$(s).oninput=tampilTrx);
$('#tipe').onchange=()=>{const t=$('#tipe').value==='Take-away';$('#meja').disabled=t;if(t)$('#meja').value=''};
$('#tambah').onclick=()=>{
  const m=menu.find(x=>x.id===$('#item').value),q=+$('#qty').value;
  if(!m||!Number.isInteger(q)||q<1)return modal('Periksa item','Jumlah harus bilangan bulat minimal 1.');
  const ada=keranjang.find(x=>x[4]===m.id);
  if(ada){ada[1]+=q;ada[3]=$('#note').value||ada[3]}else keranjang.push([m.nama,q,m.harga,$('#note').value,m.id]);
  $('#qty').value=1;$('#note').value='';tampilKeranjang();
};
$('#fMenu').onsubmit=e=>{
  e.preventDefault();const f=e.target;f.classList.add('was-validated');if(!f.checkValidity())return;
  const n=Math.max(12,...menu.map(m=>+m.id.slice(3)))+1;
  menu.push({id:'MNU'+n,k:$('#mKat').value,nama:$('#mNama').value.trim(),harga:+$('#mHarga').value});
  f.reset();f.classList.remove('was-validated');render();
};
$('#fPesan').onsubmit=e=>{
  e.preventDefault();const f=e.target;f.classList.add('was-validated');
  if(!f.checkValidity())return;
  if(!keranjang.length){$('#hasil').innerHTML='<div class="alert alert-danger">Tambahkan minimal satu item.</div>';return;}
  const id='PSN'+String(nomor++).padStart(3,'0'),nama=$('#nama').value.trim();
  const p=P(id,sekarang(),nama||'Umum',$('#meja').value,keranjang);
  p.pgw=$('#kasir').value;aturMeja(p.mj,'Terisi');pesanan.push(p);
  if(nama&&!pelanggan.some(r=>r[1].toLowerCase()===nama.toLowerCase()))pelanggan.push(['PLG'+String(pelanggan.length+1).padStart(2,'0'),nama,$('#telp').value||'-']);
  $('#hasil').innerHTML=`<div class="alert alert-success"><b>✅ Pesanan Berhasil!</b><br>Terima kasih, ${esc(nama||'Umum')}.<br>Nomor: ${id}<br>Total: ${rp(total(p))}<br><a href="#transaksi">Lanjut ke pembayaran</a></div>`;
  keranjang=[];f.reset();f.classList.remove('was-validated');$('#meja').disabled=false;render();
};
render();
