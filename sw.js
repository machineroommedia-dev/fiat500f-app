// Cache offline della web app 500F 3D. Cambia VERSION a ogni aggiornamento dei file.
const VERSION='500f-v69';
const FILES=['./',"cat.json","foto/vero_balestra.webp","foto/vero_sosp_ant.webp","foto/vero_tiranteria.webp","foto/vero_coppa_cambio.webp","foto/vero_esterno.webp","foto/vero_interni.webp","foto/vero_marmitta.webp","foto/vero_ruota.webp","foto/vero_semiassi.webp","foto/vero_sottoscocca.webp","foto/vero_volante.webp","foto/vero_liquido_freni.webp","foto/vero_ruota_scorta.webp","foto/vero_serbatoio.webp","foto/vero_tappo_serbatoio.webp","foto/vero_vano_ant.webp","foto/vero_bobina.webp","foto/vero_bocchettone.webp","foto/vero_carburatore.webp","foto/vero_cavi.webp","foto/vero_collettore.webp","foto/vero_coperchio.webp","foto/vero_filtro_aria.webp","foto/vero_motore.webp","foto/vero_occhiello.webp","foto/vero_pompa.webp","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","index.html","manifest.webmanifest","vendor/OrbitControls.js","vendor/RoomEnvironment.js","vendor/three.min.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
const u=new URL(r.url);
if(u.origin===location.origin&&r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(VERSION).then(x=>x.put('./',c));return res;}).catch(()=>caches.match('./')));return;}
if(u.origin===location.origin){e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{const c=res.clone();caches.open(VERSION).then(x=>x.put(r,c));return res;})));return;}
if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const c=res.clone();caches.open(VERSION).then(x=>x.put(r,c));return res;}).catch(()=>m)));}
});
