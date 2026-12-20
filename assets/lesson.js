(() => {
 'use strict';
 const {select,all,icon,reduced,info}=Workshop, lesson=JSON.parse(select('#lesson-data').textContent);
 const kind=lesson.kind, model=window.LESSON_MODEL;
 const mod=(a,b)=>((a%b)+b)%b,deg=n=>n*Math.PI/180,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 const f=(v,d=0)=>v.toLocaleString('tr-TR',{maximumFractionDigits:d});
 const phases=['#367faa','#188873','#e56932','#707e7b'];
 const presets=[['Spor',23.5,30],['Standart',26,35],['Cruiser',32,45],['Aşırı ofset',18,100]];
 const geoSteps=[[24,30,'eksen'],[30,30,'furs'],[24,60,'mesnet'],[24,30,'temas'],[24,30,null],[18,100,null]];
 const state={angle:75,time:0,speed:1,playing:!reduced,kind:0,previousKind:0,transition:1,showLoad:true,rake:24,offset:30,dims:true,spin:0,steer:0,labels:true,selected:null};
 let fork;
 let booted=false,renderer,tab='overview',dirty=true,frameId=0,lastTime=0,lastDraw=0,visible=true,geoStep=-1;
 const play=select('#play'),badge=select('#stage-read'),complete=select('#complete');
 function text(el,value){if(el&&el.textContent!==value)el.textContent=value;}
 function pressed(el,value){if(el&&el.getAttribute('aria-pressed')!==String(value))el.setAttribute('aria-pressed',String(value));}
 function rebuild(){dirty=true;if(booted&&!frameId)frameId=requestAnimationFrame(tick);}
 function syncPlay(){play.innerHTML=icon(state.playing?'pause':'play',16)+(state.playing?'Durdur':'Oynat');play.setAttribute('aria-label',state.playing?'Animasyonu durdur':'Animasyonu oynat');}
 function syncDone(){const done=Workshop.completed().includes(info.current);pressed(complete,done);complete.innerHTML=icon('check',17)+(done?'Ders tamamlandı':'Dersi tamamla');}
 function showTab(which){
   tab=which;
   all('.lesson-tab').forEach(b=>{const yes=b.dataset.tab===which;b.setAttribute('aria-selected',String(yes));b.tabIndex=yes?0:-1;select('#pane-'+b.dataset.tab).hidden=!yes;});
   rebuild();
 }
 function showPart(id,fromScene=false){
   const part=lesson.parts.find(p=>p.id===id);state.selected=part?.id??null;
   if(kind==='usd'&&fork?.internals.includes(id)){state.cutaway=true;fork.sync();}
   const card=select('#part-read');
   card.replaceChildren();const title=document.createElement('h2');title.textContent=part?.tr??'Bir parça seç';card.append(title);
   if(part){const en=document.createElement('small');en.lang='en';en.textContent=part.en;card.append(en);}
   const paragraph=document.createElement('p');paragraph.textContent=part?.desc??'Adına veya modeldeki parçaya dokun.';card.append(paragraph);
   all('.part-pick').forEach(b=>pressed(b,b.dataset.part===state.selected));
   select('#mobile-part-note').hidden=!part;
   text(select('#mobile-part-name'),part?.tr??'');text(select('#mobile-part-desc'),part?.desc??'');
   if(part&&fromScene)showTab('parts');if(part&&tab==='parts')select('#pane-parts').scrollTop=0;rebuild();
 }
 function clearStep(){geoStep=-1;all('.read-step').forEach(b=>pressed(b,false));}
 function selectType(i){
   if(state.kind!==i){state.previousKind=state.kind;state.kind=i;state.transition=reduced?1:0;}
   if(state.selected==='besik'&&i>1)showPart(null);
   const cradle=select('.part-pick[data-part="besik"]');if(cradle)cradle.hidden=i>1;
   all('.kind-buttons button').forEach((b,k)=>pressed(b,k===i));all('.read-step').forEach((b,k)=>pressed(b,k===i));
   text(select('#setting-read'),lesson.steps[i].desc);rebuild();
 }
 function selectGeometry(rake,offset,manual=true){
   state.rake=clamp(rake,18,35);state.offset=clamp(offset,0,100);
   select('#rake').value=state.rake;select('#offset').value=state.offset;
   text(select('#rake-value'),f(state.rake,1)+'°');text(select('#offset-value'),f(state.offset)+' mm');
   const t=(300*Math.sin(deg(state.rake))-state.offset)/Math.cos(deg(state.rake));
   text(select('#trail-value'),f(t)+' mm');select('#trail-value').classList.toggle('negative',t<0);
   text(badge,'Trail '+f(t)+' mm');badge.classList.toggle('negative',t<0);all('.preset-buttons button').forEach((b,i)=>pressed(b,presets[i][1]===state.rake&&presets[i][2]===state.offset));
   if(manual)clearStep();rebuild();
 }
 function syncCarburetor(){
   const opening=Math.round(state.throttle*100), level=Math.round(state.fuelLevel*100);
   select('#throttle').value=opening;select('#fuel-level').value=level;
   text(select('#throttle-read'),'%'+opening);
   text(badge,'Gaz %'+opening+(state.choke?' · Jikle açık':''));
   select('#throttle').setAttribute('aria-valuetext','Yüzde '+opening);
   select('#choke').setAttribute('aria-checked',String(state.choke));
   text(select('#choke-state'),state.choke?'açık':'kapalı');
   pressed(select('#flow-lines'),state.flows);
   all('[data-throttle]').forEach(b=>pressed(b,+b.dataset.throttle===opening));
   let reading;
   if(opening===0)reading='Sürgünün altında rölanti aralığı kaldı. Yakıt ağırlıklı olarak rölanti çıkışından geliyor.';
   else if(opening<25)reading='Sürgü biraz yükseldi. Rölanti ve geçiş kanalları küçük açıklıklarda yakıt beslemesine katkı verir.';
   else if(opening<75)reading='Gaz iğnesi sürgüyle yükselir. İğne ile sabit meme arasındaki açıklık yakıt geçişini belirler.';
   else reading='Sürgü boğazı büyük ölçüde açtı. Tam gaza yaklaşırken yakıt akışında ana meme belirleyici olur.';
   if(state.choke)reading+=opening<25?' Jikle, ayrı bir kanaldan motor tarafına yakıtça zengin karışım veriyor.':' Jikle kanalı açık. Gaz açıldıkça bu kanaldaki emiş zayıflar.';
   text(select('#carb-reading'),reading);
   const levelText=level===100?'Çalışma seviyesinde':level<25?'Düşük':level<75?'Ara seviyede':'Çalışma seviyesine yakın';
   text(select('#fuel-read'),levelText);
   select('#fuel-level').setAttribute('aria-valuetext',levelText+' · örnek aralığın yüzde '+level+' kadarı');
   text(select('#valve-read'),level===100?'Şamandıra iğnesi yuvasına oturdu. Depodan yakıt girişi kapalı.':'Yakıt girişi açık. Seviye yükseldikçe şamandıra, giriş iğnesini yuvasına yaklaştırır.');
   all('.read-step').forEach((b,i)=>{
     const step=lesson.steps[i];
     pressed(b,opening===step.throttle&&state.choke===step.choke&&level===step.level);
   });
   rebuild();
 }
 function selectStep(i){
   if(kind==='motor'){state.angle=i*180;state.playing=false;syncPlay();}
   else if(kind==='sasi')selectType(i);
   else if(kind==='usd')fork.step(i);
   else if(kind==='karburator'){
     const step=lesson.steps[i];
     Object.assign(state,{throttle:step.throttle/100,choke:step.choke,fuelLevel:step.level/100});
     select('#float-controls').open=step.focus==='samandira';
     showPart(step.focus);syncCarburetor();
   }
   else{const [r,o,part]=geoSteps[i];geoStep=i;selectGeometry(r,o,false);showPart(part);state.playing=i>=4;state.steer=state.playing?.1:0;syncPlay();all('.read-step').forEach((b,k)=>pressed(b,i===k));}
   rebuild();
 }
 function addOptions(el,labels,handler){
   labels.forEach((label,i)=>{const b=document.createElement('button');b.type='button';b.textContent=label;pressed(b,false);b.addEventListener('click',()=>handler(i));el.appendChild(b);});
 }
 function readouts(){
   if(kind==='motor'){
     const endOfCycle=state.angle===720&&!state.playing;
     const phaseAngle=endOfCycle?720:mod(state.angle,720),i=Math.min(3,Math.floor(phaseAngle/180));
     const angle=state.angle===720&&!state.playing?720:Math.min(719,Math.round(phaseAngle));
     text(badge,(endOfCycle?'Çevrim sonu':lesson.steps[i].tr)+' · '+angle+'°');text(select('#angle-value'),angle+'°');text(select('#cam-angle'),f(angle/2,1)+'°');
     const range=select('#crank');if(range.value!==String(angle))range.value=angle;
     all('.stroke-buttons button').forEach((b,k)=>pressed(b,i===k));all('.read-step').forEach((b,k)=>pressed(b,i===k));
   }else if(kind==='usd'){fork.read();
   }else if(kind==='sasi')text(badge,lesson.steps[state.kind].tr);
 }
 function setup(){
   if(booted)return;booted=true;
   select('#lesson-work').hidden=false;select('#finish-line').hidden=false;Workshop.write('atolye-son-ders',info.current);
   renderer=new WorkshopRenderer(select('#stage'),model,id=>showPart(id,true));
   all('.lesson-tab').forEach((b,i)=>{
     b.addEventListener('click',()=>showTab(b.dataset.tab));
     b.addEventListener('keydown',e=>{const tabs=all('.lesson-tab');let next;if(e.key==='ArrowRight')next=(i+1)%3;else if(e.key==='ArrowLeft')next=(i+2)%3;else if(e.key==='Home')next=0;else if(e.key==='End')next=2;else return;e.preventDefault();showTab(tabs[next].dataset.tab);tabs[next].focus();});
   });
   select('#clear-part').addEventListener('click',()=>showPart(null));
   all('.part-pick').forEach(b=>b.addEventListener('click',()=>showPart(state.selected===b.dataset.part?null:b.dataset.part)));
   all('.read-step').forEach((b,i)=>b.addEventListener('click',()=>selectStep(i)));
   play.addEventListener('click',()=>{if(fork){fork.toggle();return;}state.playing=!state.playing;syncPlay();rebuild();});
   select('#labels').addEventListener('click',e=>{state.labels=!state.labels;pressed(e.currentTarget,state.labels);rebuild();});
   select('#zoom-in').addEventListener('click',()=>{renderer.magnify(1.18);rebuild();});
   select('#zoom-out').addEventListener('click',()=>{renderer.magnify(1/1.18);rebuild();});
   select('#reset-view').addEventListener('click',()=>{renderer.reset();if(fork){state.detail=false;fork.sync();}rebuild();});
   complete.addEventListener('click',()=>{Workshop.markCompleted(info.current);syncDone();});
   if(kind==='motor'){
     addOptions(select('.stroke-buttons'),lesson.steps.map(s=>s.tr),selectStep);
     all('.stroke-buttons button').forEach((b,i)=>b.style.setProperty('--phase',phases[i]));
     select('#crank').addEventListener('input',e=>{state.angle=Number(e.target.value);state.playing=false;syncPlay();rebuild();});
     select('#speed').addEventListener('change',e=>{state.speed=Number(e.target.value);rebuild();});
   }else if(kind==='sasi'){
     addOptions(select('.kind-buttons'),lesson.steps.map(s=>s.tr),selectType);
     select('#load-path').addEventListener('click',e=>{state.showLoad=!state.showLoad;pressed(e.currentTarget,state.showLoad);rebuild();});selectType(0);
   }else if(kind==='usd'){
     fork=forkController(state,{text,pressed,rebuild,syncPlay,showPart,clearStep});
   }else if(kind==='karburator'){
     Object.assign(state,{throttle:.5,choke:false,fuelLevel:1,flows:true});
     select('#throttle').addEventListener('input',e=>{state.throttle=+e.target.value/100;syncCarburetor();});
     all('[data-throttle]').forEach(b=>b.addEventListener('click',()=>{state.throttle=+b.dataset.throttle/100;syncCarburetor();}));
     select('#choke').addEventListener('click',()=>{state.choke=!state.choke;syncCarburetor();});
     select('#fuel-level').addEventListener('input',e=>{state.fuelLevel=+e.target.value/100;syncCarburetor();});
     select('#flow-lines').addEventListener('click',()=>{state.flows=!state.flows;syncCarburetor();});
     syncCarburetor();
   }else{
     addOptions(select('.preset-buttons'),presets.map(p=>p[0]),i=>selectGeometry(presets[i][1],presets[i][2]));
     for(const id of ['rake','offset'])select('#'+id).addEventListener('input',()=>selectGeometry(+select('#rake').value,+select('#offset').value));
     select('#dims').addEventListener('click',e=>{state.dims=!state.dims;pressed(e.currentTarget,state.dims);rebuild();});selectGeometry(24,30);
   }
   if(kind==='sasi')model.view.minAspect=1.62;
   new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible){lastTime=0;rebuild();}},{rootMargin:'160px'}).observe(select(kind==='usd'?'.sim-wrap':'#stage'));
   document.addEventListener('visibilitychange',()=>{if(!document.hidden){lastTime=0;rebuild();}});
   syncPlay();syncDone();readouts();rebuild();
 }
 function tick(now){
   frameId=0;if(document.hidden||!visible)return;
   const interval=renderer.software?62:33;
   if(now-lastDraw>=interval-1&&(dirty||renderer.needsDraw||state.playing||state.transition<1)){
     const dt=lastTime?clamp((now-lastTime)/1000,0,.05):0;
     if(state.playing){
       state.time+=dt;
       if(kind==='usd')fork.advance(dt);
       if(kind==='motor')state.angle+=dt*110*state.speed;
       if(kind==='geometri'){state.steer=deg(10)*Math.sin(state.time*1.5);state.spin+=dt*1.85;}
     }else if(kind==='geometri'){state.steer=0;}
     state.transition=clamp(state.transition+dt*3.5,0,1);
     renderer.render(state,lesson,tab);readouts();dirty=false;lastDraw=now;
   }
   // Keep idle input responsive without rebuilding a paused model.
   if(now-lastDraw<1||!state.playing&&state.transition>=1)lastTime=now;
   frameId=requestAnimationFrame(tick);
 }
 document.addEventListener('workshop-access',setup);
 if(Workshop.requireAccess())setup();
})();
