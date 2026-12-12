/* عامل الخدمة: يحفظ التطبيق كله في الجهاز ليعمل دون إنترنت، ويجلب الأحدث عند صدوره */
var VERSION='d9a5fac961';
var CACHE='mizan-'+VERSION;
var ASSETS=["./", "fonts.css", "manifest.webmanifest", "icon192.png", "icon512.png", "icon180.png", "fonts/Amiri-400-arabic.woff2", "fonts/Amiri-400-latin.woff2", "fonts/Amiri-700-arabic.woff2", "fonts/Amiri-700-latin.woff2", "fonts/IBMPlexSansArabic-400-arabic.woff2", "fonts/IBMPlexSansArabic-400-latin.woff2", "fonts/IBMPlexSansArabic-500-arabic.woff2", "fonts/IBMPlexSansArabic-500-latin.woff2", "fonts/IBMPlexSansArabic-700-arabic.woff2", "fonts/IBMPlexSansArabic-700-latin.woff2", "favicon32.png", "maskable192.png", "maskable512.png"];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){
    return Promise.all(ASSETS.map(function(u){
      return fetch(new Request(u,{cache:'reload'})).then(function(r){if(!r.ok)throw new Error(u+' '+r.status);return c.put(u,r)});
    }));
  }).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k.indexOf('mizan-')===0&&k!==CACHE}).map(function(k){return caches.delete(k)}));
  }).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  var req=e.request;if(req.method!=='GET')return;
  var url=new URL(req.url);if(url.origin!==location.origin)return;
  if(req.mode==='navigate'){
    e.respondWith(caches.open(CACHE).then(function(c){return c.match('./')}).then(function(r){return r||fetch(req)}));
    return;
  }
  e.respondWith(caches.open(CACHE).then(function(c){return c.match(req,{ignoreSearch:true})}).then(function(r){return r||fetch(req)}));
});
