(function(){
var viejo=customer;
var E=encodeURIComponent;
function titulo(s){return String(s||'').split('-').map(function(p){return p.charAt(0).toUpperCase()+p.slice(1)}).join(' ')}
function seguro(u){return String(u||'').trim().replace(/^http:\/\//i,'https://')}
function fecha(f){if(!f)return '';var d=new Date(f);return isNaN(d)?'':d.toLocaleDateString('es-CO',{day:'numeric',month:'long',year:'numeric'})}

customer=async function(h){
 var p=h.split('/').filter(Boolean);
 if(p.length!=3||p[0].length!=2)return viejo(h);
 scr('<div class="brand">UNO</div><p style="margin:auto;text-align:center">Cargando…</p>',1);
 var a=[];
 try{
  var r=await T(sb('lugares?pais=ilike.'+E(p[0])+'&ciudad=ilike.'+E(p[1])+'&slug=eq.'+E(p[2])+'&estado=in.(verificado_fuentes,reclamado)&prueba=eq.false&select=*'));
  if(r.ok)a=await r.json();
 }catch(e){}
 if(location.hash.slice(1)!==h)return;
 if(!a.length)return viejo(p[2]);
 mostrar(a[0]);
};

function mostrar(l){
 var redes=l.redes||{},val={},ciudad=titulo(l.ciudad);
 ['wa','fb','ig','tt','yt'].forEach(function(k){if(redes[k])val[k]=seguro(redes[k])});
 if(l.lat!=null&&l.lng!=null)val.map=l.lat+','+l.lng;
 else if(l.direccion)val.map=l.direccion+', '+ciudad;
 if(l.web)val.ls=[{n:'Sitio web',u:seguro(l.web)}];
 val.ciudad=l.direccion?l.direccion+' · '+ciudad:ciudad;
 var d={name:l.nombre,cat:l.categoria,logo:'',val:val};
 scr(ficha(d,DEF));

 var tel=(l.telefonos||[])[0];
 if(tel&&!val.wa){
  var g=document.querySelector('.gt');
  if(!g){g=document.createElement('div');g.className='gt';document.querySelector('.uf').before(g)}
  g.insertAdjacentHTML('afterbegin','<a class="tg" href="tel:'+esc(String(tel).replace(/[^\d+]/g,''))+'">'+PHONE+'<span>Llamar</span></a>');
 }

 var dueno=l.estado=='reclamado';
 var t=dueno?'Confirmada por su dueño':'Verificada con fuentes';
 var x=dueno?'El dueño revisó y confirmó estos datos':'Estos datos coinciden en al menos 2 fuentes. El dueño aún no los ha confirmado';
 var f=fecha(l.verificado_en);
 var icono=dueno?CHK:CHK.replace('#1fb85a','#5b7a99');
 var ck=document.getElementById('ck');
 ck.innerHTML=icono;
 ck.setAttribute('aria-label',t);
 ck.onclick=function(){
  bsheet('<div class="sbt">'+icono+'<span>'+t+'</span></div><p>'+x+(f?'. Fecha: '+esc(f):'')+'.</p><button class="cta" id="okc">Entendido</button>',function(o){o.querySelector('#okc').onclick=function(){o.remove()}});
 };
 document.getElementById('sh').onclick=function(){shareLink(location.href,l.nombre)};
 document.getElementById('uf').onclick=function(){
  bsheet('<div class="sbt"><span>UNO</span></div><p>Tu negocio en un solo lugar.</p><a class="cta" style="text-decoration:none" href="'+esc(location.origin+location.pathname)+'">Crear mi página</a>');
 };
}
})();
