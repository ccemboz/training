(() => {
  'use strict';
  const select = (s, root = document) => root.querySelector(s);
  const all = (s, root = document) => [...root.querySelectorAll(s)];
  const info = JSON.parse(select('#course-data').textContent);
  const symbols = JSON.parse(select('#icons-data').textContent);
  const icon = (name,size=20) => '<svg class="ico" aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+symbols[name]+'</svg>';
  function storage(scope, method, key, value) {
    try {return window[scope][method](key, ...(value===undefined?[]:[value]));} catch {return null;}
  }
  const read = (key) => storage('localStorage','getItem',key);
  const write = (key,value) => storage('localStorage','setItem',key,value);
  const normalized = (value) => value.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').trim();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $menu=select('#mobile-nav'), $menuButton=select('#menu-button');
  function closeMenu() { $menu.hidden=true; $menuButton.setAttribute('aria-expanded','false');$menuButton.innerHTML=icon('menu'); }
  $menuButton.addEventListener('click',()=>{const open=$menu.hidden; $menu.hidden=!open;$menuButton.setAttribute('aria-expanded',String(open));$menuButton.innerHTML=icon(open?'close':'menu');});
  $menu.addEventListener('click',closeMenu);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$menu.hidden){closeMenu();$menuButton.focus();}});
  document.addEventListener('pointerdown',e=>{if(!$menu.hidden&&!e.target.closest('.topbar'))closeMenu();});
  const themeBtn=select('#theme-button'), themeQuery=matchMedia('(prefers-color-scheme:dark)');
  function syncTheme() {
    const theme=read('atolye-tema')??(themeQuery.matches?'dark':'light');
    document.documentElement.dataset.theme=theme;
    themeBtn.innerHTML=icon(theme==='dark'?'sun':'moon',19);
    themeBtn.setAttribute('aria-label',theme==='dark'?'Açık temaya geç':'Koyu temaya geç');
    themeBtn.title=themeBtn.getAttribute('aria-label');
    document.dispatchEvent(new Event('workshop-theme'));
  }
  themeBtn.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';write('atolye-tema',next);document.documentElement.dataset.theme=next;themeBtn.innerHTML=icon(next==='dark'?'sun':'moon',19);themeBtn.setAttribute('aria-label',next==='dark'?'Açık temaya geç':'Koyu temaya geç');themeBtn.title=themeBtn.getAttribute('aria-label');document.dispatchEvent(new Event('workshop-theme'));});
  themeQuery.addEventListener('change',syncTheme);syncTheme();
  const dict=select('#dictionary'),search=select('#dict-search');
  function filterTerms(){const needle=normalized(search.value);let n=0;
    for(const item of all('.term-list li')){item.hidden=!normalized(item.textContent).includes(needle);if(!item.hidden)n++;}
    select('#dict-empty').hidden=n>0;
  }
  all('[data-dictionary]').forEach(b=>b.addEventListener('click',()=>{closeMenu();search.value='';filterTerms();dict.showModal();search.focus();}));
  search.addEventListener('input',filterTerms);
  all('dialog').forEach(dialog=>{
    dialog.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>dialog.close()));
    dialog.addEventListener('click',e=>{
      if(e.target!==dialog)return;const box=dialog.getBoundingClientRect();
      if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close();
    });
  });
  const gate=select('#access'),password=select('#access-password'),message=select('#access-message'), gateSubmit=select('#access-submit');
  const KEY='devir-giris-2'; // Şifre değişince sondaki sayıyı bütün dosyalarda artır: eski oturumlar kapanır.
  storage('localStorage','removeItem','devir-giris');storage('sessionStorage','removeItem','devir-giris');
  let sessionOK=read(KEY)==='1'||storage('sessionStorage','getItem',KEY)==='1';
  const here=info.current, homeFile='index.html';
  let pending='', success=false,busy=false;
  const knownPages=new Set(Object.values(info.links));
  function showGate(target=''){
    if(busy)return;
    pending=knownPages.has(target)?target:'';
    success=false;message.textContent='';password.value='';password.type='password';resetEye();
    password.closest('.field').classList.remove('bad');select('.gate-dial').classList.remove('on');
    select('#gate-context').textContent=pending?'“'+info.titles[pending]+'” dersini açmak için atölye şifreni gir.':'Dersleri açmak için atölye şifreni gir. Bu tarayıcı girişini hatırlar.';
    if(!gate.open)gate.showModal();password.focus();
  }
  function openLesson(url){if(!knownPages.has(url))return;if(sessionOK){location.assign(url);}else showGate(url);}
  function updateUser(){
    all('[data-access]').forEach(b=>{b.innerHTML=icon(sessionOK?'exit':'key',17)+'<span class="access-long">'+(sessionOK?'Çıkış':'Derslere giriş')+'</span><span class="access-short">'+(sessionOK?'Çıkış':'Giriş')+'</span>';b.setAttribute('aria-label',sessionOK?'Atölyeden çıkış yap':'Derslere giriş');});
  }
  function resetEye(){const b=select('#show-password');const shown=password.type==='text';b.innerHTML=icon(shown?'eyeoff':'eye',19);b.setAttribute('aria-label',shown?'Şifreyi gizle':'Şifreyi göster');b.setAttribute('aria-pressed',String(shown));}
  select('#show-password').addEventListener('click',()=>{password.type=password.type==='password'?'text':'password';resetEye();password.focus();});
  function completeAccess(){
    sessionOK=true;write(KEY,'1');storage('sessionStorage','setItem',KEY,'1');success=true;updateUser();
    if(here)document.dispatchEvent(new Event('workshop-access'));
    const dest=pending;gate.close();pending='';
    if(dest&&!here)location.assign(dest);else if(!here)select('#dersler')?.scrollIntoView({behavior:reduced?'instant':'smooth'});
  }
  async function digest(text){
    const bytes=new TextEncoder().encode(text);
    if(window.crypto?.subtle){const out=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));return Array.from(out,b=>b.toString(16).padStart(2,'0')).join('');}
    return window.workshopSHA256(bytes);
  }
  select('#access-form').addEventListener('submit',async e=>{
    e.preventDefault();if(busy)return;
    const value=password.value.trim();
    if(!value){message.textContent='Atölye şifreni yaz.';password.focus();return;}
    busy=true;gateSubmit.disabled=true;
    try{
      if(await digest(value)===info.accessHash){
        select('.gate-dial').classList.add('on');message.textContent='Giriş tamamlandı.';
        if(!reduced)await new Promise(resolve=>setTimeout(resolve,320));
        if(gate.open)completeAccess();
      }else{message.textContent='Şifre doğru değil. Yeniden deneyebilirsin.';password.closest('.field').classList.add('bad');password.select();}
    }catch{message.textContent='Şifre kontrol edilemedi. Yeniden deneyebilirsin.';}
    finally{gateSubmit.disabled=false;busy=false;}
  });
  password.addEventListener('input',()=>{message.textContent='';password.closest('.field').classList.remove('bad');});
  gate.addEventListener('close',()=>{if(here&&!success&&!sessionOK)location.replace(homeFile+'#dersler');});
  all('[data-access]').forEach(b=>b.addEventListener('click',()=>{
    if(sessionOK){sessionOK=false;storage('localStorage','removeItem',KEY);storage('sessionStorage','removeItem',KEY);updateUser();if(here)location.replace(homeFile);else document.dispatchEvent(new Event('workshop-signout'));}
    else showGate();
  }));
  document.addEventListener('click',e=>{const a=e.target.closest('a[data-lesson]');if(!a||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();openLesson(a.getAttribute('href'));});
  function completed(){try{const val=JSON.parse(read('atolye-tamamlanan')||'[]');return Array.isArray(val)?val.filter(id=>info.links[id]):[];}catch{return [];}}
  function markCompleted(id){const ids=completed();const next=ids.includes(id)?ids.filter(v=>v!==id):ids.concat(id);write('atolye-tamamlanan',JSON.stringify(next));return next.includes(id);}
  function filterChapters() {
    const box=select('#course-search');if(!box)return;
    const oldState=new Map();
    box.addEventListener('input',()=>{
      const term=normalized(box.value);let total=0;
      all('.chapter').forEach(ch=>{
        if(term&&!oldState.has(ch))oldState.set(ch,ch.open);
        const chapMatches=normalized(ch.dataset.chapter).includes(term);
        let count=0;
        all('.curr-item',ch).forEach(row=>{
          const found=!term||chapMatches||normalized(row.dataset.title).includes(term);
          row.hidden=!found;if(found)count++;
        });
        total+=count;ch.hidden=count===0;
        if(term)ch.open=count>0;else if(oldState.has(ch))ch.open=oldState.get(ch);
      });
      if(!term)oldState.clear();
      select('#course-empty').hidden=total!==0;
      select('#search-count').textContent=term?total+' ders bulundu.':'10 bölüm · 40 ders';
    });
  }
  filterChapters();updateUser();
  window.Workshop={select,all,info,icon,normalized,read,write,reduced,openLesson,completed,markCompleted,isOpen:()=>sessionOK,
    requireAccess:()=>{if(!sessionOK)showGate(info.links[here]);return sessionOK;}};
  window.addEventListener('pageshow',e=>{if(!e.persisted)return;sessionOK=read(KEY)==='1'||storage('sessionStorage','getItem',KEY)==='1';updateUser();if(here&&!sessionOK)location.replace(homeFile);});
})();
