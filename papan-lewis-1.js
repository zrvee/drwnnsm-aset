/* Papan tulis arhnns 1.0.0. Buatan Elvin. Struktur Lewis molekul kecil. Pakai: <div id="papan" data-tugas="..." data-gugus="mati" data-contoh="ya"></div> */
(function(){
var C=".pk{padding:1rem 0}\n.pk .r{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 10px;font-size:14px;color:var(--text-secondary)}\n.pk button{min-height:36px;padding:4px 12px;font-size:14px}\n.pk button[aria-pressed=true]{background:#14307A!important;color:#fff!important;border-color:#6F8FE8!important}\n.pk .bd{position:relative;border-radius:12px;overflow:hidden;background:#14307A}\n.pk .bd svg{display:block;width:100%}\n.pk canvas{position:absolute!important;left:0!important;top:0!important;width:100%!important;height:100%!important;max-width:none!important;pointer-events:none}\n.pk #s{position:relative;touch-action:none;user-select:none}\n.pk g[role=button]{cursor:pointer;outline:none}\n.pk g[role=button]:focus-visible .h,.pk g[role=button]:hover .h{stroke:#fff;stroke-width:2;stroke-dasharray:none}\n.pk #tg{font-size:16px;font-weight:500;color:var(--text-primary);margin:0 0 12px}\n.pk #m,.pk #f{font-size:14px;color:var(--text-secondary);min-height:22px;margin:10px 0}\n",M="<p id=\"tg\"></p>\n<div class=\"r\" id=\"el\"><span>1. Atom</span></div>\n<div class=\"r\" id=\"tl\"><span>2. Alat</span></div>\n<div class=\"bd\"><canvas id=\"t\" width=\"1152\" height=\"720\" aria-hidden=\"true\"></canvas><svg id=\"s\" viewBox=\"0 0 576 360\" aria-label=\"Papan gambar\"></svg><canvas id=\"e\" width=\"1152\" height=\"720\" aria-hidden=\"true\"></canvas></div>\n<p id=\"m\" aria-live=\"polite\">Papan masih kosong. Pilih atom, lalu klik salah satu titik.</p>\n<p id=\"f\" aria-live=\"polite\"></p>\n<div class=\"r\"><button id=\"u\">Batalkan</button><button id=\"k\">Kosongkan</button><button id=\"x\">Lihat contoh</button><button id=\"b\" aria-pressed=\"true\">Kotak gugus</button><button id=\"g\" style=\"margin-left:auto\">Kirim ke tutor ↗</button></div>\n<div class=\"r\"><span>Muatan</span><button id=\"q0\" aria-label=\"Kurangi muatan\">−</button><span id=\"q\" style=\"min-width:22px;text-align:center\">0</span><button id=\"q1\" aria-label=\"Tambah muatan\">+</button><span>Biarkan 0 kalau tutor tidak memintanya.</span></div>";
var root=document.getElementById('papan');if(!root)return;var st=document.createElement('style');st.textContent=C;document.head.appendChild(st);root.className='pk';root.innerHTML=M;
var $=function(i){return document.getElementById(i)},W=8,H=5,E={H:'hidrogen',C:'karbon',N:'nitrogen',O:'oksigen',F:'fluorin',P:'fosfor',S:'belerang',Cl:'klorin'},T={garis:'Garis (ikatan)',titik:'Titik (pasangan elektron)',hapus:'Hapus'};
var tool='H',A={},B={},Q=0,sel=null,past=[],box=root.dataset.gugus!='mati',tugas=(root.dataset.tugas||'').trim(),drag=null,ok=false;
function say(t){$('m').textContent=t}
function save(){past.push(JSON.stringify([A,B,Q]));ok=false}
function xy(c){return[36+72*(c%W),36+72*Math.floor(c/W)]}
function key(a,b){return Math.min(a,b)+'-'+Math.max(a,b)}
function near(a,b){return Math.abs(a%W-b%W)<2&&Math.abs(Math.floor(a/W)-Math.floor(b/W))<2}
function tip(){return E[tool]?'Klik titik kosong untuk memasang '+E[tool]+'.':!Object.keys(A).length?'Pasang atom dulu, baru alat ini bisa dipakai.':tool=='garis'?'Tarik dari satu atom ke atom di sebelahnya. Tarik lagi untuk garis kedua dan ketiga.':tool=='titik'?'Klik atom yang berlingkaran. Tiap klik menambah sepasang titik.':'Klik atom yang mau dihapus.'}
function btn(o,k,l,a){var b=document.createElement('button');b.textContent=l;b.setAttribute('aria-label',a);b.dataset.k=k;b.onclick=function(){tool=k;sel=null;say(tip());draw()};$(o).appendChild(b)}
Object.keys(E).forEach(function(k){btn('el',k,k,'Atom '+E[k])});
Object.keys(T).forEach(function(k){btn('tl',k,T[k],T[k])});
function nb(c){var r=[];for(var k in B){var p=k.split('-').map(Number);if(p[0]==c||p[1]==c){var o=p[0]==c?p[1]:p[0];r.push({c:o,e:A[o].e,n:B[k]})}}return r}
function groups(){var out=[],co={};
function add(n,l){out.push({n:n,c:l})}
function hs(c){return nb(c).filter(function(x){return x.e=='H'}).map(function(x){return x.c})}
Object.keys(A).forEach(function(c){c=+c;if(A[c].e!='C')return;var v=nb(c),d=v.filter(function(x){return x.e=='O'&&x.n==2});
v.forEach(function(x){if(x.e=='N'&&x.n==3)add('nitril (karbon dan nitrogen dengan tiga garis)',[c,x.c])});
if(d.length!=1)return;co[c]=1;var r=v.filter(function(x){return x!==d[0]}),o=r.filter(function(x){return x.e=='O'&&x.n==1}),n=r.filter(function(x){return x.e=='N'&&x.n==1}),z=r.filter(function(x){return(x.e=='C'||x.e=='H')&&x.n==1});
if(r.length!=2)return;
if(o.length==1&&z.length==1){var h=hs(o[0].c),k=nb(o[0].c).filter(function(x){return x.e=='C'&&x.c!=c});if(h.length==1)add('karboksil (ciri asam organik)',[c,d[0].c,o[0].c,h[0]]);else if(k.length==1)add('ester (penghubung dua rantai karbon lewat oksigen)',[c,d[0].c,o[0].c])}
else if(n.length&&n.length+z.length==2){var l=[c,d[0].c];n.forEach(function(x){l=l.concat(x.c,hs(x.c))});add('amida (jenis sambungan yang ada di protein)',l)}
else if(z.length==2){if(z.some(function(x){return x.e=='H'}))add('aldehida (C=O di ujung rantai)',[c,d[0].c].concat(hs(c)));else add('keton (C=O di tengah rantai)',[c,d[0].c])}});
Object.keys(A).forEach(function(c){c=+c;var v=nb(c),e=A[c].e,C=v.filter(function(x){return x.e=='C'});if(!C.length||v.some(function(x){return x.n!=1}))return;
if((e=='O'||e=='S')&&v.length==2&&hs(c).length==1&&!co[C[0].c])add(e=='O'?'hidroksil (ciri alkohol)':'tiol (belerang dan hidrogen)',[c].concat(hs(c)));
if(e=='N'&&v.length<=4&&v.length>=3&&C.length+hs(c).length==v.length&&!C.some(function(x){return co[x.c]}))add(v.length==4?'amonium (amina bermuatan plus)':'amina (nitrogen yang menempel pada karbon)',[c].concat(hs(c)))});
Object.keys(A).forEach(function(c){c=+c;if(A[c].e!='P')return;var o=nb(c).filter(function(x){return x.e=='O'});if(o.length==4)add('fosfat (ada di DNA dan ATP)',[c].concat(o.map(function(x){return x.c})))});
return out}
function gap(a,b){var d=Math.abs(a-b)%360;return Math.min(d,360-d)}
function pairs(c){var u=nb(c).map(function(x){var a=xy(c),b=xy(x.c);return Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI}),out=[];
for(var i=0;i<A[c].p;i++){var best=null,bs=-1;[-90,90,0,180,-45,-135,45,135].forEach(function(d){var s=u.length?Math.min.apply(null,u.map(function(v){return gap(v,d)})):999;if(s>bs+1){bs=s;best=d}});u.push(best);out.push(best)}return out}
function draw(foc){var h='',G=box?groups():[],at=!!E[tool];
function shp(w,f){var q='';G.forEach(function(g){g.c.forEach(function(c){var z=xy(c);q+='<rect x="'+(z[0]-w/2)+'" y="'+(z[1]-w/2)+'" width="'+w+'" height="'+w+'" rx="6" fill="'+f+'"/>'});for(var k in B){var p=k.split('-').map(Number);if(g.c.indexOf(p[0])>=0&&g.c.indexOf(p[1])>=0){var a=xy(p[0]),b=xy(p[1]);q+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+f+'" stroke-width="'+w+'"/>'}}});return q}
h+='<g>';
if(G.length)h+='<mask id="mk" maskUnits="userSpaceOnUse" x="0" y="0" width="576" height="360"><rect width="576" height="360" fill="#fff"/>'+shp(53,'#000')+'</mask><g mask="url(#mk)">'+shp(59,'#FF7272')+'</g>';
for(var k in B){var p=k.split('-'),a=xy(+p[0]),b=xy(+p[1]),l=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/l,uy=(b[1]-a[1])/l;for(var i=0;i<B[k];i++){var o=(i-(B[k]-1)/2)*7;h+='<line x1="'+(a[0]+ux*17-uy*o)+'" y1="'+(a[1]+uy*17+ux*o)+'" x2="'+(b[0]-ux*17-uy*o)+'" y2="'+(b[1]-uy*17+ux*o)+'" stroke="#fff" stroke-width="3"/>'}}
if(drag&&drag.p){var z=xy(drag.c);h+='<line x1="'+z[0]+'" y1="'+z[1]+'" x2="'+drag.p[0]+'" y2="'+drag.p[1]+'" stroke="#fff" stroke-width="2" stroke-dasharray="5 5"/>'}
var top='';for(var c=0;c<W*H;c++){var z=xy(c),t=A[c];top+='<g role="button" tabindex="'+(t||at?0:-1)+'" data-c="'+c+'" aria-label="Baris '+(Math.floor(c/W)+1)+' kolom '+(c%W+1)+': '+(t?E[t.e]+', '+t.p+' pasang titik':'kosong')+'"><rect x="'+(z[0]-35)+'" y="'+(z[1]-35)+'" width="70" height="70" fill="transparent"/>';
if(t){top+='<circle class="h" cx="'+z[0]+'" cy="'+z[1]+'" r="15" fill="none" stroke="'+(at?'none':'#A9BEF8')+'" stroke-dasharray="3 3"/>';if(sel===c)h+='<circle cx="'+z[0]+'" cy="'+z[1]+'" r="15" fill="#fff"/>';
h+='<text x="'+z[0]+'" y="'+z[1]+'" text-anchor="middle" dominant-baseline="central" style="font-size:24px;font-weight:500;fill:'+(sel===c?'#14307A':'#fff')+'">'+t.e+'</text>';
pairs(c).forEach(function(d){var r=d*Math.PI/180,x=z[0]+Math.cos(r)*21,y=z[1]+Math.sin(r)*21;[-5,5].forEach(function(o){h+='<circle cx="'+(x-Math.sin(r)*o)+'" cy="'+(y+Math.cos(r)*o)+'" r="3.3" fill="#fff"/>'})})}
else if(at)top+='<circle class="h" cx="'+z[0]+'" cy="'+z[1]+'" r="4" fill="#A9BEF8"/>';top+='</g>'}
h+='</g>'+top;
$('s').innerHTML=h;$('q').textContent=Q>0?'+'+Q:Q<0?'−'+(-Q):'0';
var n={};G.forEach(function(g){n[g.n]=1});var s=Object.keys(n);$('f').textContent=s.length?'Kotak merah: '+s.join(', ')+'.':'';
document.querySelectorAll('.pk [data-k]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k==tool)});
if(foc!=null){var e=$('s').querySelector('[data-c="'+foc+'"]');if(e)e.focus()}}
function join(a,b){if(!near(a,b)){say('Dua atom itu terlalu jauh. Pasang bersebelahan dulu.');return}save();var k=key(a,b),n=((B[k]||0)+1)%4;if(n)B[k]=n;else delete B[k];say(n?'Tersambung dengan '+n+' garis.':'Garisnya dihapus.')}
function hit(c,f){var t=A[c];
if(E[tool]){if(t)say('Titik itu sudah ada atomnya. Pakai Hapus dulu kalau mau diganti.');else{save();A[c]={e:tool,p:0};say(E[tool]+' terpasang.')}}
else if(!t)say(Object.keys(A).length?'Itu titik kosong. Kliknya tepat di huruf atomnya.':tip());
else if(tool=='garis'){if(sel===null){sel=c;say('Sekarang klik atom di sebelahnya.')}else if(sel===c){sel=null;say('Batal memilih.')}else{var a=sel;sel=null;join(a,c)}}
else if(tool=='titik'){save();t.p=(t.p+1)%5;say(t.p?'Pasangan titik di '+E[t.e]+': '+t.p+'.':'Titiknya dihapus.')}
else{save();delete A[c];for(var b in B)if(b.split('-').indexOf(''+c)>=0)delete B[b];say('Atomnya dihapus.')}
draw(f?c:null)}
function pt(e){var r=$('s').getBoundingClientRect();return[(e.clientX-r.left)*72*W/r.width,(e.clientY-r.top)*72*H/r.height]}
function cell(p){var x=Math.floor(p[0]/72),y=Math.floor(p[1]/72);return x<0||y<0||x>=W||y>=H?null:y*W+x}
$('s').onpointerdown=function(e){if(e.button)return;var c=cell(pt(e));if(c!==null)drag={c:c}};
window.addEventListener('pointermove',function(e){if(drag&&tool=='garis'&&A[drag.c]){var p=pt(e);if(cell(p)!==drag.c||drag.p){drag.p=p;draw()}}});
window.addEventListener('pointerup',function(e){if(!drag)return;var d=drag,c=cell(pt(e));drag=null;if(c===d.c)hit(c);else if(d.p){sel=null;if(c!==null&&A[c])join(d.c,c);else say('Tarikannya belum sampai ke atom. Lepaskan tepat di huruf atomnya.');draw()}});
window.addEventListener('pointercancel',function(){drag=null;draw()});
$('s').onkeydown=function(e){var g=e.target.closest('[data-c]');if(g&&(e.key=='Enter'||e.key==' ')){e.preventDefault();hit(+g.dataset.c,1)}};
$('u').onclick=function(){if(!past.length){say('Belum ada yang bisa dibatalkan.');return}var o=JSON.parse(past.pop());A=o[0];B=o[1];Q=o[2];sel=null;ok=false;say('Langkah terakhir dibatalkan.');draw()};
$('k').onclick=function(){save();A={};B={};Q=0;sel=null;say('Papan dikosongkan.');draw()};
$('x').onclick=function(){save();A={};B={};Q=0;sel=null;[[17,'H',0],[18,'N',1],[19,'C',0],[20,'C',0],[21,'O',2],[22,'H',0],[10,'H',0],[11,'H',0],[27,'H',0],[12,'O',2]].forEach(function(a){A[a[0]]={e:a[1],p:a[2]}});[[17,18],[10,18],[18,19],[11,19],[19,27],[19,20],[20,21],[21,22]].forEach(function(b){B[key(b[0],b[1])]=1});B['12-20']=2;say('Contoh: glisin, asam amino paling sederhana.');draw()};
$('b').onclick=function(){box=!box;this.setAttribute('aria-pressed',box);draw()};
$('q0').onclick=function(){if(Q>-4){save();Q--;draw()}};$('q1').onclick=function(){if(Q<4){save();Q++;draw()}};
$('g').onclick=function(){var ks=Object.keys(A);if(!ks.length){say('Papannya masih kosong. Pasang atom dulu.');return}
if(ks.length>1&&!Object.keys(B).length&&!ok){ok=true;say('Belum ada garis yang menyambung atomnya. Kalau memang begitu, klik Kirim sekali lagi.');return}
var n={},N={};ks.forEach(function(c){var e=A[c].e;n[e]=(n[e]||0)+1;N[c]=e+n[e]});
var g=Object.keys(B).map(function(k){var p=k.split('-');return N[p[0]]+'-'+N[p[1]]+' '+B[k]+' garis'}),d=ks.filter(function(c){return A[c].p}).map(function(c){return N[c]+' '+A[c].p+' pasang'});
sendPrompt('Cek gambarku dari papan klik. '+(tugas?'Tugas: '+tugas+' ':'')+'Atom: '+ks.map(function(c){return N[c]}).join(', ')+'. Garis: '+(g.join(', ')||'tidak ada')+'. Titik: '+(d.join(', ')||'tidak ada')+'. Muatan: '+$('q').textContent+'.')};
(function(){var w=1152,h=720,s=7;function R(){s=(s*16807)%2147483647;return s/2147483647}
function blur(a){var o=new Float32Array(w*h);for(var y=0;y<h;y++)for(var x=0;x<w;x++){var i=y*w+x,X=x+1<w?1:0,Y=y+1<h?w:0;o[i]=(a[i]+a[i+X]+a[i+Y]+a[i+X+Y])/4}return o}
function noise(){var a=new Float32Array(w*h);for(var i=0;i<a.length;i++)a[i]=R();return blur(a)}
var gx=9,gy=7,g=[];for(var i=0;i<(gx+1)*(gy+1);i++)g.push(R());
function low(x,y){var u=x/w*gx,v=y/h*gy,a=Math.floor(u),b=Math.floor(v);u-=a;v-=b;u=u*u*(3-2*u);v=v*v*(3-2*v);var k=b*(gx+1)+a;return(g[k]*(1-u)+g[k+1]*u)*(1-v)+(g[k+gx+1]*(1-u)+g[k+gx+2]*u)*v}
var c=$('t').getContext('2d'),d=c.createImageData(w,h),p=d.data,n=noise();
for(var i=0;i<n.length;i++){var q=n[i]-.5,l=low(i%w,Math.floor(i/w)),k=i*4;if(q>=0){p[k]=205;p[k+1]=218;p[k+2]=255;p[k+3]=Math.min(255,q*250+l*26)}else{p[k]=4;p[k+1]=12;p[k+2]=44;p[k+3]=Math.min(255,-q*330)}}c.putImageData(d,0,0);
c=$('e').getContext('2d');d=c.createImageData(w,h);p=d.data;n=noise();
for(var i=0;i<n.length;i++){var k=i*4;p[k]=20;p[k+1]=48;p[k+2]=122;p[k+3]=n[i]>.6?Math.min(215,(n[i]-.6)*2600):0}c.putImageData(d,0,0)})();
$('tg').textContent=tugas;$('tg').hidden=!tugas;if(!box)$('b').hidden=true;if(root.dataset.contoh!='ya')$('x').hidden=true;
draw()})();