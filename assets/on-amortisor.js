/* 7.1 açılışı: geleneksel ve ters (USD) ön amortisör yan yana. */
(()=>{
 const root=document.getElementById('kars');if(!root)return;
 const $=q=>root.querySelector(q),all=q=>[...root.querySelectorAll(q)],A=$('#ks0'),B=$('#ks1'),cap=$('#kcap'),bar=$('#kpos'),play=$('#kplay'),cut=$('#kcut');
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches,CX=250,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),K='stroke="#10181a" stroke-width="2.5"';
 let narrow=false,mode=0,t=0,run=!reduced,open=true,seen=true,prev=performance.now();
 const defs=(n,Y)=>{const g=(id,a)=>`<linearGradient id="${id}${n}" x1="0" x2="1">${a.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  return '<defs>'+g('fx',[[0,'#7a4d12'],[.22,'#f7c45c'],[.42,'#fff0c4'],[.62,'#d9922a'],[1,'#6a400d']])+g('mv',[[0,'#0f5a56'],[.22,'#4fd6c8'],[.42,'#dffbf6'],[.62,'#25a79b'],[1,'#0c4945']])+g('st',[[0,'#4a565c'],[.3,'#c5ced2'],[.5,'#eef2f3'],[1,'#566268']])+
  `<linearGradient id="cl${n}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#97a3a9"/><stop offset="1" stop-color="#48545a"/></linearGradient><radialGradient id="dk${n}"><stop offset=".55" stop-color="#7d8a90"/><stop offset=".8" stop-color="#cbd3d6"/><stop offset="1" stop-color="#8b979c"/></radialGradient>
  <pattern id="ha${n}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7" stroke="#0a1012" stroke-width="2" opacity=".38"/></pattern>
  <clipPath id="up${n}"><rect x="0" y="-80" width="640" height="${243+Y}"/></clipPath><clipPath id="dn${n}"><rect x="-80" y="${163+Y}" width="800" height="560"/></clipPath></defs>`};
 const R=(x,y,w,h,f,r=3,k=K)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(0,h).toFixed(1)}" rx="${r}" fill="${f}" ${k}/>`;
 const hill=x=>52*Math.exp(-((x/78)**2)),dip=x=>-24*Math.exp(-((x/70)**2)),road=(x,c)=>hill(x-c)+dip(x-c-330);
 // boru: dış çap yarı genişliği, et kalınlığı; kesikte içi görünür
 const tube=(a,y0,y1,w,wall,fill,n,sec)=>sec?R(CX-a,y0,wall,y1-y0,fill,1)+R(CX-a,y0,wall,y1-y0,`url(#ha${n})`,1,'')+R(CX+a-wall,y0,wall,y1-y0,fill,1)+R(CX+a-wall,y0,wall,y1-y0,`url(#ha${n})`,1,''):R(CX-a,y0,2*a,y1-y0,fill,4);
 const spring=(y0,y1,r)=>{let d=`M${CX-r} ${y0}`;const N=11;for(let i=0;i<=N*2;i++)d+=`L${CX+(i%2?r:-r)} ${(y0+(y1-y0)*i/(N*2)).toFixed(1)}`;return `<path d="${d}" fill="none" stroke="#10181a" stroke-width="7.5" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#e9eef0" stroke-width="4.5" stroke-linejoin="round"/>`};
 function scene(n,u,b,c,skew,spin){
  const usd=n===1,fx=`url(#fx${n})`,mv=`url(#mv${n})`,Y=-b,W=-u,s=open;            // Y: şasi, W: tekerlek kayması (aşağı +)
  const oil=(x,y0,w,y1)=>R(x,y0,w,y1-y0,'#e8941a',1,'opacity=".5"');
  let leg='';
  if(!usd){
   const seal=236+W,end=330+Y,bot=448+W;
   if(s)leg+=R(CX-19,60+Y,38,bot-60-Y,'#141c1e',2,'')+oil(CX-19,250+W*.4,38,bot);
   leg+=tube(17,44+Y,end,0,6,fx,n,s);
   if(s)leg+=R(CX-5,272+W,10,bot-272-W,mv,2)+R(CX-10,264+W,20,12,mv,2)+spring(58+Y,263+W,8.5);
   leg+=tube(30,seal,bot,0,11,mv,n,s)+R(CX-30,bot-14,60,16,mv,4)+R(CX-34,seal-6,68,17,'#20282b',4)+R(CX-34,seal+1,68,4,'#e2574c',1,'');
  }else{
   const top=176+W,seal=306+Y,bot=448+W;
   if(s)leg+=R(CX-21,60+Y,42,seal-60-Y,'#141c1e',2,'')+R(CX-13,top,26,bot-top,'#141c1e',2,'')+oil(CX-13,262+W*.4,26,bot);
   leg+=tube(19,top,bot,0,6,mv,n,s);
   if(s)leg+=R(CX-11,312+W,22,bot-312-W,mv,2)+R(CX-4,56+Y,8,300,'url(#st'+n+')',2)+R(CX-10,350+Y,20,11,'url(#st'+n+')',2)+spring(58+Y,310+W,10);
   leg+=tube(32,44+Y,seal+4,0,11,fx,n,s)+R(CX-37,seal-4,74,17,'#20282b',4)+R(CX-37,seal+4,74,4,'#e2574c',1,'')+R(CX-19,bot-10,38,14,mv,4);
  }
  const w2=usd?46:33;
  leg+=R(CX-w2+8,30+Y,2*w2-16,20,'url(#st'+n+')',4);
  const clampY=(y,h)=>R(CX-128,y+Y,128+w2,h,`url(#cl${n})`,8)+`<circle cx="${CX-100}" cy="${y+Y+h/2}" r="6" fill="#2b3438" stroke="#10181a" stroke-width="2"/>`;
  const stem=R(CX-116,84+Y,32,76,'url(#st'+n+')',4),P=470+W;
  const wheel=`<g transform="translate(${CX} ${P})"><circle r="113" fill="none" stroke="#0c1112" stroke-width="32"/><circle r="126" fill="none" stroke="#2a3336" stroke-width="4"/><circle r="97" fill="none" stroke="#7b8890" stroke-width="8"/><g transform="rotate(${spin})">${[0,60,120,180,240,300].map(a=>`<path d="M0 -20L-9 -94H9Z" transform="rotate(${a})" fill="#5d6a71" stroke="#10181a" stroke-width="2"/>`).join('')}</g><circle r="64" fill="none" stroke="url(#dk${n})" stroke-width="20"/><circle r="64" fill="none" stroke="#39454a" stroke-width="3" stroke-dasharray="4 13"/><circle r="26" fill="url(#cl${n})" ${K}/></g>`;
  const foot=`<path d="M${CX-20} ${P-66}h-22q-10 0 -12 10l-6 34q-2 14 14 12l24-6z" fill="#c6402f" ${K}/><circle cx="${CX}" cy="${P}" r="24" fill="${mv}" ${K}/><circle cx="${CX}" cy="${P}" r="10" fill="#e9eef0" ${K}/>`;
  const G=wheel+leg+foot,sk=`translate(${CX} ${163+Y}) skewX(${-skew}) translate(${-CX} ${-163-Y})`;
  let r='';for(let x=-420;x<=1060;x+=10)r+=(x>-420?'L':'M')+x+' '+(599-(mode===0?road(x,c):0)).toFixed(1);
  let out=`<path d="${r}V700H-420Z" fill="#39434a"/><path d="${r}" fill="none" stroke="#8d989d" stroke-width="5"/>`;
  out+=stem;out+=skew?`<g clip-path="url(#up${n})">${leg}</g><g clip-path="url(#dn${n})"><g transform="${sk}">${G}</g></g>`:G;
  out+=`<text x="${narrow?250:610}" y="642" text-anchor="${narrow?'middle':'end'}" fill="#aab5b8" class="kd">Gidiş yönü →</text>`;out+=clampY(62,26)+clampY(146,32);
  if(skew){const xb=CX-Math.tan(skew*Math.PI/180)*307;out+=`<path d="M${CX} 178V470" stroke="#fff" stroke-width="2" stroke-dasharray="6 7" opacity=".75"/><path d="M${xb-20} 632h-110m20-13l-20 13 20 13" fill="none" stroke="#ff7a5c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`}
  if(mode===2){const n0=usd?6:4,y0=usd?322+Y:244+W,len=usd?92:150,sp=usd?.62:.16;
   for(let i=0;i<n0;i++){const q=(t*sp+i/n0)%1,y=y0+q*len,x=CX-(usd?20+q*q*16:32+(q>.96?4:0));out+=`<path d="M${x} ${y-9}q-6 9 0 13q6-4 0-13" fill="#ffb53f" stroke="#7a4a06" stroke-width="1.2"/>`}
   out+=usd?`<path d="M${CX-22} ${P-58}q-26 6 -34 40" stroke="#ffb53f" stroke-width="9" fill="none" stroke-linecap="round" opacity=".8"/>`:`<path d="M${CX-32} 246V${300+20*Math.sin(t*.4)}" stroke="#ffb53f" stroke-width="5" stroke-linecap="round" opacity=".75"/>`}
  // iç içe geçen boy
  if(!skew){const a0=usd?176+W:240+W,a1=usd?306+Y:330+Y;out+=`<path d="M${CX-52} ${a0}h-14V${a1}h14" fill="none" stroke="#fff" stroke-width="3"/><text x="${CX-76}" y="${(a0+a1)/2-4}" text-anchor="end" fill="#fff" class="kl">İç içe</text><text x="${CX-76}" y="${(a0+a1)/2+22}" text-anchor="end" fill="#fff" class="kl">geçen boy</text>`}
  const L=[[ 'Alt ve üst mesnet','#d3dbde',162+Y,CX+w2,150],[usd?'Dış boru':'İç boru','#ffcf70',usd?232+Y:206+Y,CX+(usd?32:17),208],['Keçe','#ff8d82',(usd?310+Y:240+W),CX+37,usd?308:262],[usd?'İç boru':'Dış boru','#6fe3d6',usd?Math.max(352+W,326+Y):330+W,CX+(usd?19:30),usd?366:324],['Ön aks','#6fe3d6',P,CX+24,P+6]];
  for(const[q,col,y,x,ty]of narrow?[]:L){const dx=skew&&y>170+Y?-Math.tan(skew*Math.PI/180)*(y-163-Y):0;out+=`<path d="M${x+dx} ${y}L396 ${ty-6}" stroke="${col}" stroke-width="2" opacity=".8"/><circle cx="${x+dx}" cy="${y}" r="4" fill="${col}"/><text x="404" y="${ty}" fill="${col}">${q}</text>`}
  return defs(n,Y)+out}
 const text=[
  ['Tekerlek tümseğe çıkıyor. Turkuaz parçalar onunla birlikte yükseliyor, sarı parçalar mesnetlerde kalıyor. Solda kalın dış boru hareket ediyor, sağda ince iç boru.'],
  ['Fren tekerleği geriye çekiyor, borular esniyor. En büyük zorlanma alt mesnedin hemen altında. USD’de oraya kalın boru geliyor, bu yüzden aynı frende daha az eğiliyor. Eğilme görünsün diye çok büyütüldü.'],
  ['Solda keçe, dış borunun üst ağzında. Sızan yağ önce orada birikir, sonra ağır ağır iner. Sağda keçe altta ve yağ onun üstünde: sızıntı doğrudan fren diskine ve kaliperine iner.']];
 function draw(){
  let u=0,b=0,c=-600,sk=[0,0];
  if(mode===0){const p=(t%4.4)/4.4;c=880-p*1080;u=road(CX,c);const v=road(CX,c+60);b=.12*u+.14*v;if(document.activeElement!==bar)bar.value=Math.round(p*1000)}
  if(mode===1){const p=t%4,e=clamp(p<1?0:p<1.6?(p-1)/.6:p<3.2?1:1-(p-3.2)/.6,0,1),q=e*e*(3-2*e);b=-44*q;sk=[7*q,3.4*q]}
  const spin=mode===0?t*150:mode===1?Math.min(t%4,1.2)*140:0;
  A.innerHTML=scene(0,u,b,c,sk[0],spin);B.innerHTML=scene(1,u,b,c,sk[1],spin)}
 function set(m){mode=m;t=m===1?1.8:0;all('[data-k]').forEach((e,i)=>e.setAttribute('aria-pressed',i===m));cap.textContent=text[m];bar.parentElement.hidden=m!==0;draw()}
 function tick(now){const dt=Math.min(.05,(now-prev)/1000);prev=now;if(run&&seen){t+=dt*(mode===0?.8:1);draw()}requestAnimationFrame(tick)}
 const fit=()=>{const w=root.clientWidth;if(!w)return;narrow=w<680;[A,B].forEach(e=>e.setAttribute('viewBox',narrow?'104 0 292 660':'0 0 640 660'));draw()};new ResizeObserver(fit).observe(root);
 const sync=()=>play.textContent=run?'Durdur':'Oynat';
 all('[data-k]').forEach((e,i)=>e.onclick=()=>{set(i)});play.onclick=()=>{run=!run;sync()};
 cut.onclick=()=>{open=!open;cut.setAttribute('aria-pressed',open);draw()};
 bar.oninput=()=>{run=false;sync();t=bar.value/1000*4.4;draw()};
 new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(root);
 set(0);t=1.95;draw();fit();sync();requestAnimationFrame(tick);
 window.forkCompare={at(m,x){run=false;set(m);t=x;draw()}};
})();
