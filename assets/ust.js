/* Bağımsız ders sayfalarının üst düğmeleri: açık/koyu tema ve Çıkış.
   Kayıt adları ve davranış assets/shared.js ile aynıdır. */
(()=>{
 'use strict';
 const root=document.documentElement,btn=document.getElementById('ust-tema'),dark=matchMedia('(prefers-color-scheme:dark)');
 const read=()=>{try{return localStorage.getItem('atolye-tema')}catch{return null}};
 const icon=d=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
 const SUN='<circle cx="12" cy="12" r="3.8"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4m11.2 11.2L19 19M19 5l-1.4 1.4M6.4 17.6 5 19"/>',MOON='<path d="M20.5 13.3a8.6 8.6 0 0 1-9.8-9.8 8.8 8.8 0 1 0 9.8 9.8z"/>';
 function show(theme){
  root.dataset.theme=theme;const label=theme==='dark'?'Açık temaya geç':'Koyu temaya geç';
  btn.innerHTML=icon(theme==='dark'?SUN:MOON);btn.title=label;btn.setAttribute('aria-label',label);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#101615':'#f8f8f4');
 }
 const sync=()=>show(read()??(dark.matches?'dark':'light'));
 btn.onclick=()=>{const next=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('atolye-tema',next)}catch{}show(next)};
 dark.addEventListener('change',sync);addEventListener('storage',e=>{if(e.key==='atolye-tema')sync()});sync();
 // Ortak sözlük: assets/terimler.js ilk açılışta yüklenir
 const bag=document.querySelector('.ust .ust-bag');
 if(bag){const t=document.createElement('button');t.type='button';t.className='ust-terim';t.textContent='Terimler';bag.append(t);
  t.onclick=()=>{if(window.terimlerAc)return window.terimlerAc();const s=document.createElement('script');s.src='assets/terimler.js';s.onload=()=>window.terimlerAc();document.body.append(s)}}
 document.getElementById('ust-cikis').onclick=()=>{for(const s of['localStorage','sessionStorage'])try{window[s].removeItem('devir-giris-2')}catch{}location.replace('index.html')};
})();
