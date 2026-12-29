(() => {
 const {select,all,icon,info,completed,read} = window.Workshop;
 const pins=all('.hotspot');let active=0;
 function choose(i){
   active=(i+pins.length)%pins.length;
   pins.forEach((pin,n)=>pin.setAttribute('aria-pressed',String(n===active)));
   select('#photo-index').textContent=String(active+1).padStart(2,'0')+' / '+String(pins.length).padStart(2,'0');
   select('#photo-caption').textContent=pins[active].dataset.caption;
 }
 pins.forEach((pin,i)=>pin.addEventListener('click',()=>choose(i)));
 select('#photo-prev').addEventListener('click',()=>choose(active-1));
 select('#photo-next').addEventListener('click',()=>choose(active+1));
 const cards=all('.lesson-card'),filterButtons=all('[data-filter]');
 filterButtons.forEach(button=>button.addEventListener('click',()=>{
   const filter=button.dataset.filter;let count=0;
   cards.forEach(card=>{card.hidden=filter!=='all'&&filter!==card.dataset.group;if(!card.hidden)count++;});
   filterButtons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
   select('#card-count').textContent=String(count).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0');
 }));
 function updateProgress(){
   const done=completed();cards.forEach(c=>c.querySelector('.card-complete').hidden=!done.includes(c.dataset.code));
   const last=read('atolye-son-ders'),resume=select('#hero-start');
   if(Workshop.isOpen()&&last&&info.links[last]&&!done.includes(last)){
     resume.href=info.links[last];resume.setAttribute('data-lesson','');resume.innerHTML=icon('play',17)+'Derse devam et';
   }else{resume.href='#dersler';resume.removeAttribute('data-lesson');resume.innerHTML=icon('cube',18)+'Dersleri keşfet';}
 }
 window.addEventListener('pageshow',updateProgress);document.addEventListener('workshop-signout',updateProgress);updateProgress();
 const navLinks=all('.top-nav [data-nav]'),curriculum=select('#mufredat');
 const watch=new IntersectionObserver(entries=>{for(const entry of entries){navLinks.forEach(l=>l.classList.toggle('active',l.dataset.nav===(entry.isIntersecting?'course':'home')));}}, {rootMargin:'0px 0px -35% 0px'});
 watch.observe(curriculum);
})();

const requestedLesson=new URLSearchParams(location.search).get('ders');
if(['0.1','0.2','0.3','0.4','1.1','1.2','1.3','1.4','1.5','1.6','1.7','1.8','1.9','1.10','1.11','2.1','2.2','2.3','2.4','2.5','3.1','3.2','3.3','3.4','4.1','4.2','4.3','4.4','4.5','4.6','5.1','5.2','6.3','6.4','7.2','7.3','7.4','7.5','8.1','8.2','8.3','9.1','9.2','9.3','9.4','10.1','10.2','10.3','10.4','10.5','11.1','11.2'].includes(requestedLesson)){
 history.replaceState(null,'',location.pathname+'#dersler');
 if(Workshop.info.links[requestedLesson]) Workshop.openLesson(Workshop.info.links[requestedLesson]);
}
