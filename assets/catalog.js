(async()=>{
 // 7.2 USD dersi 7.1 oldu: ilerleme kaydını bir kez taşı
 try{if(!localStorage.getItem('atolye-7-1-tasindi')){
   const key='atolye-tamamlanan',v=JSON.parse(localStorage.getItem(key)||'[]');
   if(Array.isArray(v)&&v.includes('7.2'))localStorage.setItem(key,JSON.stringify([...new Set(v.map(c=>c==='7.2'?'7.1':c))]));
   if(localStorage.getItem('atolye-son-ders')==='7.2')localStorage.setItem('atolye-son-ders','7.1');
   localStorage.setItem('atolye-7-1-tasindi','1');
 }}catch{}
 const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
 const text=(s,t)=>{const e=$(s);if(e)e.textContent=t};
 const element=(tag,t)=>{const el=document.createElement(tag);if(t!=null)el.textContent=t;return el};
 const load=async path=>{
   const response=await fetch(path,{cache:'no-cache'});
   if(!response.ok)throw Error(path);
   return response.json();
 };
 const script=name=>new Promise((resolve,reject)=>{
   const s=element('script');s.src='assets/'+name+'.js';s.onload=resolve;s.onerror=reject;document.body.append(s);
 });
 const course=$('#course-data'),info=JSON.parse(course.textContent),reader=$('#reading'),home=$('.card-grid');
 const sources=(ul,d)=>{
   ul.replaceChildren();
   for(const [label,url] of d.sources){
     const a=element('a',label);a.href=url;a.rel='noopener noreferrer';a.target='_blank';
     const li=element('li');li.append(a);ul.append(li);
   }
 };
 try{
  const idx=await load('index.json');
  if(reader)info.current=new URLSearchParams(location.search).get('kod');
  const current=idx.lessons.find(d=>d.code===(home?idx.latest:info.current));
  if(!current||reader&&current.model)throw Error('Ders bulunamadı');
  const record=await load(current.json);
  if(record.code!==current.code)throw Error('Kod uyuşmuyor');
  for(const d of idx.lessons){
    info.links[d.code]=d.file;info.titles[d.file]=d.name;
    const li=all('.curr-item').find(el=>el.dataset.title.startsWith(d.code+' '));
    if(!li)continue;
    li.dataset.title=d.code+' '+d.search;
    const row=li.firstElementChild;
    row.children[1].textContent=d.name;
    if(info.current===d.code){
     const here=element('div');here.className='lesson-row here';here.setAttribute('aria-current','page');here.append(...row.childNodes);here.lastElementChild.textContent='Buradasın';row.replaceWith(here);
    }else{
     const a=element('a');a.href=d.file;a.className='lesson-row ready';a.dataset.lesson='';
     a.append(...row.childNodes);a.lastElementChild.textContent='Dersi aç';row.replaceWith(a);
    }
  }
  if(!home){
    all('.curr-item').find(el=>el.dataset.title.startsWith(current.code+' '))?.closest('.chapter').setAttribute('open','');
    const order=[...idx.lessons].sort((a,b)=>a.code.localeCompare(b.code,'tr',{numeric:true}));
    const next=order[(order.findIndex(d=>d.code===current.code)+1)%order.length],line=$('.finish-line');
    let a=line.querySelector('a');if(!a){a=element('a');a.dataset.lesson='';line.append(a);}
    a.href=next.file;a.replaceChildren(element('small','Sıradaki hazır ders'),element('b',next.code+' · '+next.name));
  }
  course.textContent=JSON.stringify(info);
  all('.chapter').forEach(ch=>{
    const n=ch.querySelectorAll('.ready,.here').length;
    if(n)ch.querySelector('.chap-count').textContent=n+'/'+ch.querySelectorAll('.curr-item').length+' hazır';
  });
  if(home){
    const sample=home.firstElementChild;
    const filters=$('.filters'),allButton=filters.querySelector('button');
    filters.replaceChildren(allButton);home.replaceChildren();
    const groups=new Map();
    for(const d of idx.lessons){
     const a=sample.cloneNode(true),group=d.code.split('.')[0];
     a.dataset.group=group;a.dataset.code=d.code;a.href=d.file;
     const img=a.querySelector('img');img.src='content/'+d.image;img.alt=d.alt;
     a.querySelector('.card-code').textContent='DERS '+d.code;
     a.querySelector('.card-meta span').textContent=d.chapter.toLocaleUpperCase('tr');
     a.querySelector('h3').textContent=d.name;
     a.querySelector('p').textContent=d.code===idx.latest?record.desc:d.desc;
     a.querySelector('.card-base span').lastChild.textContent=d.model?'Etkileşimli model':'Okuma';
     home.append(a);groups.set(group,d.chapter);
    }
    for(const [id,label] of [...groups].sort((a,b)=>a[0]-b[0])){
     const btn=element('button',label);btn.dataset.filter=id;btn.setAttribute('aria-pressed','false');filters.append(btn);
    }
    text('.hero-stats div:last-child dt',idx.lessons.filter(d=>d.model).length);
    text('#card-count',idx.lessons.length+' / '+idx.lessons.length);
  }else{
    const d=record;
    document.title=d.code+' · '+d.name+' | CCemBoz.com Training';
    text('.lesson-head h1',d.name);text('.lesson-lead',d.lead);
    if(reader){
     text('.lesson-head .eyebrow',d.code+' · '+current.chapter);
     const img=element('img');img.src='content/'+d.image;img.alt=d.alt;
     const ul=element('ul');sources(ul,d);
     reader.append(img,element('h2',d.title),...d.paragraphs.map(p=>element('p',p)),element('h2','Kendini dene'),element('p',d.exercise),element('p',d.note),element('h2','Kaynaklar'),ul);
    }else if(d.code==='7.1'){
     text('.usd-read article h2',d.title);
     all('.usd-read article p:not(.eyebrow)').forEach((p,i)=>p.textContent=d.paragraphs[i]);
     text('.quiz + .usd-meta',d.note);
     sources($('#usd-sources ul'),d);
     const detail=element('p',d.exercise);detail.className='usd-meta';$('#lab').after(detail);
    }else{
     const pane=$('#pane-overview'),h=pane.querySelector('h2');
     h.textContent=d.title;
     pane.querySelectorAll(':scope > p').forEach(p=>p.remove());
     h.after(...d.paragraphs.map(p=>element('p',p)));
     const note=element('p',d.note);note.className='lesson-note';
     pane.querySelector('h3').after(element('p',d.exercise),note);
     sources(pane.querySelector('.sources ul'),d);
    }
  }
  await script('shared');
  if(reader){
    const start=()=>{
     reader.hidden=$('.finish-line').hidden=false;
     Workshop.write('atolye-son-ders',record.code);
     const button=$('#complete');
     function update(){
      const done=Workshop.completed().includes(record.code);
      button.textContent=done?'Ders tamamlandı':'Dersi tamamla';button.setAttribute('aria-pressed',done);
     }
     button.onclick=()=>{Workshop.markCompleted(record.code);update()};update();
    };
    document.addEventListener('workshop-access',start);if(Workshop.requireAccess())start();
  }else await script(home?'home':info.current==='7.1'?'usd-page':'lesson');
 }catch(e){
  console.error(e);
  const msg=element('p','Ders verileri yüklenemedi. ');msg.className='shell';msg.setAttribute('role','alert');
  const a=element('a','Derslere dön');a.href='index.html';msg.append(a);$('#icerik').prepend(msg);
 }
})();
