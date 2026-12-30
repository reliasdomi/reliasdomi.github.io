/* Una sola página, tres entradas: /videos/?para=campo | apps | agencias. Sin parámetro queda la general. */
(function(){
'use strict';
var V={
  campo:{t:'Lo que explicas en el mostrador, en un video.',b:'Tu cliente lo ve en WhatsApp y llega sabiendo qué necesita. Estudio Ingeniería en Irrigación en Chapingo: entiendo lo técnico y tú revisas los datos antes de publicar.',o:['reels','ranchup','nova','humor','aguacate'],a:'Idea de video para nuestra empresa'},
  apps:{t:'Que entiendan tu app antes de descargarla.',b:'Un video corto con tus pantallas reales y una sola idea clara. También programo apps, así que entiendo lo que hiciste.',o:['ranchup','nova','reels','humor','aguacate'],a:'Video para nuestra app'},
  agencias:{t:'Tú vendes la campaña. Yo hago el video.',b:'Animación y edición para los clientes de tu agencia. Entrego con tu marca, en horizontal y vertical.',o:['ranchup','nova','reels','humor','aguacate'],h:'¿Tienes un video atorado?',i:'Mándame el brief y te contesto con precio y fecha de entrega.',a:'Video para un cliente de la agencia'}
};
var d=document,k=new URLSearchParams(location.search).get('para');
if(k&&Object.prototype.hasOwnProperty.call(V,k)){
  var v=V[k],p=d.getElementById('piezas');
  d.getElementById('titulo').textContent=v.t; d.getElementById('bajada').textContent=v.b;
  if(v.h)d.getElementById('t-contacto').textContent=v.h; if(v.i)d.getElementById('invita').textContent=v.i;
  d.getElementById('escribir').href='mailto:relias@reliasdomi.com?subject='+encodeURIComponent(v.a);
  v.o.forEach(function(id){p.appendChild(p.querySelector('[data-id="'+id+'"]'))});
}
/* solo suena un video a la vez */
var vs=[].slice.call(d.querySelectorAll('video'));
vs.forEach(function(x){x.addEventListener('play',function(){vs.forEach(function(y){if(y!==x)y.pause()})})});
})();
