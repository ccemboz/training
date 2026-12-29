/* Ders sonu: "Dersi tamamla", sıradaki hazır ders ve müfredat.
   Kullanım: <div id="mufredat" data-ders="4.3"></div><script src="assets/ders-sonu.js" defer></script>
   Bölüm ve ders adları index.json'dan gelir. Görünüm ders-6-1 ile aynıdır. */
(async()=>{
 'use strict';
 const host=document.getElementById('mufredat');if(!host)return;
 const code=host.dataset.ders,DONE='atolye-tamamlanan';
 // 7.2 USD dersi 7.1 oldu: eski kaydı bir kez taşı (assets/catalog.js ile aynı)
 try{if(!localStorage.getItem('atolye-7-1-tasindi')){
   const v=JSON.parse(localStorage.getItem(DONE)||'[]');
   if(Array.isArray(v)&&v.includes('7.2'))localStorage.setItem(DONE,JSON.stringify([...new Set(v.map(c=>c==='7.2'?'7.1':c))]));
   if(code!=='7.2'&&localStorage.getItem('atolye-son-ders')==='7.2')localStorage.setItem('atolye-son-ders','7.1');
   localStorage.setItem('atolye-7-1-tasindi','1');
 }}catch{}
 const css=`
:host{--ink:#f0f2eb;--muted:#c0c6bd;--soft:#a8afa6;--hair:#3d453f;--card:#202523;--wash:#272e29;--accent:#ff7944;--accent-ink:#ff9a6e;--accent-pale:#392a22;--green:#98dfbd;--green-bg:#213c30;--mono:'SFMono-Regular',Consolas,'Liberation Mono',monospace;
 display:block;width:min(1160px,94%);margin:0 auto;padding-bottom:3rem;scroll-margin-top:16px;color-scheme:dark;color:var(--ink);font:16px/1.55 'Inter TR',Inter,Arial,sans-serif;text-align:left}
.site-not{margin-top:4rem;padding:1.6rem 0 0;border-top:1px solid var(--hair);color:var(--muted);font-size:.83rem}
*{box-sizing:border-box}[hidden]{display:none!important}a{color:inherit}h2,p,ol{margin:0}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.finish-line{display:flex;justify-content:space-between;align-items:center;gap:1rem;margin-top:1.5rem;border-top:1px solid var(--hair);padding:1.15rem 0}
.finish-line a{display:flex;flex-direction:column;text-align:right;text-decoration:none}.finish-line a small{font-size:.77rem;color:var(--soft)}.finish-line a b{font-size:1rem;font-weight:600}.finish-line a:hover b{text-decoration:underline}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.59rem;min-height:46px;padding:.6rem 1.14rem;font:590 .92rem/1.22 inherit;font-family:inherit;border:1px solid var(--hair);border-radius:5px;background:transparent;color:var(--ink);cursor:pointer}
.btn:hover{border-color:var(--ink);background:var(--wash)}.btn[aria-pressed=true]{color:var(--green);background:var(--green-bg);border-color:var(--green)}
.curriculum{padding-top:2rem;margin-top:1.35rem;border-top:1px solid var(--hair);display:grid;grid-template-columns:minmax(220px,.64fr) minmax(0,1.36fr);gap:clamp(2rem,5.5vw,6rem)}
.eyebrow{display:flex;align-items:center;gap:.65rem;margin-bottom:1rem;color:var(--accent-ink);font:600 .77rem/1.3 var(--mono);letter-spacing:.105em;text-transform:uppercase}.eyebrow:before{content:"";width:24px;height:2px;background:var(--accent);flex:none}
h2{font-size:clamp(2rem,3.4vw,3.35rem);font-weight:620;letter-spacing:-.064em;line-height:1.05}.lead{color:var(--muted);margin:.95rem 0 1.25rem;max-width:24rem}
.field{display:flex;align-items:center;min-height:47px;max-width:25rem;background:var(--card);border:1px solid var(--hair);border-radius:5px;padding:0 .8rem;gap:.55rem;color:var(--muted)}.field:focus-within{border-color:var(--accent);outline:2px solid var(--accent-pale)}
.field input{min-width:0;flex:1;width:100%;min-height:44px;border:0;outline:none;background:transparent;color:var(--ink);font:1rem/1.3 inherit;font-family:inherit}.counts{margin:.8rem 0;color:var(--muted);font-size:.84rem}
.chapter{border-bottom:1px solid var(--hair)}.chapter:first-of-type{border-top:1px solid var(--hair)}
summary{list-style:none;display:grid;grid-template-columns:auto 1fr auto 30px;align-items:center;gap:1rem;min-height:65px;cursor:pointer}summary::-webkit-details-marker{display:none}
.chap-no{color:var(--accent-ink);font:500 .84rem var(--mono)}summary b{font-size:1.12rem;letter-spacing:-.038em;font-weight:600}.chap-count{color:var(--muted);font-size:.85rem}.chapter[open] summary svg{transform:rotate(180deg)}
.rows{margin:0 0 .9rem;padding:0;list-style:none}.lesson-row{display:flex;align-items:center;gap:.8rem;min-height:45px;padding:.48rem .65rem;border-top:1px solid var(--hair);font-size:.94rem;color:var(--muted)}
.mono{font:.83rem var(--mono);flex:none;font-variant-numeric:tabular-nums}.status{margin-left:auto;flex:none;font-weight:500;font-size:.76rem;line-height:1.3;white-space:nowrap}
.ready{color:var(--ink);background:var(--green-bg);border-color:transparent;text-decoration:none}.ready .status,.ready .mono{color:var(--green)}.ready:hover{text-decoration:underline}
.here{background:var(--accent-pale);color:var(--ink)}.here .status,.here .mono{color:var(--accent-ink)}.empty{padding:1.25rem;border:1px dashed var(--hair);border-radius:5px;color:var(--muted)}
@media(max-width:750px){.curriculum{grid-template-columns:1fr;gap:1.1rem}.lead{max-width:40rem}.field{max-width:none}h2{font-size:2.15rem}.counts{margin:.55rem 0 0}}
@media(max-width:620px){.finish-line{align-items:flex-start;flex-direction:column}.finish-line a{text-align:left}summary{gap:.7rem;min-height:58px}.lesson-row{gap:.48rem;font-size:.88rem}.status{font-size:.73rem}}`;
 const make=(tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e};
 const svg=(d,s=17)=>{const t=document.createElement('template');t.innerHTML='<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';return t.content.firstChild};
 const plain=v=>v.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').trim();
 const root=host.attachShadow({mode:'open'});root.append(make('style',{textContent:css}));
 try{new FontFace('Inter TR','url(assets/inter-latin-tr.woff2)',{weight:'100 900',display:'swap'}).load().then(f=>document.fonts.add(f)).catch(()=>{})}catch{}
 let data;
 try{const r=await fetch('index.json',{cache:'no-cache'});if(!r.ok)throw Error(r.status);data=await r.json();if(!data.chapters)throw Error('chapters')}
 catch(e){console.error(e);root.append(make('p',{className:'lead'},'Müfredat yüklenemedi. ',make('a',{href:'index.html#mufredat',textContent:'Ana sayfadaki müfredata git'})));return}
 const ready=[...data.lessons].sort((a,b)=>a.code.localeCompare(b.code,'tr',{numeric:true})),by=Object.fromEntries(ready.map(d=>[d.code,d])),next=ready[(ready.findIndex(d=>d.code===code)+1)%ready.length];
 // tamamlandı işareti, ana sayfadaki kartlarla aynı kayıt
 const done=()=>{try{const v=JSON.parse(localStorage.getItem(DONE)||'[]');return Array.isArray(v)?v:[]}catch{return[]}};
 const label=make('span'),button=make('button',{className:'btn',type:'button'},svg('<path d="m4 12 5 5L20 6"/>'),label);
 const sync=()=>{const y=done().includes(code);button.setAttribute('aria-pressed',y);label.textContent=y?'Ders tamamlandı':'Dersi tamamla'};
 button.onclick=()=>{const v=done();try{localStorage.setItem(DONE,JSON.stringify(v.includes(code)?v.filter(x=>x!==code):[...v,code]))}catch{}sync()};sync();
 root.append(make('div',{className:'finish-line'},button,make('a',{href:next.file},make('small',{textContent:'Sıradaki hazır ders'}),make('b',{textContent:next.code+' · '+next.name}))));
 // müfredat
 const total=data.chapters.reduce((n,c)=>n+c[1].length,0),words=['sıfır','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz','on','on bir','on iki'],all=data.chapters.length+' bölüm · '+total+' ders';
 const count=make('p',{className:'counts',textContent:all});count.setAttribute('role','status');
 const box=make('input',{type:'search',placeholder:'Müfredatta ara',autocomplete:'off'});box.setAttribute('aria-label','Müfredatta ders veya bölüm ara');
 const chapters=make('div',{className:'chapters'}),empty=make('p',{className:'empty',hidden:true,textContent:'Bu aramayla eşleşen ders bulunamadı.'});
 data.chapters.forEach(([name,lessons],sira)=>{const i=sira+(data.first??1)-1;
  const rows=make('ol',{className:'rows'});let n=0,open=false;
  lessons.forEach((title,j)=>{
   const id=(i+1)+'.'+(j+1),d=by[id],here=id===code;if(d)n++;if(here)open=true;
   const row=make(d&&!here?'a':'div',{className:'lesson-row'+(here?' here':d?' ready':'')},make('span',{className:'mono',textContent:id}),make('span',{textContent:d?d.name:title}),make('span',{className:'status',textContent:here?'Buradasın':d?'Dersi aç':'Planlandı'}));
   if(here)row.setAttribute('aria-current','page');else if(d)row.href=d.file;
   const li=make('li',{},row);li.key=plain(id+' '+title+' '+(d?d.search:''));rows.append(li)});
  const box2=make('details',{className:'chapter',open},make('summary',{},make('span',{className:'chap-no',textContent:String(i+1).padStart(2,'0')}),make('b',{textContent:name}),make('span',{className:'chap-count',textContent:n?n+'/'+lessons.length+' hazır':lessons.length+' ders'}),svg('<path d="m6 9 6 6 6-6"/>')),rows);
  box2.key=plain((i+1)+' '+name);chapters.append(box2)});
 chapters.append(empty);
 const was=new Map();
 box.oninput=()=>{const t=plain(box.value);let sum=0;
  chapters.querySelectorAll('.chapter').forEach(ch=>{if(t&&!was.has(ch))was.set(ch,ch.open);const hit=ch.key.includes(t);let n=0;
   ch.querySelectorAll('li').forEach(li=>{li.hidden=!!t&&!hit&&!li.key.includes(t);if(!li.hidden)n++});sum+=n;ch.hidden=!n;
   if(t)ch.open=n>0;else if(was.has(ch))ch.open=was.get(ch)});
  if(!t)was.clear();empty.hidden=sum!==0;count.textContent=t?sum+' ders bulundu.':all};
 const field=make('label',{className:'field'},svg('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',18),box);
 const section=make('section',{className:'curriculum'},make('div',{},make('p',{className:'eyebrow',textContent:'Ders programı'}),make('h2',{textContent:'Müfredat'}),make('p',{className:'lead',textContent:'Temel bilgilerden elektriklilere '+(words[data.chapters.length]||data.chapters.length)+' bölüm. Bir bölümü aç ya da aradığın dersi bul.'}),field,count),chapters);
 section.setAttribute('aria-label','Müfredat');root.append(section,make('footer',{className:'site-not',textContent:'Bu site bağımsız ve kişisel bir eğitim projesidir. Görseller şematiktir, ölçüler orantılı değildir.'}));
 if(location.hash==='#mufredat')host.scrollIntoView();
})();
