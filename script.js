const key='mtsn2rohil_data';
const defaults={news:[
 {title:'Semarak Gotong Royong MTsN 2 Rokan Hilir',text:'Kegiatan kebersamaan dan kepedulian lingkungan menyambut HUT ke-81 RI.'},
 {title:'MATAMUDA 2026',text:"Masa Ta'aruf Murid Madrasah untuk menyambut peserta didik baru."},
 {title:'Informasi Madrasah',text:'Informasi dan pengumuman terbaru MTsN 2 Rokan Hilir.'}],events:[
 {title:'Kegiatan Madrasah',date:'2026'}, {title:'Agenda Pembelajaran',date:'2026'}, {title:'Kegiatan Kesiswaan',date:'2026'}],gallery:[]};
function data(){try{return JSON.parse(localStorage.getItem(key))||defaults}catch(e){return defaults}}
function save(d){localStorage.setItem(key,JSON.stringify(d));render()}
function render(){let d=data();document.getElementById('news').innerHTML=d.news.map(x=>`<article><span class="newsTag">BERITA</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></article>`).join('');document.getElementById('events').innerHTML=d.events.map(x=>`<article><span class="newsTag">AGENDA</span><h3>${esc(x.title)}</h3><p>${esc(x.date)}</p></article>`).join('');document.getElementById('gallery').innerHTML=d.gallery.length?d.gallery.map(x=>`<figure><img src="${esc(x.url)}" alt=""><figcaption>${esc(x.title)}</figcaption></figure>`).join(''):'<p>Galeri akan tampil setelah foto ditambahkan melalui Dashboard Admin.</p>'}
function esc(s){return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]))}
function openAdmin(){document.getElementById('admin').style.display='block'}function closeAdmin(){document.getElementById('admin').style.display='none'}
function login(){if(document.getElementById('user').value==='admin'&&document.getElementById('pass').value==='1234'){document.getElementById('login').hidden=true;document.getElementById('panel').hidden=false}else alert('Username/password demo salah. Gunakan admin / 1234.')}
function showTab(id){['beritaTab','agendaTab','galeriTab'].forEach(x=>document.getElementById(x).hidden=x!==id)}
function addNews(){let d=data();d.news.unshift({title:nTitle.value,text:nText.value});save(d);nTitle.value=nText.value='';alert('Berita ditambahkan.')}
function addEvent(){let d=data();d.events.unshift({title:eTitle.value,date:eDate.value});save(d);eTitle.value=eDate.value='';alert('Agenda ditambahkan.')}
function addGallery(){let d=data();d.gallery.unshift({title:gTitle.value,url:gUrl.value});save(d);gTitle.value=gUrl.value='';alert('Galeri ditambahkan.')}
render();