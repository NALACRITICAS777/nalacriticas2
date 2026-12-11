/* NALA VOID · extras.js — se carga DESPUÉS del script principal del index */
(()=>{
const css=`
/* Info */
#infoModal .modal-box{max-width:360px;border:0;overflow:hidden;background:linear-gradient(165deg,color-mix(in srgb,var(--accent) 35%,#14102a),#0b0b14 70%);box-shadow:0 0 0 2px var(--accent),0 24px 60px rgba(0,0,0,.7),0 0 46px color-mix(in srgb,var(--accent) 45%,transparent)}
.infobody{padding:22px 0 10px;display:flex;flex-direction:column;align-items:center;gap:4px}
.infobody .ilogo{width:86px;height:auto;filter:drop-shadow(0 6px 12px rgba(0,0,0,.6));animation:ibob 3s ease-in-out infinite}
@keyframes ibob{50%{transform:translateY(-6px)}}
.infobody .big{font-size:.95rem;line-height:1.45;letter-spacing:.1em;margin:8px 0 2px;background:linear-gradient(#fff,var(--accent));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.infobody p{margin:4px 0}.infobody b{color:var(--accent);letter-spacing:.06em}
.ytbtn{margin-top:12px;border-radius:99px;padding:12px 26px;background:linear-gradient(180deg,#ff6b6b,#e11d1d);box-shadow:0 4px 0 #8f0f0f,0 8px 20px rgba(255,59,59,.35);transition:transform .15s,box-shadow .15s}
.ytbtn:hover{transform:translateY(-2px);box-shadow:0 6px 0 #8f0f0f,0 12px 24px rgba(255,59,59,.45)}
.ginfo{background:rgba(0,0,0,.25);backdrop-filter:blur(6px);font-weight:700}
.tb.tinfo{width:32px;padding:0;border-radius:50%;display:grid;place-items:center}
/* Perfil */
#profModal .modal-box{max-width:440px}
.psec{background:rgba(255,255,255,.04);border:1px solid var(--line);border-radius:12px;padding:12px;margin-bottom:12px}
.psec h4{margin:0 0 10px;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.psec .pprev{margin:0}.psec #pEstado{margin:0}
.sw{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:.88rem;padding:6px 0;cursor:pointer}
.sw input{appearance:none;-webkit-appearance:none;width:42px;height:24px;padding:0;margin:0;flex:none;border:0;border-radius:99px;background:#333;position:relative;cursor:pointer}
.sw input::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:left .2s}
.sw input:checked{background:var(--accent)}.sw input:checked::after{left:21px}
.shint{font-size:.72rem;color:var(--muted);margin:6px 0 0}
.crop{text-align:center;margin-top:12px}.crop[hidden]{display:none}
.crop canvas{width:200px;height:200px;border-radius:50%;border:3px solid var(--accent);touch-action:none;cursor:grab;background:#fff}
.crop input[type=range]{margin:10px 0;padding:0;accent-color:var(--accent)}
/* Lienzo */
.cvwrap{overflow:hidden}.cvwrap.panning #cv{cursor:grab!important}
/* Nala */
.nheart{position:fixed;z-index:2400;pointer-events:none;font-size:18px;animation:nh 1.1s ease-out forwards}
@keyframes nh{from{opacity:1;transform:translate(0,0) scale(.6)}to{opacity:0;transform:translate(var(--dx),-70px) scale(1.2)}}
#mascot.glitch{animation:gl .45s steps(2,end)}
@keyframes gl{20%{transform:translate(-6px,2px) skewX(12deg);filter:hue-rotate(90deg) drop-shadow(4px 0 #f0f) drop-shadow(-4px 0 #0ff)}40%{transform:translate(6px,-3px) skewX(-14deg);opacity:.4}60%{transform:translate(-3px,0);filter:invert(1);opacity:1}80%{transform:translate(4px,2px) skewX(8deg);opacity:.3}}
.nmenu,.nwin{position:fixed;z-index:2700;background:#c0c0c0;border:2px outset #fff;box-shadow:2px 2px 0 #000;font:12px Tahoma,"MS Sans Serif",Verdana,sans-serif;color:#000}
.nmenu[hidden],.nwin[hidden],.nbub[hidden]{display:none}
.nmenu{min-width:200px;padding:2px}
.nmenu button{display:flex;gap:8px;width:100%;text-align:left;background:none;border:0;border-radius:0;padding:5px 18px 5px 8px;font:inherit;color:#000;cursor:default}
.nmenu button:hover{background:#000080;color:#fff}
.nmenu hr{border:0;border-top:1px solid #808080;border-bottom:1px solid #fff;margin:3px 2px}
.nbub{position:fixed;z-index:2650;max-width:240px;background:#FFFFE1;color:#000;border:1px solid #000;padding:8px 10px;font:12px Tahoma,"MS Sans Serif",Verdana,sans-serif;box-shadow:2px 2px 0 rgba(0,0,0,.5);cursor:pointer}
.nbub::before{content:"";position:absolute;left:var(--tx,30px);bottom:-9px;border:8px solid transparent;border-top-color:#000;border-bottom:0}
.nbub::after{content:"";position:absolute;left:calc(var(--tx,30px) + 1px);bottom:-7px;border:7px solid transparent;border-top-color:#FFFFE1;border-bottom:0}
.nwin{left:50%;top:50%;transform:translate(-50%,-50%);width:min(300px,92vw);padding:2px}
.nwin .nt{background:linear-gradient(90deg,#000080,#1084d0);color:#fff;font-weight:700;padding:3px 6px;display:flex;justify-content:space-between;align-items:center}
.nwin .nt button{background:#c0c0c0;color:#000;border:2px outset #fff;border-radius:0;padding:0 6px;font:inherit;cursor:default}
.nwin .nb{padding:12px;display:flex;flex-direction:column;gap:10px}
.nwin select{width:100%;padding:4px;background:#fff;color:#000;border:2px inset #fff;border-radius:0;font:inherit}
.nwin .go{align-self:flex-end;background:#c0c0c0;color:#000;border:2px outset #fff;border-radius:0;padding:4px 16px;font:inherit;cursor:default}
.tray{padding:0 8px}.tray img{width:22px;height:22px;object-fit:contain;display:block}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* Arreglo: había dos botones con id="pSave" (perfil y "Guardar PNG") */
const dupes=document.querySelectorAll('#pSave');
if(dupes.length>1){const png=dupes[1];png.id='pPng';png.onclick=()=>{const a=document.createElement('a');a.href=$('cv').toDataURL('image/png');a.download='mi_dibujo.png';document.body.appendChild(a);a.click();a.remove()}}

/* ===== Info: Nala decorativa ===== */
const ib=$('infoModal').querySelector('.infobody'),il=new Image();il.src='nala_1.png';il.alt='';il.className='ilogo';il.onerror=()=>il.remove();ib.prepend(il);

/* ===== Perfil: reordenado en secciones + recorte de foto + avisos ===== */
(()=>{
  const box=document.querySelector('#profModal .modal-box');
  const pavrow=box.querySelector('.pavrow'),saveRow=$('pSave').parentElement;
  box.querySelectorAll(':scope>.lbl').forEach(l=>l.remove());
  const sec=(t,...k)=>{const d=document.createElement('div');d.className='psec';const h=document.createElement('h4');h.textContent=t;d.append(h,...k);return d};
  const crop=document.createElement('div');crop.className='crop';crop.id='crop';crop.hidden=true;
  crop.innerHTML='<canvas id="cCv" width="200" height="200"></canvas><input type="range" id="cZoom" min="100" max="400" value="100" aria-label="Zoom"><div class="row"><button class="btn sec" id="cNo" type="button">Cancelar</button><button class="btn pri" id="cOk" type="button">Usar foto</button></div>';
  const sw=(id,t)=>{const l=document.createElement('label');l.className='sw';l.innerHTML='<span>'+t+'</span><input type="checkbox" id="'+id+'">';return l};
  const hint=document.createElement('p');hint.className='shint';hint.textContent='Las notificaciones llegan mientras la página esté abierta en alguna pestaña.';
  box.append(sec('Foto',pavrow,crop),sec('Vista previa',$('pPrev')),sec('Estado',$('pEstado')),sec('Insignia',$('pIns')),sec('Color de usuario',$('pColors')),sec('Fondo de la página',$('pDots')),sec('Avisos',sw('pSnd','🔔 Sonido al recibir respuestas'),sw('pNtf','💬 Notificaciones del navegador'),hint),saveRow);

  const cv=$('cCv'),cx=cv.getContext('2d');let C={im:null,s:1,min:1,x:0,y:0},drag=null;
  const clampC=()=>{const w=C.im.width*C.s,h=C.im.height*C.s;C.x=Math.max(-(w-200)/2,Math.min((w-200)/2,C.x));C.y=Math.max(-(h-200)/2,Math.min((h-200)/2,C.y))};
  const drawC=()=>{cx.fillStyle='#fff';cx.fillRect(0,0,200,200);if(!C.im)return;const w=C.im.width*C.s,h=C.im.height*C.s;cx.drawImage(C.im,100+C.x-w/2,100+C.y-h/2,w,h)};
  $('pFile').onchange=e=>{
    const f=e.target.files[0];e.target.value='';if(!f)return;
    if(!/^image\//.test(f.type))return toast('Elige una imagen');
    const fr=new FileReader();
    fr.onload=()=>{const im=new Image();im.onload=()=>{C={im,min:200/Math.min(im.width,im.height),s:0,x:0,y:0};C.s=C.min;$('cZoom').value=100;crop.hidden=false;drawC()};im.onerror=()=>toast('No se pudo leer la imagen');im.src=fr.result};
    fr.onerror=()=>toast('No se pudo leer la imagen');fr.readAsDataURL(f);
  };
  $('cZoom').oninput=e=>{if(!C.im)return;const o=C.s;C.s=C.min*e.target.value/100;C.x*=C.s/o;C.y*=C.s/o;clampC();drawC()};
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]});
  cv.addEventListener('pointermove',e=>{if(!drag||!C.im)return;const k=200/cv.getBoundingClientRect().width;C.x+=(e.clientX-drag[0])*k;C.y+=(e.clientY-drag[1])*k;drag=[e.clientX,e.clientY];clampC();drawC()});
  ['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,()=>drag=null));
  cv.addEventListener('wheel',e=>{e.preventDefault();const z=$('cZoom');z.value=Math.max(100,Math.min(400,+z.value+(e.deltaY<0?10:-10)));z.oninput({target:z})},{passive:false});
  $('cNo').onclick=()=>{crop.hidden=true;C.im=null};
  $('cOk').onclick=()=>{
    if(!C.im)return;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.drawImage(cv,0,0,200,200,0,0,64,64);
    let q=.8,d=c.toDataURL('image/jpeg',q);while(d.length>5800&&q>.3){q-=.1;d=c.toDataURL('image/jpeg',q)}
    if(d.length>5800)return toast('No se pudo reducir la foto');
    fotoSel=d;setAv($('pAv'),d,ME.nombre);updatePrev();crop.hidden=true;C.im=null;
  };
  $('pDel').addEventListener('click',()=>{crop.hidden=true});

  const sync=()=>{$('pSnd').checked=ls.get('nsnd')!=='0';$('pNtf').checked=ls.get('nntf')==='1'&&'Notification' in window&&Notification.permission==='granted';crop.hidden=true};
  ['profBtn','profOpen'].forEach(i=>$(i).addEventListener('click',sync));
  $('pSnd').onchange=e=>{if(e.target.checked)ping()};
  $('pNtf').onchange=async e=>{
    if(!e.target.checked)return;
    if(!('Notification' in window)){e.target.checked=false;return toast('Tu navegador no soporta notificaciones')}
    let p=Notification.permission;if(p!=='granted')p=await Notification.requestPermission();
    if(p!=='granted'){e.target.checked=false;toast('El navegador bloqueó el permiso de notificaciones')}
  };
  $('pSave').addEventListener('click',()=>{ls.set('nsnd',$('pSnd').checked?'1':'0');ls.set('nntf',$('pNtf').checked?'1':'0')});
})();

/* ===== Sonido y notificación cuando te responden ===== */
function ping(){try{const a=new Audio('notificacion.mp3');a.volume=.8;a.play().catch(()=>{})}catch{}}
const SEEN=new Set();let seenInit=false;
function notifyCheck(){
  if(typeof ME==='undefined'||!ME)return;
  const fresh=[];DATA.forEach(d=>{if(!SEEN.has(d.id)){SEEN.add(d.id);if(seenInit)fresh.push(d)}});
  seenInit=true;
  fresh.forEach(d=>{
    if(!d.parentId||d.uid===ME.uid)return;
    const par=DATA.find(x=>x.id===d.parentId);
    const toMe=(par&&par.uid===ME.uid)||String(d.mensaje||'').toLowerCase().startsWith('@'+ME.nombre.toLowerCase()+' ');
    if(!toMe)return;
    if(ls.get('nsnd')!=='0')ping();
    if(ls.get('nntf')==='1'&&'Notification' in window&&Notification.permission==='granted'){
      try{const n=new Notification(clean(d.autor,24)+' te respondió',{body:clean(d.mensaje,100),icon:'nala_1.png',tag:'resp-'+d.id});n.onclick=()=>{window.focus();show('comentarios');n.close()}}catch{}
    }
  });
}
const _render=window.render;window.render=function(){try{notifyCheck()}catch{}return _render.apply(this,arguments)};

/* ===== Lienzo: zoom con la rueda, mover, tamaño con Shift+rueda ===== */
(()=>{
  const cv=$('cv'),wrap=$('cvwrap');let Z={s:1,x:0,y:0},pan=null,panMode=false,space=false;
  const mb=document.querySelector('.paint .menubar');
  mb.insertAdjacentHTML('beforeend','<button type="button" id="zIn" title="Acercar">🔍+</button><button type="button" id="zOut" title="Alejar">🔍−</button><button type="button" id="zPan" title="Mover lienzo (o mantén Espacio)">✋</button><button type="button" id="zReset" title="Volver al 100%">100%</button>');
  const clampZ=()=>{Z.x=Math.min(0,Math.max(cv.offsetWidth*(1-Z.s),Z.x));Z.y=Math.min(0,Math.max(cv.offsetHeight*(1-Z.s),Z.y))};
  const applyZ=()=>{cv.style.transformOrigin='0 0';cv.style.transform=Z.s===1?'':`translate(${Z.x}px,${Z.y}px) scale(${Z.s})`;$('zReset').textContent=Math.round(Z.s*100)+'%'};
  function zoomAt(f,cx,cy){
    const ns=Math.min(6,Math.max(1,Z.s*f));if(ns===Z.s)return;
    const r=cv.getBoundingClientRect(),bl=r.left-Z.x,bt=r.top-Z.y,u=(cx-bl-Z.x)/Z.s,v=(cy-bt-Z.y)/Z.s;
    Z.x=cx-bl-u*ns;Z.y=cy-bt-v*ns;Z.s=ns;clampZ();applyZ();
  }
  const mid=()=>{const r=wrap.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
  wrap.addEventListener('wheel',e=>{
    e.preventDefault();
    if(e.shiftKey){const s=$('rSize');s.value=Math.max(1,Math.min(40,+s.value+((e.deltaY||e.deltaX)<0?1:-1)));s.dispatchEvent(new Event('input'))}
    else zoomAt(e.deltaY<0?1.15:1/1.15,e.clientX,e.clientY);
  },{passive:false});
  $('zIn').onclick=()=>zoomAt(1.4,...mid());$('zOut').onclick=()=>zoomAt(1/1.4,...mid());
  $('zReset').onclick=()=>{Z={s:1,x:0,y:0};applyZ()};
  $('zPan').onclick=()=>{panMode=!panMode;$('zPan').style.background=panMode?'#7d5fff':'';wrap.classList.toggle('panning',panMode||space)};
  cv.addEventListener('pointerdown',e=>{if(!(e.button===1||panMode||space))return;e.preventDefault();e.stopImmediatePropagation();cv.setPointerCapture(e.pointerId);pan=[e.clientX,e.clientY]},true);
  cv.addEventListener('pointermove',e=>{if(!pan)return;e.stopImmediatePropagation();Z.x+=e.clientX-pan[0];Z.y+=e.clientY-pan[1];pan=[e.clientX,e.clientY];clampZ();applyZ()},true);
  ['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,e=>{if(pan){pan=null;e.stopImmediatePropagation()}},true));
  cv.addEventListener('pointermove',()=>{const b=$('bcur');if(b.style.display==='block'&&Z.s!==1){b.style.width=parseFloat(b.style.width)*Z.s+'px';b.style.height=b.style.width}});
  const typing=()=>/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||'');
  document.addEventListener('keydown',e=>{if(e.code==='Space'&&!$('view-dibujar').hidden&&!typing()){e.preventDefault();space=true;wrap.classList.add('panning')}});
  document.addEventListener('keyup',e=>{if(e.code==='Space'){space=false;wrap.classList.toggle('panning',panMode)}});
})();

/* ===== Nala: caricias, glitch, menú retro ===== */
(()=>{
  const m=$('mascot');if(!m)return;
  let hidden=false,lastH=0;
  const N=()=>window.NALA;

  /* Corazones al pasar el cursor por la cabeza */
  function heart(x,y){const h=document.createElement('span');h.className='nheart';h.textContent=['💜','💗','💖','💕'][Math.random()*4|0];h.style.left=(x+Math.random()*30-15)+'px';h.style.top=(y-10)+'px';h.style.setProperty('--dx',(Math.random()*40-20)+'px');document.body.appendChild(h);setTimeout(()=>h.remove(),1100)}
  m.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch'||e.buttons)return;
    const r=m.getBoundingClientRect(),rx=(e.clientX-r.left)/r.width,ry=(e.clientY-r.top)/r.height;
    if(ry>.42||rx<.15||rx>.85)return; /* zona de la cabeza: ajusta estos números si hace falta */
    const n=performance.now();if(n-lastH<140)return;lastH=n;heart(e.clientX,e.clientY);
  });

  /* Teletransporte con glitch (aparece arriba o por un lado y cae con física) */
  function tele(){
    if(!N()||N().busy()||hidden)return;
    m.classList.remove('glitch');void m.offsetWidth;m.classList.add('glitch');
    setTimeout(()=>{
      if(N().busy()||hidden)return;
      const w=m.offsetWidth,s=Math.random();let x,y=0,vx;
      if(s<.4){x=Math.random()*(innerWidth-w);vx=(Math.random()-.5)*8}
      else if(s<.7){x=innerWidth-w;y=Math.random()*innerHeight*.5;vx=-(4+Math.random()*4)}
      else{x=0;y=Math.random()*innerHeight*.5;vx=4+Math.random()*4}
      m.style.left=x+'px';m.style.top=y+'px';m.style.right='auto';m.style.bottom='auto';
      N().setFace(vx<0?-1:1);N().launch(vx,0);
    },260);
    setTimeout(()=>m.classList.remove('glitch'),480);
  }
  (function next(){setTimeout(()=>{if(!document.hidden)tele();next()},40000+Math.random()*50000)})();

  /* Globo de diálogo */
  const bub=document.createElement('div');bub.className='nbub';bub.hidden=true;document.body.appendChild(bub);
  let bT=0,bF=0;
  function placeB(){const r=m.getBoundingClientRect();let x=r.left+r.width/2-bub.offsetWidth/2;x=Math.max(8,Math.min(innerWidth-bub.offsetWidth-8,x));let y=r.top-bub.offsetHeight-14;if(y<8)y=r.bottom+12;bub.style.left=x+'px';bub.style.top=y+'px';bub.style.setProperty('--tx',Math.max(8,Math.min(bub.offsetWidth-24,r.left+r.width/2-x-8))+'px')}
  const hideB=()=>{bub.hidden=true;clearInterval(bF)};
  function say(t){bub.textContent=t;bub.hidden=false;placeB();clearInterval(bF);bF=setInterval(placeB,60);clearTimeout(bT);bT=setTimeout(hideB,Math.max(5000,t.length*75))}
  bub.onclick=hideB;

  /* Contenido */
  const SANO=['¿Qué le dice un jaguar a otro? Jaguar you?','¿Por qué los pájaros vuelan al sur? Porque caminando tardarían mucho.','¿Qué hace una abeja en el gimnasio? ¡Zum-ba!','¿Qué le dice un techo a otro? Techo de menos.','¿Cómo se despiden los químicos? Ácido un placer.','¿Qué le dice una iguana a su hermana gemela? Iguanita tú.','¿Por qué el libro de mates estaba triste? Porque tenía muchos problemas.','¿Cuál es el colmo de un electricista? Que su esposa se llame Luz y sus hijos le sigan la corriente.','¿Qué hace un perro con un taladro? Taladrando.','Doctor, tengo complejo de perro. —¿Desde cuándo? —Desde cachorro.','¿Cómo se llama el campeón de buceo japonés? Tokofondo. ¿Y el subcampeón? Kasitoko.','¿Qué le dice un gusano a otro? Voy a dar una vuelta a la manzana.'];
  const NEGRO=['Mi abuelo murió en paz, durmiendo. No como los pasajeros de su autobús, que iban gritando.','El doctor me dijo que me quedaban 6 meses de vida. Le dije que no podía pagarle. Me dio otros 6 meses.','Nunca discutas con un muerto: siempre tiene la última palabra grabada en la lápida.','Mi plan de jubilación es no llegar.','Los muertos no hablan, por eso son los mejores oyentes.','Era tan feo que cuando nació el doctor le pegó a la mamá.','¿Cuál es el colmo de un fantasma? Estar vivo.','La vida es como un chiste: se acaba y casi nadie entiende el final.'];
  const DATOS=['¿Sabías que el agua está mojada? Impactante, lo sé.','Los pulpos tienen tres corazones.','Las nutrias marinas duermen tomadas de la mano para no separarse.','Un día en Venus dura más que su año.','Los plátanos son bayas, pero las fresas no.','Los cocodrilos no pueden sacar la lengua.','Las jirafas tienen siete vértebras en el cuello, igual que tú.','La miel casi nunca se echa a perder.','Los wombats hacen caca en forma de cubo.','Los caracoles pueden dormir hasta tres años seguidos.','Las abejas pueden aprender a reconocer rostros humanos.','Una nube promedio pesa como unas 500 toneladas. Y ahí flotando, tranquila.'];
  const OPI=['{n} tiene energía de WiFi débil: aparece y desaparece, pero se le quiere.','{n} es de los que dicen "ya voy" y llegan una hora después.','No sé mucho de {n}, pero creo que tiene buen gusto para los memes.','{n} me cae bien. Sale en pocos jumpscares.','Mi análisis dice que {n} es 70% café y 30% comentarios.','{n} tiene cara de poner "jajaja" sin reírse.','Si {n} fuera un videojuego, sería de esos que nadie termina pero todos aman.','{n} da like sin leer. Y yo confío en ti igual, {n}.','{n}: 10/10, aunque le faltan más tomates 🍅.','Mucho respeto por {n}, parece que sabe dónde está el botón de responder.'];
  const pick=a=>a[Math.random()*a.length|0];

  /* Ventana "¿Qué opinas de…?" */
  const win=document.createElement('div');win.className='nwin';win.hidden=true;
  win.innerHTML='<div class="nt"><span>¿Qué opinas de…?</span><button type="button" data-x>✕</button></div><div class="nb"><select id="nSel" aria-label="Usuario"></select><button class="go" type="button" id="nGo">Opinar</button></div>';
  document.body.appendChild(win);
  win.querySelector('[data-x]').onclick=()=>win.hidden=true;
  $('nGo').onclick=()=>{const n=$('nSel').value;win.hidden=true;if(n)say(pick(OPI).replace(/\{n\}/g,n))};

  /* Menú contextual retro */
  const menu=document.createElement('div');menu.className='nmenu';menu.hidden=true;menu.setAttribute('role','menu');
  menu.innerHTML='<button type="button" data-n="hide">🫥 Ocultar</button><hr><button type="button" data-n="joke">😂 Contar chiste</button><button type="button" data-n="fact">🧠 Datos inútiles</button><button type="button" data-n="opi">💬 ¿Qué opinas de…?</button>';
  document.body.appendChild(menu);
  function openMenu(x,y){menu.hidden=false;menu.style.left=Math.max(4,Math.min(x,innerWidth-menu.offsetWidth-6))+'px';menu.style.top=Math.max(4,Math.min(y,innerHeight-menu.offsetHeight-52))+'px'}
  const closeMenu=()=>menu.hidden=true;
  m.addEventListener('contextmenu',e=>{e.preventDefault();openMenu(e.clientX,e.clientY)});
  let lp=0,lx=0,ly=0;
  m.addEventListener('pointerdown',e=>{clearTimeout(lp);if(e.pointerType!=='touch')return;lx=e.clientX;ly=e.clientY;lp=setTimeout(()=>openMenu(lx,ly),650)});
  m.addEventListener('pointermove',e=>{if(lp&&Math.hypot(e.clientX-lx,e.clientY-ly)>8)clearTimeout(lp)});
  ['pointerup','pointercancel'].forEach(t=>m.addEventListener(t,()=>clearTimeout(lp)));
  document.addEventListener('pointerdown',e=>{if(!e.target.closest('.nmenu'))closeMenu()},true);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();win.hidden=true}});
  addEventListener('scroll',closeMenu,{passive:true});
  menu.addEventListener('click',e=>{
    const b=e.target.closest('[data-n]');if(!b)return;closeMenu();
    const a=b.dataset.n;
    if(a==='hide')hide();
    else if(a==='joke')say(pick(Math.random()<.5?SANO:NEGRO));
    else if(a==='fact')say(pick(DATOS));
    else if(a==='opi'){
      const names=[...new Set(DATA.map(d=>clean(d.autor,24)).filter(Boolean))].sort();
      if(!names.length)return say('Aún no conozco a nadie por aquí…');
      $('nSel').innerHTML=names.map(n=>'<option>'+esc(n)+'</option>').join('');win.hidden=false;
    }
  });

  /* Ocultar en la bandeja de la barra de tareas */
  const tray=document.createElement('button');tray.className='tb tray';tray.type='button';tray.hidden=true;tray.title='Nala (clic para que vuelva)';
  const ti=new Image();ti.src='nala_1.png';ti.alt='Nala';tray.appendChild(ti);$('clock').before(tray);
  function hide(){hideB();hidden=true;m.classList.remove('glitch');void m.offsetWidth;m.classList.add('glitch');setTimeout(()=>{m.style.display='none';tray.hidden=false;m.classList.remove('glitch')},300)}
  tray.onclick=()=>{hidden=false;tray.hidden=true;m.style.display='';m.classList.add('glitch');setTimeout(()=>m.classList.remove('glitch'),450);if(N())N().launch(0,-9)};
})();
})();
