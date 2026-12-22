(()=>{
 const get=id=>document.getElementById(id),frame=get('forkFrame');
 let ready=false;
 const tasks=[
 ['İki noktayı izle',get('task').textContent],
 ['Ön yük · 18 mm','Başlangıç ayarında çökme 36 mm. Ön yükü 10 mm’den 18 mm’ye çıkarınca çökme 28 mm’ye iner. Düz yolda ön taraf yükselir. Doğrusal yayın katsayısı aynı kalır.'],
 ['Compression · %90','Yalnızca sıkışma sönümünü artırdık. İlk tümsekte turuncu eğrinin tepesini kesikli çizgiyle karşılaştır. Şimdi Compression değerini %10’a indir ve aynı geçişi tekrarla.'],
 ['Rebound · %90','Tümseğin ardından turuncu eğrinin ne kadar hızlı düştüğünü izle. Rebound değerini %10’a indirip tekrar oynat. En yüksek açılma hızındaki değişimi karşılaştır.']
 ];
 const questions=[
 ['Aynı yükle düz zeminde ön amortisörün daha az çökmesini istiyorsun.',0,'Ön yük arttıkça aynı yük altında ön amortisör daha az çöker.'],
 ['Tümseğe çıkarken ön amortisör çok hızlı sıkışıyor.',1,'Sıkışma sönümünü artırmak içeri doğru hareketi yavaşlatır.'],
 ['Tümsekten sonra ön amortisör çok hızlı uzuyor.',2,'Geri açılma sönümü yayın ön amortisörü uzatma hızını kontrol eder.']
 ];
 const choices=['Ön yükü artır','Compression’ı artır','Rebound’u artır'];
 questions.forEach(([q,answer,why],i)=>{
  const row=document.createElement('fieldset');
  row.innerHTML='<legend>'+(i+1)+'. '+q+'</legend>'+choices.map(c=>'<button aria-pressed="false">'+c+'</button>').join('')+'<output aria-live="polite"></output>';
  const out=row.querySelector('output'),opts=row.querySelectorAll('button');
  opts.forEach((el,j)=>el.onclick=()=>{
   opts.forEach(b=>b.setAttribute('aria-pressed',String(b===el)));
   out.classList.toggle('good',answer===j);
   out.textContent=answer===j?'Doğru. '+why:['Yük altında duruş yüksekliğini düşün.','Aks mesnetlere doğru hareket ediyor.','Aks mesnetlerden uzaklaşıyor.'][i]+' Tekrar dene.';
  });
  get('questions').append(row);
 });
 function setup(){
  if(ready)return;ready=true;
  get('fork-work').hidden=get('finish-line').hidden=false;
  Workshop.write('atolye-son-ders','7.1');
  const done=()=>{const yes=Workshop.completed().includes('7.1');get('complete').setAttribute('aria-pressed',yes);get('complete').textContent=yes?'Ders tamamlandı':'Dersi tamamla'};
  get('complete').onclick=()=>{Workshop.markCompleted('7.1');done()};done();
  const sim=()=>frame.contentWindow.forkLesson;
  const tests=document.querySelectorAll('[data-test]');
  function run(action,value){
   if(!sim())return;
   sim()(action,value);
   if(action!=='test')get('lab').scrollIntoView({block:'start',behavior:Workshop.reduced?'instant':'smooth'});
  }
  tests.forEach((el,i)=>el.onclick=()=>{
   tests.forEach(b=>b.setAttribute('aria-pressed',String(b===el)));
   get('taskTitle').textContent=tasks[i][0];get('task').textContent=tasks[i][1];run('test',i);
  });
  document.querySelectorAll('[data-stop]').forEach(b=>b.onclick=()=>run('stop',+b.dataset.stop));
  document.querySelectorAll('[data-camera]').forEach(b=>b.onclick=()=>run('camera',+b.dataset.camera));
  get('repeat').onclick=()=>run('repeat');
  get('wide').hidden=!document.fullscreenEnabled;
  get('wide').onclick=()=>get('lab').requestFullscreen().catch(()=>get('wide').hidden=true);
  frame.srcdoc=JSON.parse(get('forkDoc').textContent);
 }
 document.addEventListener('workshop-access',setup);if(Workshop.requireAccess())setup();
})();
