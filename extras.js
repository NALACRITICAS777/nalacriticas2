/* NALA VOID · extras.js — se carga DESPUÉS del script principal del index */
(()=>{
const css=`
/* Info */
#infoModal .modal-box{max-width:360px;border:0;overflow:hidden;background:linear-gradient(165deg,color-mix(in srgb,var(--accent) 35%,#14102a),#0b0b14 70%);box-shadow:0 0 0 2px var(--accent),0 24px 60px rgba(0,0,0,.7),0 0 46px color-mix(in srgb,var(--accent) 45%,transparent)}
.infobody{padding:22px 0 10px;display:flex;flex-direction:column;align-items:center;gap:4px}
.infobody .ilogo{width:86px;height:auto;filter:drop-shadow(0 6px 12px rgba(0,0,0,.6));animation:ibob 3s ease-in-out infinite}
@keyframes ibob{50%{transform:translateY(-6px)}}
.infobody .big{font-size:.95rem;line-height:1.45;letter-spacing:.1em;margin:8px 0 2px;background:linear-gradient(#fff,var(--accent));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.infobody p{margin:4px 0}.idesc{font-size:.85rem;color:#cfc8f5;max-width:290px;line-height:1.45;text-align:center}.ifoot{font-size:.64rem;color:var(--muted);margin-top:16px!important;max-width:290px;line-height:1.4;text-align:center}.infobody b{color:var(--accent);letter-spacing:.06em}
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
#mascot.glitch{animation:gl .45s steps(2,end)}
@keyframes gl{20%{transform:translate(-6px,2px) skewX(12deg);filter:hue-rotate(90deg) drop-shadow(4px 0 #f0f) drop-shadow(-4px 0 #0ff)}40%{transform:translate(6px,-3px) skewX(-14deg);opacity:.4}60%{transform:translate(-3px,0);filter:invert(1);opacity:1}80%{transform:translate(4px,2px) skewX(8deg);opacity:.3}}
.nmenu,.nwin{position:fixed;z-index:2700;background:#c0c0c0;border:2px outset #fff;box-shadow:2px 2px 0 #000;font:12px Tahoma,"MS Sans Serif",Verdana,sans-serif;color:#000}
.nmenu[hidden],.nwin[hidden],.nbub[hidden]{display:none}
.nmenu{min-width:200px;padding:2px}
.nmenu button{display:flex;gap:8px;width:100%;text-align:left;background:none;border:0;border-radius:0;padding:5px 18px 5px 8px;font:inherit;color:#000;cursor:default}
.nmenu button:hover{background:#000080;color:#fff}
.nmenu hr{border:0;border-top:1px solid #808080;border-bottom:1px solid #fff;margin:3px 2px}
.nbub{white-space:pre-line;position:fixed;z-index:2650;max-width:240px;background:#FFFFE1;color:#000;border:1px solid #000;padding:8px 10px;font:12px Tahoma,"MS Sans Serif",Verdana,sans-serif;box-shadow:2px 2px 0 rgba(0,0,0,.5);cursor:pointer}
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
const idesc=document.createElement('p');idesc.className='idesc';idesc.textContent='Una página creada como especie de foro para sus comentarios, dibujos y más.';ib.querySelector('.big').after(idesc);
const BASE='Página de fans, no oficial · cuenta visitas de forma anónima, sin datos personales',ifoot=document.createElement('p');ifoot.className='ifoot';ifoot.textContent=BASE;ib.append(ifoot);
(()=>{let done=false;const t=setInterval(()=>{
  if(done||typeof ME==='undefined'||!ME)return;done=true;clearInterval(t);
  let counted=false;try{counted=sessionStorage.getItem('vis')==='1'}catch{}
  const r=db.ref('visitas');
  r.on('value',s=>{if(s.val()!=null)ifoot.textContent=BASE+' · 👁 '+Number(s.val()).toLocaleString()},()=>{});
  if(!counted){try{sessionStorage.setItem('vis','1')}catch{}r.transaction(v=>(Number(v)||0)+1).catch(()=>{})}
},500)})();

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
    const tg=d.replyTo&&DATA.find(x=>x.id===d.replyTo);const toMe=tg?tg.uid===ME.uid:((par&&par.uid===ME.uid)||String(d.mensaje||'').toLowerCase().startsWith('@'+ME.nombre.toLowerCase()+' '));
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
  let hidden=false;
  const N=()=>window.NALA;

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
  const SANO=['¿Qué le dice un jaguar a otro? Jaguar you?','¿Por qué los pájaros vuelan al sur? Porque caminando tardarían mucho.','¿Qué hace una abeja en el gimnasio? ¡Zum-ba!','¿Qué le dice un techo a otro? Techo de menos.','¿Cómo se despiden los químicos? Ácido un placer.','¿Qué le dice una iguana a su hermana gemela? Iguanita tú.','¿Por qué el libro de mates estaba triste? Porque tenía muchos problemas.','¿Cuál es el colmo de un electricista? Que su esposa se llame Luz y sus hijos le sigan la corriente.','¿Qué hace un perro con un taladro? Taladrando.','Doctor, tengo complejo de perro. —¿Desde cuándo? —Desde cachorro.','¿Cómo se llama el campeón de buceo japonés? Tokofondo. ¿Y el subcampeón? Kasitoko.','¿Qué le dice un gusano a otro? Voy a dar una vuelta a la manzana.','¿Qué le dice el 0 al 8? Bonito cinturón.','¿Por qué los esqueletos no pelean entre ellos? Porque no tienen agallas.','¿Cuál es el café más peligroso del mundo? El ex-preso.','¿Qué le dice un semáforo a otro? No me mires, que me pongo rojo.','¿Por qué la computadora fue al médico? Porque tenía un virus.','¿Cuál es el animal más antiguo? La cebra, porque está en blanco y negro.','¿Cómo se llama el hermano vegetariano de Bruce Lee? Broco Lee.','¿Qué hace una vaca en un terremoto? Leche agitada.','¿Por qué el tomate se puso rojo? Porque vio a la ensalada aliñándose.','¿Qué le dice una pared a otra? Nos vemos en la esquina.','¿Qué hace un mudo bailando? Un mudo-nza.','¿Qué le dijo un pez a otro pez? Nada.','¿Por qué el pan nunca está solo? Porque siempre tiene compañía… de la mantequilla.'];
  const NEGRO=['Mi abuelo murió en paz, durmiendo. No como los pasajeros de su autobús, que iban gritando.','El doctor me dijo que me quedaban 6 meses de vida. Le dije que no podía pagarle. Me dio otros 6 meses.','Nunca discutas con un muerto: siempre tiene la última palabra grabada en la lápida.','Mi plan de jubilación es no llegar.','Los muertos no hablan, por eso son los mejores oyentes.','Era tan feo que cuando nació el doctor le pegó a la mamá.','La vida es como un chiste: se acaba y casi nadie entiende el final.','Mi abuela de 90 años decía que no le asustaba la muerte. Se le fue el susto cuando la vio llegar en moto.','Mi tío dejó de fumar hace 5 años. Lástima que también dejó de respirar.','—Doctor, ¿cuánto me queda? —Diez. —¿Diez qué, meses, semanas? —Nueve, ocho, siete…','Le pedí a la vida un respiro. Me mandó una neumonía.','Mi ex me prometió que me haría sufrir hasta la tumba. Y yo que creía que era una expresión.','Qué silencioso es el cementerio. Se nota que nadie tiene nada que decir.','Mi psicólogo me dijo que aprenda a soltar. Lo apliqué con el paracaídas.','Mi bisabuelo vivió 102 años. Su secreto: nunca se murió antes.','Tengo tan mala suerte que si me cae un rayo, sobrevivo… y me cae otro por si acaso.','La vida me dio limones. Soy alérgico.','Dicen que al morir ves pasar tu vida. La mía debe ser corta y de bajo presupuesto.','Mi vecino murió de un infarto en el gimnasio. Murió haciendo lo que menos amaba.','Quise donar mi cuerpo a la ciencia, pero la ciencia dijo que ya tenía suficientes problemas.','Si el dinero no da la felicidad, imagina lo que da el seguro de vida a tus familiares.','Los cementerios tienen la mejor fidelidad de clientes: nadie se va.','El que ríe último ríe mejor, excepto en los funerales, donde ríe último el que queda vivo.','Estoy tan cansado que podría dormir para siempre. Mi médico dice que eso se llama de otra forma.','Mi perro me quiere tanto que ya reservó mi lugar en el jardín.'];
  const SANO2=['¿Sabes por qué no se puede discutir con un DJ? Porque siempre están cambiando de tema.','¿Cómo se llama el campeón de programación? Juan Decódigo.','¿Cuál es el animal más peligroso de Internet? El mouse-tro.','¿Por qué los robots no tienen amigos? Porque son todos circuitos cerrados.','¿Cuál es el último animal que subió al arca de Noé? El del-fin.'];
  const NEGRO2=['Mi esposa lleva desaparecida dos semanas. La policía dijo que me preparara para lo peor. Así que le dije a mi nueva novia que mejor se fuera de casa.','—Cariño, creo que tengo un problema. —Cariño, tus problemas también son mis problemas. —Está bien… en ese caso, hemos dejado embarazada a la vecina.','¿Qué le regalas a un niño sin brazos por Navidad? Nada, no podría abrirlo de todos modos.','¿Cómo sabes que tu acné está empeorando? Cuando los ciegos empiezan a leerte la cara.','—Mami, algo le pasa al conejito… —Hija, te dije que no abrieras el horno.','—Pues vamos a tener que mandar hacer una placa. —¿De tórax, doctor? —No, de mármol.','¿Cuál es la peor combinación de enfermedades? Alzheimer y diarrea: vas corriendo, pero no recuerdas a dónde.','—Una caja de condones, por favor. —Son diez euros, ¿le pongo bolsa? —No hace falta, esta vez no es tan fea.','—Papá, ¿qué se siente tener un hijo tan guapo? —No sé, hijo, pregúntale a tu abuelo.'];
  const JOKES=SANO.concat(NEGRO,SANO2,NEGRO2);
  const DATOS=['¿Sabías que el agua está mojada? Impactante, lo sé.','Los pulpos tienen tres corazones.','Las nutrias marinas duermen tomadas de la mano para no separarse.','Un día en Venus dura más que su año.','Los plátanos son bayas, pero las fresas no.','Los cocodrilos no pueden sacar la lengua.','Las jirafas tienen siete vértebras en el cuello, igual que tú.','La miel casi nunca se echa a perder.','Los wombats hacen caca en forma de cubo.','Los caracoles pueden dormir hasta tres años seguidos.','Las abejas pueden aprender a reconocer rostros humanos.','Una nube promedio pesa como 500 toneladas. Y ahí flotando, tranquila.','Las vacas tienen mejores amigas y se estresan si las separan.','Los flamencos son rosados por lo que comen, sobre todo camarones.','Un rayo es varias veces más caliente que la superficie del Sol.','Las huellas dactilares de los koalas se parecen tanto a las humanas que podrían confundir a un detective.','Los pingüinos papúa le regalan una piedra bonita a su pareja.','Las mariposas saborean con las patas.','Los tiburones existen desde antes que los árboles.','Las estrellas de mar no tienen cerebro.','Los delfines se llaman entre ellos con silbidos propios, como si fueran nombres.','El corazón de un camarón está en su cabeza.','Los gatos no pueden saborear lo dulce.','Los osos perezosos tardan días en digerir una sola comida.','El ojo de un avestruz es más grande que su cerebro.','Los murciélagos son los únicos mamíferos que vuelan de verdad.','En Júpiter caben más de 1300 Tierras.','La Torre Eiffel crece unos centímetros en verano por el calor.','Los cuyes no pueden fabricar su propia vitamina C, igual que tú.','Los koalas duermen hasta 20 horas al día. Nivel experto.','Una cucharadita de estrella de neutrones pesaría miles de millones de toneladas.','Los camellos tienen tres párpados.','Los búhos no pueden mover los ojos, por eso giran la cabeza.','Los dedos de tu mano no tienen músculos: los mueven tendones del antebrazo.','Las hormigas pueden cargar decenas de veces su propio peso.','Las orcas son delfines, no ballenas.','La lengua de un camaleón puede medir más que su cuerpo.','Tu estómago renueva su revestimiento cada pocos días para no digerirse a sí mismo.','Los plátanos son ligeramente radiactivos, por el potasio.','Los osos polares tienen la piel negra.','Los pulpos pueden cambiar de color en menos de un segundo.'];
  const OPI=['{n} tiene energía de WiFi débil: aparece y desaparece, pero se le quiere.','{n} es de los que dicen "ya voy" y llegan una hora después.','No sé mucho de {n}, pero creo que tiene buen gusto para los memes.','{n} me cae bien. Sale en pocos jumpscares.','Mi análisis dice que {n} es 70% café y 30% comentarios.','{n} tiene cara de poner "jajaja" sin reírse.','Si {n} fuera un videojuego, sería de esos que nadie termina pero todos aman.','{n} da like sin leer. Y yo confío en ti igual, {n}.','{n}: 10/10, aunque le faltan más tomates 🍅.','Mucho respeto por {n}, parece que sabe dónde está el botón de responder.','{n} es el tipo de persona que se ríe en el cine medio segundo antes que los demás.','Sospecho que {n} tiene 47 pestañas abiertas y no sabe cuál suena.','{n} escribe "ahorita" y significa "quizás mañana".','Creo que {n} es el único que lee los términos y condiciones. Y los ignora.','{n} tiene vibra de gato: ignora al mundo pero aparece cuando hay comida.','Si {n} fuera un color, sería ese azul de los enlaces que nadie ha visitado.','{n} es 100% confianza, 0% ortografía… y así lo queremos.','Me da la impresión de que {n} nunca ha ganado una discusión en internet, pero tampoco la ha perdido.','{n} es un NPC con diálogo secreto desbloqueable.','{n} manda audios de 3 minutos para decir "sí".','{n} es la prueba de que el caos también puede ser simpático.','Si hubiera un Top de gente que llega tarde pero llega, {n} estaría en el podio.','{n} comenta como quien lanza una piedra a un lago: sin avisar y generando ondas.','Yo creo en {n}. Aunque a veces no creo en su criterio.','{n} tiene el carisma de un dato inútil: nadie lo pidió, pero todos lo recuerdan.','Dicen que {n} duerme con el celular en la mano. Yo no digo nada. Pero lo sé.','{n} es de los que sueltan "no es por criticar, pero…" y luego critican.','Mi radar de vibras dice que {n} cae bien hasta a los fantasmas.','{n} es mitad meme, mitad misterio. Y la otra mitad, también meme.','Si {n} fuera una canción, sería la que no quieres que termine pero tampoco sabes la letra.'];
  const pick=a=>a[Math.random()*a.length|0];
  setTimeout(()=>window.LOGROS&&window.LOGROS.totals(JOKES.length,DATOS.length),0);
  function tell(kind,list){
    const L=window.LOGROS;
    if(!L)return say(pick(list));
    L.totals(JOKES.length,DATOS.length);
    const seen=L.seen(),free=list.map((_,i)=>i).filter(i=>!seen.has(kind+i)),i=free.length?free[Math.random()*free.length|0]:Math.random()*list.length|0;
    L.discover(kind+i);
    say(list[i]+'\n💡 '+L.count()+'/'+(JOKES.length+DATOS.length));
  }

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
    else if(a==='joke')tell('j',JOKES);
    else if(a==='fact')tell('d',DATOS);
    else if(a==='opi'){
      const fromChat=DATA.map(d=>clean(d.autor,24)).filter(Boolean);
      const open=extra=>{const names=[...new Set([...fromChat,...extra])].sort();
        if(!names.length)return say('Aún no conozco a nadie por aquí…');
        $('nSel').innerHTML=names.map(n=>'<option>'+esc(n)+'</option>').join('');win.hidden=false};
      db.ref('nombres').once('value').then(s=>{const k=[];s.forEach(c=>{k.push(clean(c.key,24))});open(k)}).catch(()=>open([]));
    }
  });

  /* Ocultar en la bandeja de la barra de tareas */
  const tray=document.createElement('button');tray.className='tb tray';tray.type='button';tray.hidden=true;tray.title='Nala (clic para que vuelva)';
  const ti=new Image();ti.src='nala_1.png';ti.alt='Nala';tray.appendChild(ti);$('clock').before(tray);
  function hide(){hideB();hidden=true;m.classList.remove('glitch');void m.offsetWidth;m.classList.add('glitch');setTimeout(()=>{m.style.display='none';tray.hidden=false;m.classList.remove('glitch')},300)}
  tray.onclick=()=>{hidden=false;tray.hidden=true;m.style.display='';m.classList.add('glitch');setTimeout(()=>m.classList.remove('glitch'),450);if(N())N().launch(0,-9)};
})();
})();

/* ===== Logros, perfiles públicos y reportes ===== */
(()=>{
const ACH=[
 {k:'t1',n:'Recién llegado',d:'1 día en la página',e:'🌱',img:'dia1.png'},
 {k:'t10',n:'Ya es costumbre',d:'10 días en la página',e:'🏠',img:'dia10.png'},
 {k:'t50',n:'Habitual',d:'50 días en la página',e:'🔥',img:'dia50.png'},
 {k:'t100',n:'Leyenda del chat',d:'100 días en la página',e:'🏆',img:'dia100.png'},
 {k:'t365',n:'Un año con Nala',d:'1 año en la página',e:'🎂',img:'anio1.png'},
 {k:'tom',n:'Rey del tomate',d:'Recibe 5 tomates en un mismo mensaje',e:'🍅',img:'reytomates.png'},
 {k:'pic',n:'Picasso del Paint',d:'Entra al Top de la semana en la galería',e:'🎨',img:'picasso.png'},
 {k:'vet',n:'Veterano',d:'Escribe mensajes en 100 días distintos (las respuestas no cuentan)',e:'🎖️',img:'veterano.png'},
 {k:'fie',n:'Alma de la fiesta',d:'Sé el primero en hablar 7 días seguidos',e:'🎉',img:'fiesta.png'},
 {k:'hey',n:'¡Hey, Listen!',d:'Descubre todos los chistes y datos inútiles de Nala',e:'🧚',img:'heylisteng.png'}
];
const TOM=5;
ACH.forEach(a=>{if(!INS.includes(a.e))INS.push(a.e)});
const st=document.createElement('style');st.textContent=`
.medal{--s:48px;width:var(--s);height:var(--s);display:inline-grid;place-items:center;font-size:calc(var(--s)*.7);line-height:1;vertical-align:middle}
.medal img{width:100%;height:100%;object-fit:contain;display:block}.medal.lock{filter:grayscale(1) brightness(.45);opacity:.6}
.mgrid{display:flex;flex-wrap:wrap;gap:8px}.mbtn{background:rgba(255,255,255,.04);border:1px solid var(--line);border-radius:10px;padding:6px;cursor:pointer}.mbtn:hover{border-color:var(--accent)}
.minfo{font-size:.75rem;color:var(--muted);margin:8px 0 0;min-height:1.2em}
.pubbody{padding-bottom:6px}.pubhead{display:flex;align-items:center;gap:14px}.pubhead .pav{width:68px;height:68px}
.pubname{font-weight:900;font-size:1.15rem;word-break:break-word}.pubsub{font-size:.78rem;color:var(--muted);margin-top:2px}
.pubst{display:flex;gap:8px;margin:14px 0}.pubst div{flex:1;text-align:center;background:rgba(255,255,255,.05);border-radius:10px;padding:8px 4px;font-size:.68rem;color:var(--muted)}.pubst b{display:block;font-size:1.1rem;color:#fff}
.pubbody h4{margin:14px 0 8px;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.dgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.dgrid img{width:100%;border-radius:6px;background:#fff;cursor:zoom-in;display:block}
.repq{font-size:.8rem;color:#ccc;border-left:3px solid var(--tomato);padding:6px 10px;background:rgba(255,255,255,.05);border-radius:0 8px 8px 0;margin-bottom:10px;word-break:break-word}
#repMot{width:calc(100% - 36px);padding:11px;background:rgba(0,0,0,.5);border:1px solid #2c2c3a;border-radius:10px;margin-bottom:12px}
.lg-ov{position:fixed;inset:0;z-index:6000;background:radial-gradient(circle,rgba(0,0,0,.55),rgba(0,0,0,.88));display:grid;place-items:center;pointer-events:none;animation:lgo .6s both}
@keyframes lgo{from{opacity:0}}
.lg-ico{filter:brightness(1) invert(0) drop-shadow(0 0 30px #ffd54a);animation:lgi 6s cubic-bezier(.3,.1,.3,1) forwards}
.lg-ico .medal{--s:min(48vw,260px)}
@keyframes lgi{0%{opacity:0;transform:scale(.3) rotate(-8deg);filter:brightness(0) invert(1) drop-shadow(0 0 0 #fff)}12%{opacity:1;transform:scale(1) rotate(0);filter:brightness(0) invert(1) drop-shadow(0 0 40px #fff)}100%{opacity:1;transform:scale(1.05);filter:brightness(1) invert(0) drop-shadow(0 0 30px #ffd54a)}}
.lg-ban{position:fixed;left:0;right:0;bottom:14vh;z-index:6001;text-align:center;padding:18px 10px;pointer-events:none;background:linear-gradient(90deg,transparent,rgba(10,8,20,.93) 18%,rgba(10,8,20,.93) 82%,transparent);border-top:1px solid rgba(255,213,74,.55);border-bottom:1px solid rgba(255,213,74,.55);opacity:0;transform:translateY(60px)}
.lg-ban.show{opacity:1;transform:none;animation:lgb .9s cubic-bezier(.2,.9,.2,1) both}
@keyframes lgb{from{opacity:0;transform:translateY(60px) scaleY(.6)}}
.lg-ban small{display:block;letter-spacing:.4em;font-size:.7rem;color:#ffd54a}
.lg-ban strong{display:block;margin:4px 0;font-size:clamp(1.5rem,6vw,3rem);font-weight:900;text-transform:uppercase;letter-spacing:.12em;color:#fff;text-shadow:0 0 18px #ffd54a,0 3px 0 #7a5b00}
.lg-ban.show strong{animation:lgs 1.6s ease-out both}@keyframes lgs{from{letter-spacing:.6em;opacity:0}}
.lg-ban span{color:#cfc8f5;font-size:.85rem}
`;document.head.appendChild(st);

const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
function medalNode(a,size,locked){
  const w=el('span','medal'+(locked?' lock':''));if(size)w.style.setProperty('--s',size+'px');
  const i=new Image();i.alt='';i.src=a.img;i.onerror=()=>{i.remove();w.textContent=a.e};w.appendChild(i);return w;
}
const key=d=>d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0');
const toD=k=>new Date(+k.slice(0,4),+k.slice(4,6)-1,+k.slice(6,8));
function streak(keys){
  const set=new Set(keys);let best=0;
  keys.forEach(k=>{const d=toD(k);if(set.has(key(new Date(d.getFullYear(),d.getMonth(),d.getDate()-1))))return;let n=0,x=d;while(set.has(key(x))){n++;x=new Date(x.getFullYear(),x.getMonth(),x.getDate()+1)}best=Math.max(best,n)});
  return best;
}

/* Estado */
let UNL={},ST={dias:{},primero:{},nala:{}},CRE=0,TJ=0,TD=0,known=null,started=false,tmr=0;const ready={l:false,s:false},PENDING=new Set();
const TS=()=>firebase.database.ServerValue.TIMESTAMP;
const nalaCount=()=>Object.keys(ST.nala).filter(k=>+k.slice(1)<(k[0]==='j'?TJ:TD)).length;
function mark(tipo,k){if(!ME||ST[tipo][k])return;ST[tipo][k]=true;db.ref('stats/'+ME.uid+'/'+tipo+'/'+k).set(true).catch(()=>{});sched()}
window.LOGROS={seen:()=>new Set(Object.keys(ST.nala)),discover:k=>mark('nala',k),count:nalaCount,totals:(j,d)=>{TJ=j;TD=d}};

function unlock(k){
  if(UNL[k]!=null||PENDING.has(k))return;PENDING.add(k);
  db.ref('logros/'+ME.uid+'/'+k).set(TS()).catch(()=>PENDING.delete(k));
}
function inTop(){
  const wk=Date.now()-7*864e5,by=(x,y)=>num(y.estrellas)-num(x.estrellas)||when(y)-when(x);
  return GA.filter(d=>when(d)>=wk&&num(d.estrellas)>0).sort(by).slice(0,3).some(d=>d.uid===ME.uid);
}
function check(){
  if(!ME||!ready.l||!ready.s)return;
  const days=CRE?(Date.now()-CRE)/864e5:0;
  [['t1',1],['t10',10],['t50',50],['t100',100],['t365',365]].forEach(([k,n])=>{if(days>=n)unlock(k)});
  if(DATA.some(d=>d.uid===ME.uid&&!d.parentId&&num(d.tomates)>=TOM))unlock('tom');
  try{if(inTop())unlock('pic')}catch{}
  if(Object.keys(ST.dias).length>=100)unlock('vet');
  if(streak(Object.keys(ST.primero))>=7)unlock('fie');
  if(TJ&&TD&&nalaCount()>=TJ+TD)unlock('hey');
}
function sched(){clearTimeout(tmr);tmr=setTimeout(check,300)}
function boot(){
  if(started||typeof ME==='undefined'||!ME)return;started=true;const u=ME.uid;
  db.ref('usuarios/'+u+'/creado').once('value').then(s=>{CRE=Number(s.val())||0;sched()}).catch(()=>{});
  db.ref('logros/'+u).on('value',s=>{
    const v=s.val()||{};
    if(known)Object.keys(v).forEach(k=>{if(!known.has(k)){const a=ACH.find(x=>x.k===k);if(a)cine(a)}});
    known=new Set(Object.keys(v));UNL=v;ready.l=true;drawMedals();sched();
  },()=>{});
  db.ref('stats/'+u).on('value',s=>{const v=s.val()||{};ST={dias:v.dias||{},primero:v.primero||{},nala:Object.assign({},v.nala||{},ST.nala)};ready.s=true;drawMedals();sched()},()=>{});
}
setInterval(boot,500);

/* Contar mensajes nuevos del día (solo mensajes principales, no respuestas) */
const _post=window.post;
window.post=function(data){
  const top=!(data&&data.parentId);let first=false;
  if(top&&ME){const t0=new Date();t0.setHours(0,0,0,0);const t=t0.getTime();
    first=!DATA.some(d=>!d.parentId&&num(d.fecha)>=t)&&(DATA.length<300||(DATA[0]&&num(DATA[0].fecha)<t))}
  const p=_post.apply(this,arguments);
  if(top&&ME){const dk=key(new Date());mark('dias',dk);if(first)mark('primero',dk)}
  return p;
};
const _r=window.render;window.render=function(){const r=_r.apply(this,arguments);sched();return r};
const _g=window.renderGal;window.renderGal=function(){const r=_g.apply(this,arguments);sched();return r};

/* ---- Animación de logro desbloqueado ---- */
const Q=[];let playing=false;
function cine(a){Q.push(a);if(!playing)next()}
function next(){
  const a=Q.shift();if(!a){playing=false;return}playing=true;
  try{const au=new Audio('logro.mp3');au.play().catch(()=>{})}catch{}
  const ov=el('div','lg-ov'),ico=el('div','lg-ico');ico.appendChild(medalNode(a));ov.appendChild(ico);
  const ban=el('div','lg-ban');ban.append(el('small',null,'⚔ LOGRO DESBLOQUEADO ⚔'),el('strong',null,a.n),el('span',null,a.d));
  document.body.append(ov,ban);
  setTimeout(()=>{ico.animate([{opacity:1},{opacity:0}],{duration:600,fill:'forwards'});ban.classList.add('show')},6000);
  setTimeout(()=>{ban.animate([{opacity:1},{opacity:0}],{duration:700,fill:'forwards'});ov.animate([{opacity:1},{opacity:0}],{duration:700,fill:'forwards'})},11000);
  setTimeout(()=>{ov.remove();ban.remove();next()},11800);
}

/* ---- Sección "Logros" dentro de Mi perfil ---- */
const box=document.querySelector('#profModal .modal-box'),mine=el('div','psec'),mh=el('h4',null,'Logros'),mg=el('div','mgrid'),mi=el('p','minfo','Toca una medalla. Si ya la tienes, se equipa como tu insignia (luego pulsa Guardar).'),mp=el('p','minfo');
mine.append(mh,mg,mi,mp);box.insertBefore(mine,$('pSave').parentElement);
function drawMedals(){
  mg.textContent='';
  ACH.forEach(a=>{const have=UNL[a.k]!=null,b=el('button','mbtn');b.type='button';b.title=a.n+' — '+a.d;b.appendChild(medalNode(a,44,!have));
    b.onclick=()=>{mi.textContent=(have?'✅ ':'🔒 ')+a.n+' — '+a.d;if(have){insSel=a.e;markIns();updatePrev()}};mg.appendChild(b)});
  mh.textContent='Logros ('+Object.keys(UNL).filter(k=>ACH.some(a=>a.k===k)).length+'/'+ACH.length+')';
  mp.textContent='Días con mensajes: '+Object.keys(ST.dias).length+'/100 · Primero del día seguidos: '+streak(Object.keys(ST.primero))+'/7'+(TJ?' · Nala: '+nalaCount()+'/'+(TJ+TD):'');
}
drawMedals();

/* ---- Perfil público ---- */
const pm=el('div','modal');pm.id='pubModal';pm.setAttribute('role','dialog');pm.setAttribute('aria-modal','true');
const pbox=el('div','modal-box'),phd=el('div','mh'),pb=el('div','pubbody');pb.id='pubBody';
const px=el('button','x','✕');px.type='button';px.setAttribute('aria-label','Cerrar');phd.append(el('h3',null,'👤 Perfil'),px);pbox.append(phd,pb);pm.appendChild(pbox);document.body.appendChild(pm);
const closeP=()=>pm.classList.remove('open');px.onclick=closeP;pm.addEventListener('click',e=>{if(e.target===pm)closeP()});
async function openProfile(uid){
  if(!uid||!ME)return;pb.textContent='Cargando…';pm.classList.add('open');
  try{
    const [us,lg]=await Promise.all([db.ref('usuarios/'+uid).once('value'),db.ref('logros/'+uid).once('value')]);
    const p=us.val();if(!p){pb.textContent='Este usuario ya no existe.';return}
    const L=lg.val()||{},col=colorOf(p.color),ins=okIns(p.insignia),my=DATA.filter(d=>d.uid===uid),draws=GA.filter(d=>d.uid===uid);
    pb.textContent='';
    const h=el('div','pubhead'),av=el('span','pav');av.style.borderColor=col;setAv(av,okFoto(p.foto),p.nombre);
    const info=el('div'),nm=el('div','pubname',clean(p.nombre,24)+(ins?' '+ins:''));nm.style.color=col;
    info.append(nm);if(clean(p.estado,40))info.append(el('div','pubsub',clean(p.estado,40)));
    if(p.creado)info.append(el('div','pubsub','Miembro desde '+new Date(Number(p.creado)).toLocaleDateString()));
    h.append(av,info);
    const stt=el('div','pubst');
    [[my.length,'mensajes recientes'],[my.reduce((a,d)=>a+num(d.tomates),0),'🍅 recibidos'],[draws.length,'dibujos']].forEach(([n,t])=>{const d=el('div');d.append(el('b',null,n),t);stt.appendChild(d)});
    const g=el('div','mgrid'),inf=el('p','minfo','Toca una medalla para ver qué hay que hacer.');
    ACH.forEach(a=>{const have=L[a.k]!=null,b=el('button','mbtn');b.type='button';b.appendChild(medalNode(a,44,!have));b.onclick=()=>{inf.textContent=(have?'✅ ':'🔒 ')+a.n+' — '+a.d};g.appendChild(b)});
    pb.append(h,stt,el('h4',null,'Logros ('+ACH.filter(a=>L[a.k]!=null).length+'/'+ACH.length+')'),g,inf);
    if(draws.length){const dg=el('div','dgrid');draws.slice(0,6).forEach(d=>{const i=new Image();i.src=d.img;i.alt='';i.onclick=()=>{closeP();openLb(d)};dg.appendChild(i)});pb.append(el('h4',null,'Dibujos en la galería'),dg)}
  }catch{pb.textContent='No se pudo cargar el perfil.'}
}
$('meName').style.cursor='pointer';$('meName').onclick=()=>openProfile(ME&&ME.uid);

/* ---- Reportar mensaje ---- */
const rm=el('div','modal');rm.id='repModal';rm.setAttribute('role','dialog');rm.setAttribute('aria-modal','true');
rm.innerHTML='<div class="modal-box"><div class="mh"><h3>🚩 Reportar mensaje</h3><button class="x" id="repX" type="button" aria-label="Cerrar">✕</button></div><div class="repq" id="repQ"></div><select id="repMot" aria-label="Motivo"><option>Spam</option><option>Insultos o acoso</option><option>Contenido inapropiado</option><option>Datos personales</option><option>Otro</option></select><div class="row"><button class="btn sec" id="repNo" type="button">Cancelar</button><button class="btn pri" id="repGo" type="button">Enviar reporte</button></div></div>';
document.body.appendChild(rm);
let T=null;const closeR=()=>{rm.classList.remove('open');T=null};
$('repX').onclick=$('repNo').onclick=closeR;rm.addEventListener('click',e=>{if(e.target===rm)closeR()});
$('repGo').onclick=()=>{
  if(!T||!ME)return;const t=T;$('repGo').disabled=true;
  db.ref('reportes/'+t.id+'_'+ME.uid).set({uid:ME.uid,autor:ME.nombre,msgId:t.id,msgAutor:clean(t.autor,24),msgUid:String(t.uid||''),texto:clean(t.mensaje||(t.encuesta?'📊 '+t.encuesta.pregunta:''),200),motivo:$('repMot').value,fecha:TS()})
    .then(()=>{toast('Reporte enviado. ¡Gracias!');closeR()}).catch(()=>{toast('Ya reportaste este mensaje o no se pudo enviar');closeR()}).finally(()=>$('repGo').disabled=false);
};
function openReport(id){
  const d=DATA.find(x=>x.id===id);if(!d||!ME)return;
  if(d.uid===ME.uid)return toast('No puedes reportar tu propio mensaje');
  T=d;$('repQ').textContent=clean(d.autor,24)+': '+clean(d.mensaje||(d.encuesta?'📊 '+d.encuesta.pregunta:''),120);rm.classList.add('open');
}

$('list').addEventListener('click',e=>{
  const b=e.target.closest('[data-a="prof"],[data-a="report"]');if(!b)return;
  if(b.dataset.a==='prof')openProfile(b.dataset.uid);else openReport(b.dataset.id);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeP();closeR()}});
})();
