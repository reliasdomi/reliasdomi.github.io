/* reliasdomi.com · sin dependencias. Si algo falla, la página queda con sus imágenes fijas. */
(function(){
'use strict';
var d=document, raiz=d.documentElement; raiz.classList.add('js');
var $=function(s,p){return (p||d).querySelector(s)}, $$=function(s,p){return [].slice.call((p||d).querySelectorAll(s))};
var calma=matchMedia('(prefers-reduced-motion:reduce)');

/* ---------- barra, menú, sección actual ---------- */
var barra=$('.barra'), menu=$('.menu'), antes=scrollY;
menu.addEventListener('click',function(e){if(e.target.closest('a'))menu.open=false});
d.addEventListener('click',function(e){if(menu.open&&!menu.contains(e.target))menu.open=false});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.open){menu.open=false;$('summary',menu).focus()}});
/* se guarda al bajar y vuelve al subir; con foco o menú abierto se queda */
addEventListener('scroll',function(){
  var y=scrollY, v=y-antes; if(Math.abs(v)<6)return; antes=y;
  barra.classList.toggle('fuera',y>innerHeight*.6);
  barra.classList.toggle('guardada',v>0&&y>120&&!menu.open&&!barra.contains(d.activeElement));
},{passive:true});
barra.addEventListener('focusin',function(){barra.classList.remove('guardada')});

if('IntersectionObserver' in window){
  var ligas=$$('.barra nav a[href^="#"]');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    var a=ligas.filter(function(l){return l.hash==='#'+e.target.id})[0]; if(!a)return;
    if(e.isIntersecting){ligas.forEach(function(l){l.removeAttribute('aria-current')});a.setAttribute('aria-current','true')}
    else a.removeAttribute('aria-current');
  })},{rootMargin:'-45% 0px -50% 0px'});
  ligas.forEach(function(l){var s=$(l.hash);if(s)io.observe(s)});
}


/* ---------- RanchUP: se toca una pantalla y pasa al frente; el hilo une el mismo gasto ---------- */
var hilera=$('.hilera'), lis=$$('li',hilera), chico=matchMedia('(max-width:1020px)'), manda=0;
function frente(li,mover){
  lis.forEach(function(l){var a=l===li;l.classList.toggle('activa',a);$('button',l).setAttribute('aria-pressed',a)});
  if(mover&&chico.matches)manda=performance.now()+900,hilera.scrollTo({left:li.offsetLeft-(hilera.clientWidth-li.offsetWidth)/2,behavior:calma.matches?'auto':'smooth'});
  sigueHilo();
}
lis.forEach(function(l,i){
  l.addEventListener('click',function(){frente(l,true)});
  $('button',l).addEventListener('keydown',function(e){
    var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0; if(!k||!lis[i+k])return;
    e.preventDefault(); $('button',lis[i+k]).focus({preventScroll:true}); frente(lis[i+k],true);
  });
});
/* con ratón también se arrastra: cada tramo pasa a la pantalla vecina */
var x0=null;
hilera.addEventListener('dragstart',function(e){e.preventDefault()});
hilera.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse')x0=e.clientX});
addEventListener('pointerup',function(){x0=null});
addEventListener('pointermove',function(e){
  if(x0===null||chico.matches)return; var v=e.clientX-x0; if(Math.abs(v)<90)return;
  var i=lis.indexOf($('.activa',hilera))+(v>0?1:-1); x0=e.clientX; if(lis[i])frente(lis[i]);
});
/* en celular manda el dedo: la pantalla centrada es la activa */
var tic=0;
hilera.addEventListener('scroll',function(){if(tic)return;tic=requestAnimationFrame(function(){tic=0;
  if(performance.now()<manda||!chico.matches)return;
  /* la referencia va de la orilla izquierda a la derecha: así también se eligen la primera y la última */
  var c=hilera.scrollLeft+hilera.clientWidth*hilera.scrollLeft/Math.max(1,hilera.scrollWidth-hilera.clientWidth), m=lis.reduce(function(a,b){var f=function(l){return Math.abs(l.offsetLeft+l.offsetWidth/2-c)};return f(b)<f(a)?b:a});
  if(!m.classList.contains('activa'))frente(m);
})},{passive:true});

var ns='http://www.w3.org/2000/svg', hilo=d.createElementNS(ns,'svg'), camino=d.createElementNS(ns,'path');
hilo.setAttribute('class','hilo'); hilo.setAttribute('aria-hidden','true'); hilo.appendChild(camino);
var capa=d.createElement('li'); capa.setAttribute('role','presentation'); capa.style.display='contents'; capa.appendChild(hilo); hilera.appendChild(capa);
function traza(){
  if(chico.matches)return;
  var o=hilera.getBoundingClientRect(), r=$$('.telefono i',hilera).map(function(e){return e.getBoundingClientRect()}), s='';
  for(var i=0;i<2;i++){
    var a=r[i],b=r[i+1],x1=a.right-o.left+3,y1=a.top+a.height/2-o.top,x2=b.left-o.left-3,y2=b.top+b.height/2-o.top,m=(x1+x2)/2;
    s+='M'+x1+' '+y1+'C'+m+' '+y1+' '+m+' '+y2+' '+x2+' '+y2;
  }
  camino.setAttribute('d',s);
}
function sigueHilo(){var t0=performance.now();(function f(){traza();if(performance.now()-t0<800)requestAnimationFrame(f)})()}
addEventListener('resize',traza); addEventListener('load',traza);
if('ResizeObserver' in window)new ResizeObserver(traza).observe(hilera);
lis.forEach(function(l){$('button',l).setAttribute('aria-pressed',l.classList.contains('activa'))}); if(chico.matches)frente(lis[0]); traza();

/* ---------- Nova: marcas las cuatro esquinas y aparece la captura con las hectáreas ----------
   Las esquinas son las de la captura real; no se calcula nada aquí. */
var mesa=$('.mesa'), capas=$('.capas',mesa), base=$('.base',mesa), rutas=$$('.ruta button'), guia=$('#guia'), aviso=$('#aviso');
var PX=[[441,901],[763,875],[763,1256],[520,1256]], marcadas=[], paso=0, hecha=false;
var TOCA='Toca las cuatro esquinas en el teléfono: Nova mide las hectáreas.';
function foto(src,alt){var i=new Image();i.decoding='async';i.src='assets/'+src;i.alt=alt;i.width=800;i.height=1738;capas.appendChild(i);return i}
var pantallas=null;
function arma(){
  if(pantallas)return;
  pantallas=[foto('nova-mapa.webp','Pantalla Área de trabajo de Nova, sin parcela: Toca el mapa para marcar la primera esquina'),
    foto('nova-solicitud.webp','Pantalla Detalles de la fumigación, paso 2 de 4: tasa de aplicación para 5.83 hectáreas y productos'),
    foto('nova-mensajes.webp','Pantalla Mensajes del servicio: el productor explica por dónde entrar y el piloto de ejemplo confirma')];
  var s=d.createElementNS(ns,'svg'); s.setAttribute('viewBox','0 0 800 1738'); s.setAttribute('aria-hidden','true');
  s.innerHTML='<polygon class="guia" points="'+PX.join(' ')+'"/><polyline class="trazo"/>'; capas.appendChild(s);
  PX.forEach(function(p,i){
    var b=d.createElement('button'); b.type='button'; b.className='esquina';
    b.style.left=2.4+p[0]/800*95.2+'%'; b.style.top=(p[1]/1738*97.8+1.1)+'%';
    b.addEventListener('click',function(){marca(i)}); capas.appendChild(b);
  });
  var c=d.createElement('button'); c.type='button'; c.className='sigue'; c.setAttribute('aria-label','Continuar a la solicitud'); c.addEventListener('click',function(){ve(1);rutas[1].focus({preventScroll:true})}); capas.appendChild(c);
  pinta();
}
function marca(i){
  var k=marcadas.indexOf(i); if(k<0)marcadas.push(i); else marcadas.splice(k,1);
  if(marcadas.length===4){hecha=true; aviso.textContent='Parcela cerrada: 5.83 hectáreas.'; pinta(); $('.sigue',capas).focus({preventScroll:true}); return}
  pinta();
}
function pinta(){
  var es=$$('.esquina',capas), abierto=paso===0&&!hecha, falta=[0,1,2,3].filter(function(i){return marcadas.indexOf(i)<0})[0];
  pantallas[0].classList.toggle('ve',abierto); pantallas[1].classList.toggle('ve',paso===1); pantallas[2].classList.toggle('ve',paso===2);
  pantallas.forEach(function(p){p.setAttribute('aria-hidden',!p.classList.contains('ve'))}); base.setAttribute('aria-hidden',!(paso===0&&hecha));
  $('svg',capas).style.opacity=abierto?1:0;
  $('.trazo',capas).setAttribute('points',marcadas.slice().sort().map(function(i){return PX[i]}).join(' '));
  es.forEach(function(b,i){var ya=marcadas.indexOf(i)>=0; b.hidden=!abierto; b.classList.toggle('ya',ya); b.classList.toggle('toca',i===falta); b.setAttribute('aria-pressed',ya); b.setAttribute('aria-label','Esquina '+(i+1)+' de 4')});
  $('.sigue',capas).hidden=!(paso===0&&hecha);
  rutas.forEach(function(r,i){r.setAttribute('aria-pressed',i===paso)});
  guia.textContent=hecha?'5.83 hectáreas. Toca aquí para marcarla otra vez.':marcadas.length?'Van '+marcadas.length+' de 4 esquinas.':TOCA;
}
function ve(n){ if(n===0&&paso===0&&hecha){hecha=false;marcadas=[]} paso=n; arma(); pinta() }
rutas.forEach(function(r){r.addEventListener('click',function(){ve(+r.dataset.ir)})});
if('IntersectionObserver' in window){var io2=new IntersectionObserver(function(e){if(e[0].isIntersecting){arma();io2.disconnect()}},{rootMargin:'900px'});io2.observe(mesa)}else arma();

/* ---------- videos: se mueven solo mientras se ven; con menos movimiento o ahorro de datos queda la portada fija ---------- */
var clips=$$('.tiras video'), ahorra=navigator.connection&&navigator.connection.saveData;
if('IntersectionObserver' in window&&!ahorra){
  var io3=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting&&!calma.matches){var p=e.target.play();if(p)p.catch(function(){})}else e.target.pause();
  })},{threshold:.35});
  clips.forEach(function(v){v.muted=true;io3.observe(v)});
  calma.addEventListener('change',function(){if(calma.matches)clips.forEach(function(v){v.pause()})});
}

/* ---------- casos: en celular las decisiones quedan plegadas; en pantallas grandes, abiertas y fijas ---------- */
var angosta=matchMedia('(max-width:760px)');
function pliega(){$$('.caso details').forEach(function(x){x.open=!angosta.matches;var s=$('summary',x);if(angosta.matches)s.removeAttribute('tabindex');else s.tabIndex=-1})}
pliega(); angosta.addEventListener('change',pliega);

/* ---------- portada: los teléfonos se inclinan apenas hacia el ratón ---------- */
var par=$('.par');
if(matchMedia('(hover:hover)').matches)$('.portada').addEventListener('pointermove',function(e){
  if(calma.matches)return; par.style.setProperty('--ry',((e.clientX/innerWidth-.6)*9).toFixed(2)+'deg'); par.style.setProperty('--rx',((.5-e.clientY/innerHeight)*5).toFixed(2)+'deg');
});

/* ---------- correo ---------- */
var forma=$('#forma'), enviar=$('#enviar'), copiar=$('#copiar'), DIR='relias@reliasdomi.com';
function mensaje(){
  var t=['Hola, Rubén:'], u=$('#empresa').value.trim(), m=$('#mensaje').value.trim();
  if(u)t.push('','Empresa o proyecto: '+u); if(m)t.push('',m); return t.join('\n');
}
function arreglaCorreo(){enviar.href='mailto:'+DIR+'?subject='+encodeURIComponent('Para Rubén Elías'+($('#empresa').value.trim()?' · '+$('#empresa').value.trim():''))+'&body='+encodeURIComponent(mensaje().replace(/\n/g,'\r\n'))}
forma.addEventListener('input',arreglaCorreo); forma.addEventListener('submit',function(e){e.preventDefault()}); arreglaCorreo();
copiar.addEventListener('click',function(){
  var t='Para: '+DIR+'\n\n'+mensaje(), fin=function(ok){copiar.textContent=ok?'Copiado':'No se pudo copiar';aviso.textContent=ok?'Mensaje copiado.':'No se pudo copiar. Escribe a '+DIR;setTimeout(function(){copiar.textContent='Copiar mensaje'},2400)};
  var viejo=function(){var a=d.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity=0;d.body.appendChild(a);a.select();var ok=false;try{ok=d.execCommand('copy')}catch(e){}a.remove();copiar.focus();fin(ok)};
  if(navigator.clipboard&&isSecureContext)navigator.clipboard.writeText(t).then(function(){fin(true)},viejo);else viejo();
});
})();
