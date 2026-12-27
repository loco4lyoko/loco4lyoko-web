(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
var clamp=function(v,a,b){return Math.min(b,Math.max(a,v))};
var D=window.LOCO||{langs:[],socials:[]};
var LANG='es';
try{LANG=localStorage.getItem('ll_lang')||''}catch(e){}
if(!/^(es|en|fr)$/.test(LANG)){var nl=(navigator.language||'es').slice(0,2);LANG=/^(en|fr)$/.test(nl)?nl:'es'}
function t(k){var S=window.SS;return (S[LANG]&&S[LANG][k]!=null)?S[LANG][k]:S.es[k]}
var ORIG={};

/* ---------- iconos ---------- */
var IC={
 inicio:'<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/></svg>',
 noticias:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h10M7 17h6"/></svg>',
 proyectos:'<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
 descargas:'<svg viewBox="0 0 24 24"><path d="M12 3v12m0 0l-5-5m5 5l5-5M4 21h16"/></svg>',
 juguetes:'<svg viewBox="0 0 24 24"><circle cx="12" cy="6" r="3"/><path d="M6 21v-6a6 6 0 0 1 12 0v6M9 21v-4M15 21v-4"/></svg>',
 stunning:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M12 3v5.5M12 15.5V21M3 12h5.5M15.5 12H21"/></svg>',
 network:'<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M12 7.5v4M12 11.5l-5.5 4.5M12 11.5l5.5 4.5"/></svg>',
 sugerencias:'<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/></svg>',
 more:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/></svg>',
 videos:'<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/></svg>',
 galeria:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>',
 contacto:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>'
};
var SI={
 x:'<svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
 reddit:'<svg viewBox="0 0 24 24"><ellipse cx="12" cy="14.2" rx="8" ry="5.8"/><circle cx="4.6" cy="11.4" r="2.2"/><circle cx="19.4" cy="11.4" r="2.2"/><circle cx="16.2" cy="3.9" r="1.7"/><path d="M12 8.6l1.2-4.6 3 .7" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="9" cy="13.4" r="1.4" fill="#041020"/><circle cx="15" cy="13.4" r="1.4" fill="#041020"/><path d="M9 16.6q3 1.9 6 0" fill="none" stroke="#041020" stroke-width="1.3" stroke-linecap="round"/></svg>',
 youtube:'<svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6z"/></svg>',
 tiktok:'<svg viewBox="0 0 24 24"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9a7.4 7.4 0 0 0 4.3 1.4V7.3a4.3 4.3 0 0 1-3.2-1.5z"/></svg>'
};
var BC={x:'#e8f6ff',reddit:'#ff5a1f',youtube:'#ff3b4e',tiktok:'#25f4ee'};
var NAV=['inicio','noticias','proyectos','juguetes','videos','stunning','galeria','network','sugerencias','descargas','contacto'];
var BNAV=['inicio','noticias','juguetes','videos'];
var BADGE='<span class="bdg"><img src="img/xana.webp" alt=""></span>';

/* ---------- panel lateral + barra móvil ---------- */
var snowOn=true;
function langBtns(){return ['es','en','fr'].map(function(l){return '<button type="button" class="lb'+(l===LANG?' on':'')+'" data-lang="'+l+'" aria-label="'+l.toUpperCase()+'">'+l.toUpperCase()+'</button>'}).join('')}
function buildSide(){
  var h='<div class="hud logo-box"><a href="#inicio"><img src="img/logo_g.webp" alt="Loco Lyoko 4"></a></div>';
  h+='<div class="hud"><div class="tag2">'+BADGE+t('menu')+'</div><div class="ni-list">';
  NAV.forEach(function(n){h+='<a class="ni" data-r="'+n+'" href="#'+n+'">'+IC[n]+'<span>'+t('n_'+n)+'</span><i></i></a>'});
  h+='</div></div>';
  h+='<div class="hud"><div class="tag2">'+BADGE+t('lang')+'</div><div class="langsel">'+langBtns()+'</div></div>';
  h+='<div class="hud"><div class="tag2">'+BADGE+t('follow')+'</div><div class="soc-mini">';
  D.socials.forEach(function(s){h+='<a class="sm" style="--bc:'+BC[s.id]+'" href="'+s.url+'" target="_blank" rel="noopener" title="'+s.name+' · '+s.handle+'" aria-label="'+s.name+'">'+SI[s.id]+'</a>'});
  h+='</div><a class="mail-mini" href="#contacto">'+IC.contacto+'<span>'+D.email+'</span></a></div>';
  h+=playerHTML();
  h+='<div class="side-foot"><span>'+t('xmas')+'</span><button type="button" id="snowBtn">'+t(snowOn?'snow1':'snow0')+'</button></div>';
  $('#side').innerHTML=h;
  var b='';BNAV.forEach(function(n){b+='<a data-r="'+n+'" href="#'+n+'">'+IC[n]+'<span>'+t('n_'+n)+'</span></a>'});
  b+='<a href="#" id="moreBtn">'+IC.more+'<span>'+t('n_more')+'</span></a>';
  $('#bottomnav').innerHTML=b;
  var m='<div class="msbox hud"><div class="tag2">'+BADGE+t('menu')+'</div><div class="msgrid">';
  NAV.forEach(function(n){m+='<a class="ni" data-r="'+n+'" href="#'+n+'">'+IC[n]+'<span>'+t('n_'+n)+'</span></a>'});
  m+='</div><div class="langsel">'+langBtns()+'</div>'+playerHTML()+'</div>';
  $('#moreSheet').innerHTML=m;
  syncPlayer();
  $('#langFloat').innerHTML=langBtns();
}
document.addEventListener('click',function(e){
  var lb=e.target.closest('[data-lang]');if(lb){setLang(lb.dataset.lang);return}
  if(e.target.closest('#snowBtn')){snowOn=!snowOn;$('#snow').style.display=snowOn?'':'none';$('#snowBtn').textContent=t(snowOn?'snow1':'snow0')}
});

/* ---------- nieve + símbolos Lyoko ---------- */
(function(){
  var s=$('#snow'),ch=['❄','❅','❆'],n=reduce?18:70,f=0,k=0,SZ=[16,26,40];
  for(var i=0;i<n;i++){
    var e=document.createElement('i');
    if(i%5===2){var h=SZ[k++%3]*(0.85+Math.random()*.3);e.className='ly';e.style.width=(h*.62)+'px';e.style.height=h+'px';e.style.opacity=.75+Math.random()*.25}
    else{e.textContent=ch[f++%3];e.style.fontSize=(9+Math.random()*17)+'px';e.style.opacity=.55+Math.random()*.4}
    e.style.left=(Math.random()*104-2)+'%';
    e.style.setProperty('--sw',(Math.random()*120-30)+'px');
    e.style.animationDuration=(10+Math.random()*16)+'s';
    e.style.animationDelay=(-Math.random()*26)+'s';
    s.appendChild(e);
  }
})();

/* ---------- contenido dinámico (se reconstruye al cambiar de idioma) ---------- */
function newsCard(n,first){
  return '<a class="hud ncard'+(first?' first':'')+' rv" href="#'+n.id+'"><div class="im" style="--bgi:url(img/'+n.img+'.webp)">'+(n.badge?'<div class="badge"><div>'+n.badge+'</div></div>':'')+(n.logo?'<img class="ilogo" src="img/'+n.logo+'.webp" alt="" draggable="false">':'')+'</div><div class="nb"><small>'+n.tag+' · '+n.date+'</small><h3>'+n.title+'</h3><p>'+n.text+'</p><span class="go">'+n.go+'</span></div></a>';
}
function socCard(s){return '<a class="hud soc rv" style="--bc:'+BC[s.id]+'" href="'+s.url+'" target="_blank" rel="noopener"><div class="tag2">'+BADGE+s.name.toUpperCase()+'</div><div class="ic">'+SI[s.id]+'</div><h4>'+s.name+'</h4><span class="hd">'+s.handle+'</span><span class="go">'+t('seguir')+'</span></a>'}
var ICO=['krabe','frelion','megatank','manta','kankrelat','blok','rekin','kongre','volk','abanico','katana','espadon','torre1','torre2','skid','esfera','ulrichboss'];
function buildDyn(){
  var NEWS=[
   {id:'fox-v2',date:t('d2'),tag:t('tag3'),title:t('t3'),text:t('x3'),img:'desert',logo:'fox_logo',badge:t('b3'),go:t('g3')},
   {id:'fox-17',date:t('d1'),tag:t('tag1'),title:t('t1'),text:t('x1'),img:'desert',logo:'fox_logo',badge:t('b1'),go:t('g1')},
   {id:'proyectos',date:t('d1'),tag:t('tag2'),title:t('t2'),text:t('x2'),img:'vr',go:t('g2')}
  ];
  $('#newsList').innerHTML=NEWS.map(function(n,i){return newsCard(n,i===0)}).join('');
  $('#homeNews').innerHTML='<div class="news">'+newsCard(NEWS[0],true)+'</div>';
  $('#socHome').innerHTML=D.socials.map(socCard).join('');
  $('#socPage').innerHTML=D.socials.map(socCard).join('');
  $('#mailAddr').textContent=D.email;$('#mailLink').href='mailto:'+D.email;$('#mailCopy').textContent=t('copy');
  var h='',T=t('tape');for(var r=0;r<4;r++)T.forEach(function(x){h+='<span>'+x+'</span>'});
  $('#tape').innerHTML=h;
  /* tarjetas de idioma */
  var g='',li=LANG==='en'?1:LANG==='fr'?2:0;
  D.langs.forEach(function(l,i){
    var fn=l.code+'_CodeLyokoFallOfXana.nds',has=!!l.url,nm=(window.LN&&LN[l.code])?LN[l.code]:[l.name,l.name,l.name];
    g+='<div class="lang cut" data-k="'+(l.code+' '+nm.join(' ')+' '+l.native).toLowerCase()+'">'
      +'<img class="ico" src="img/'+ICO[i%ICO.length]+'.webp" alt="" loading="lazy">'
      +'<div class="code'+(l.code.length>2?' l':'')+'">'+l.code+'</div>'
      +'<h4>'+nm[li]+'</h4><div class="nat" dir="auto">'+l.native+'</div><div class="fn">'+fn+'</div>'
      +'<a class="btn" '+(has?'href="'+l.url+'" target="_blank" rel="noopener"':'href="#descargas" aria-disabled="true"')+'>'+(has?t('dl'):t('soon'))+'</a></div>';
  });
  $('#langs').innerHTML=g;
  var pb=$('#packbtn');if(D.pack){pb.href=D.pack}else{pb.setAttribute('aria-disabled','true');pb.href='#descargas';pb.textContent=t('packsoon')}
  $('#q').placeholder=t('ph');
  renderVideos();renderSW();renderToys();renderNetwork();renderSug();renderGal();
}

/* ---------- carruseles de renders + lightbox ---------- */
(function(){
  var A=['yumi1','ulrich1','odd1','aelita3','william1','yumi3','ulrich2','odd2','aelitaboss','william3','jeremy','aelita4','yumi2','grupo1','ulrichboss','grupo3','yumi4','grupo4','william2','yumi5'];
  var B=['krabe','frelion','megatank','manta','kankrelat','blok','rekin','kongre','volk','abanico','katana','espadon','torre1','torre2','skid','esfera','xana'];
  function fill(id,L){var h='';L.concat(L).forEach(function(n){h+='<img loading="lazy" src="img/'+n+'.webp" alt="" draggable="false">'});$(id).innerHTML=h}
  var lb=$('#lb'),li=$('img',lb);
  document.addEventListener('click',function(e){
    var im=e.target.closest('.shots img,.ct img,.ph img');
    if(im){li.src=im.src;lb.classList.add('on');return}
    if(e.target.closest('#lb'))lb.classList.remove('on');
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')});
  var ct=$('#ct');
  $('#cl').addEventListener('click',function(){ct.scrollBy({left:-ct.clientWidth*.7,behavior:'smooth'})});
  $('#cr').addEventListener('click',function(){ct.scrollBy({left:ct.clientWidth*.7,behavior:'smooth'})});
})();

/* ---------- correo, tabs, búsqueda ---------- */
(function(){
  $('#mailCopy').addEventListener('click',function(){
    var b=this;
    try{navigator.clipboard.writeText(D.email).then(function(){b.textContent=t('copied');setTimeout(function(){b.textContent=t('copy')},1800)},function(){b.textContent=t('sel')})}catch(e){b.textContent=t('sel')}
  });
  $$('#tabs button').forEach(function(b){b.addEventListener('click',function(){
    $$('#tabs button').forEach(function(x){x.classList.toggle('on',x===b)});
    $$('.tabp').forEach(function(p){p.classList.toggle('on',p.id==='t-'+b.dataset.t)});
  })});
  var q=$('#q'),norm=function(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')};
  q.addEventListener('input',function(){
    var v=norm(q.value.trim()),c=0;
    $$('.lang').forEach(function(el){var ok=!v||norm(el.dataset.k).indexOf(v)>-1;el.classList.toggle('hide',!ok);if(ok)c++});
    $('#empty').style.display=c?'none':'block';
  });
})();

/* ---------- aparecer al hacer scroll ---------- */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px -6% 0px'});
function watch(root){$$('.rv:not(.in)',root).forEach(function(el,i){el.style.transitionDelay=(i%3)*90+'ms';io.observe(el)})}


/* ---------- tarjetas de video ---------- */
function vcard(x){
  return '<a class="hud vcard rv" href="https://www.youtube.com/watch?v='+x.id+'" target="_blank" rel="noopener">'
   +'<div class="vth" style="--bgi:url(img/yt_'+x.id+'.webp)">'+PLAYI+'<span class="vdur">'+x.dur+'</span></div>'
   +'<div class="vb"><h3>'+x.title+'</h3><span class="go">'+t('watch')+'</span></div></a>';
}
var PLAYI='<svg class="vplay" viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(-45 50 50)"><g fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round"><circle cx="50" cy="50" r="29"/><rect x="43" y="4" width="14" height="26"/><rect x="43" y="4" width="14" height="26" transform="rotate(148 50 50)"/><rect x="43" y="4" width="14" height="26" transform="rotate(178 50 50)"/><rect x="43" y="4" width="14" height="26" transform="rotate(208 50 50)"/></g><g fill="#e5384f" stroke-linejoin="round"><circle cx="50" cy="50" r="29"/><rect x="43" y="4" width="14" height="26"/><rect x="43" y="4" width="14" height="26" transform="rotate(148 50 50)"/><rect x="43" y="4" width="14" height="26" transform="rotate(178 50 50)"/><rect x="43" y="4" width="14" height="26" transform="rotate(208 50 50)"/></g><polygon points="43,36 43,64 68,50" fill="#fff" transform="rotate(45 50 50)"/></g></svg>';
function renderVideos(){$('#vgrid').innerHTML=(D.videos||[]).filter(function(x){return !x.sw}).map(vcard).join('')}
var TBG={mount:'g_mount_46',ice:'g_ice_44',lava:'g_lava_99',s5:'g_s5_55',desert:'desert',forest:'forest'};
function renderSW(){
  $('#swHead').innerHTML='<div class="kick">'+t('sw_k')+'</div><h2>'+t('sw_h')+'</h2><p>'+t('sw_p')+'</p>';
  var h=(D.videos||[]).filter(function(x){return x.sw}).map(vcard).join('');
  (D.swSoon||[]).forEach(function(k){
    h+='<div class="hud vcard soon rv"><div class="vth" style="--bgi:url(img/'+TBG[k]+'.webp)"><span class="soonb">'+t('toy_soon')+'</span></div>'
      +'<div class="vb"><h3>'+t('exp')+' · '+t('ter_'+k)+'</h3><span class="go dim">'+t('toy_soon')+'</span></div></div>';
  });
  $('#swGrid').innerHTML=h;
}

/* ---------- juguetes ---------- */
function radar(vals,soon){
  var K=['art','pin','rar','acc','ori'],cx=150,cy=140,R=100,pts=[],g='';
  function P(i,r){var a=-Math.PI/2+i*2*Math.PI/5;return [cx+Math.cos(a)*r,cy+Math.sin(a)*r]}
  for(var l=1;l<=5;l++){var q=[];for(var i=0;i<5;i++){q.push(P(i,R*l/5).join(','))}g+='<polygon points="'+q.join(' ')+'" class="rg"/>'}
  for(i=0;i<5;i++){var e=P(i,R);g+='<line x1="'+cx+'" y1="'+cy+'" x2="'+e[0]+'" y2="'+e[1]+'" class="rg"/>';var lb=P(i,R+22);g+='<text x="'+lb[0]+'" y="'+lb[1]+'" class="rt" text-anchor="middle">'+t('st_'+K[i])+'</text>'}
  if(vals){for(i=0;i<5;i++)pts.push(P(i,R*Math.min(10,vals[K[i]]||0)/10).join(','));g+='<polygon points="'+pts.join(' ')+'" class="rv2"/>'}
  return '<svg viewBox="0 0 300 290" class="radar'+(soon?' soonr':'')+'">'+g+'</svg>';
}
function renderToys(){
  $('#toyHead').innerHTML='<div class="kick">'+t('toy_k')+'</div><h2>'+t('toy_h')+'</h2><p>'+t('toy_p')+'</p>';
  $('#toyGrid').innerHTML=(D.toys||[]).map(function(x){
    return '<a class="hud toyc rv" href="#toy-'+x.id+'"><div class="tag2">'+BADGE+x.name.toUpperCase()+'</div><div class="tav"><img src="img/'+x.img+'.webp" alt="" draggable="false"></div><span class="go">'+t('toy_open')+'</span></a>';
  }).join('');
}
function renderToy(id){
  var x=(D.toys||[]).filter(function(q){return q.id===id})[0];
  if(!x){location.hash='juguetes';return}
  var E=(D.toyEntries||{})[id]||{},tbd='<i class="tbd">'+t('toy_tbd')+'</i>';
  var photos='';for(var i=0;i<3;i++){var p=(E.photos||[])[i];photos+='<figure class="ph'+(p?'':' empty')+'">'+(p?'<img src="'+p+'" alt="" draggable="false">':'<span>'+t('toy_photo')+' '+(i+1)+'</span>')+'</figure>'}
  var body=(E.body&&E.body.length)?E.body.map(function(p){return '<p>'+p+'</p>'}).join(''):'<p class="tbd">'+t('toy_bodyp')+'</p>';
  var st=E.stats,K=['art','pin','rar','acc','ori'];
  var bars=K.map(function(k){var v=st?st[k]:null;return '<div class="sb"><span>'+t('st_'+k)+'</span><div class="bar2"><i style="width:'+(v?v*10:0)+'%"></i></div><b>'+(v?v+'/10':'–/10')+'</b></div>'}).join('');
  $('#toyEntry').innerHTML='<a class="back" href="#juguetes">'+t('toy_back')+'</a>'
   +'<div class="meta"><b>'+t('toy_meta')+'</b></div>'
   +'<div class="toyhead"><div class="tav big"><img src="img/'+x.img+'.webp" alt="" draggable="false"></div><div><h2 class="title">'+x.name+'</h2><p class="dek">'+(E.line||t('toy_line'))+'</p></div></div>'
   +'<div class="hud toyinfo"><div class="tag2">'+BADGE+t('toy_info')+'</div><div class="ig">'
   +'<div><small>'+t('toy_year')+'</small><b>'+(E.year||tbd)+'</b></div><div><small>'+t('toy_countries')+'</small><b>'+(E.countries||tbd)+'</b></div><div><small>'+t('toy_acc')+'</small><b>'+(E.accessories||tbd)+'</b></div></div></div>'
   +'<h3 class="h3">'+t('toy_body')+'</h3><div class="toybody">'+body+'</div><div class="photos">'+photos+'</div>'
   +'<h3 class="h3">'+t('toy_stats')+'</h3><div class="hud statbox"><div class="tag2">'+BADGE+t('toy_stats')+'</div><div class="sg">'+radar(st,!st)+'<div class="sbars">'+bars+'<p class="snote">'+t('toy_note')+'</p></div>'+(st?'':'<div class="soonov"><span>'+t('toy_soon')+'</span></div>')+'</div></div>';
}

/* ---------- lyoko network ---------- */
function renderNetwork(){
  $('#nwHead').innerHTML='<div class="kick">'+t('nw_k')+'</div><h2>'+t('nw_h')+'</h2><p>'+t('nw_p')+'</p>';
  var h=(D.network||[]).map(function(n){
    var logo=n.logo?'<img src="img/'+n.logo+'.webp" alt="" draggable="false">':'<span class="lg0">'+n.name.charAt(0)+'</span>';
    return '<a class="hud nwc rv'+(n.partner?' star':'')+'" href="'+n.url+'" target="_blank" rel="noopener"><div class="tag2">'+BADGE+(n.partner?t('nw_partner'):t(n.type==='x'?'nw_x':'nw_web'))+'</div>'
     +'<div class="lg">'+logo+'</div><h4>'+n.name+'</h4><span class="hd">'+n.handle+'</span>'+(n.partner?'<p>'+t('nw_big')+'</p>':'')+'<span class="go">'+t('nw_visit')+'</span></a>';
  }).join('');
  h+='<a class="hud nwc slot rv" href="mailto:'+D.email+'?subject='+encodeURIComponent(t('nw_subj'))+'&body='+encodeURIComponent(t('nw_body'))+'"><div class="tag2">'+BADGE+'+</div><div class="lg"><span class="lg0">+</span></div><h4>'+t('nw_slot')+'</h4></a>';
  $('#nwGrid').innerHTML=h;
  $('#nwJoin').innerHTML='<div class="hud mailbox rv"><div class="tag2">'+BADGE+t('nw_jh')+'</div><div class="mb"><p class="jp">'+t('nw_jp')+'</p><a class="btn" href="mailto:'+D.email+'?subject='+encodeURIComponent(t('nw_subj'))+'&body='+encodeURIComponent(t('nw_body'))+'">'+t('nw_jb')+'</a></div></div>';
}

/* ---------- sugerencias ---------- */
var sgType=1;
function sgText(){
  var nm=($('#sgName')||{}).value||'',m=($('#sgMsg')||{}).value||'';
  return {subj:'[Loco Lyoko 4] '+t('sg_c'+sgType),body:t('sg_c'+sgType)+'\n'+(nm?nm+'\n':'')+'\n'+m,msg:m.trim()};
}
function renderSug(){
  var on=$('#sgMsg'),keepM=on?on.value:'',keepN=$('#sgName')?$('#sgName').value:'';
  $('#sgHead').innerHTML='<div class="kick">'+t('sg_k')+'</div><h2>'+t('sg_h')+'</h2><p>'+t('sg_p')+'</p>';
  var c='';for(var i=1;i<=5;i++)c+='<button type="button" class="chipb'+(i===sgType?' on':'')+'" data-sg="'+i+'">'+t('sg_c'+i)+'</button>';
  $('#sgBox').innerHTML='<div class="sgwrap"><div class="hud sgform rv"><div class="tag2">'+BADGE+t('sg_t')+'</div><div class="sgin"><div class="chips">'+c+'</div>'
   +'<input id="sgName" type="text" maxlength="60" placeholder="'+t('sg_name')+'" autocomplete="off"><textarea id="sgMsg" rows="7" maxlength="1500" placeholder="'+t('sg_msg')+'"></textarea>'
   +'<div class="sgact"><a class="btn" id="sgSend" href="#">'+t('sg_send')+'</a><button type="button" class="btn ghost" id="sgCopy">'+t('sg_copy')+'</button></div><p class="snote">'+t('sg_hint')+'</p></div></div>'
   +'<div class="sgside"><div class="sh"><h3 class="h3">'+t('sg_sh')+'</h3><p>'+t('sg_promo')+'</p></div><div class="socgrid sm2">'+D.socials.map(socCard).join('')+'</div></div></div>';
  $('#sgMsg').value=keepM;$('#sgName').value=keepN;
}
document.addEventListener('click',function(e){
  var c=e.target.closest('[data-sg]');if(c){sgType=+c.dataset.sg;$$('.chipb').forEach(function(b){b.classList.toggle('on',+b.dataset.sg===sgType)});return}
  if(e.target.closest('#sgSend')){e.preventDefault();var x=sgText();if(!x.msg){$('#sgSend').textContent=t('sg_empty');setTimeout(function(){$('#sgSend').textContent=t('sg_send')},1800);return}
    location.href='mailto:'+D.email+'?subject='+encodeURIComponent(x.subj)+'&body='+encodeURIComponent(x.body);return}
  if(e.target.closest('#sgCopy')){var y=sgText(),b=$('#sgCopy');if(!y.msg){b.textContent=t('sg_empty');setTimeout(function(){b.textContent=t('sg_copy')},1800);return}
    try{navigator.clipboard.writeText(y.body).then(function(){b.textContent=t('copied');setTimeout(function(){b.textContent=t('sg_copy')},1800)},function(){b.textContent=t('sel')})}catch(er){b.textContent=t('sel')}}
});

/* ---------- galería: proyector ---------- */
var gi=0,gTimer=null,gHover=false;
function renderGal(){
  var G=D.gallery||[];
  $('#galHead').innerHTML='<div class="kick">'+t('n_galeria')+'</div><h2>'+t('gal_h')+'</h2><p>'+t('gal_p')+'</p>';
  var im='',th='';G.forEach(function(g,i){im+='<img src="img/'+g[0]+'.webp" alt="" draggable="false" class="'+(i===gi?'on':'')+'" data-i="'+i+'">';th+='<button type="button" class="gth'+(i===gi?' on':'')+'" data-g="'+i+'" style="--bgi:url(img/'+g[0]+'.webp)" aria-label="'+(i+1)+'"></button>'});
  $('#galBox').innerHTML='<div class="hud proj2"><div class="tag2">'+BADGE+t('gal_tag')+'<span class="gcnt" id="gCnt"></span></div><div class="pstage" id="pstage">'+im
   +'<div class="pvig"></div><div class="pcap" id="gCap"></div><button type="button" class="pb l" data-gstep="-1" aria-label="'+t('gal_prev')+'">◀</button><button type="button" class="pb r" data-gstep="1" aria-label="'+t('gal_next')+'">▶</button><div class="pprog"><i id="gProg"></i></div></div><div class="gths">'+th+'</div></div>';
  gShow(gi);
}
function gShow(i){
  var G=D.gallery||[];if(!G.length)return;gi=(i+G.length)%G.length;
  $$('#pstage img').forEach(function(m,k){m.classList.toggle('on',k===gi)});
  $$('.gth').forEach(function(m,k){m.classList.toggle('on',k===gi)});
  var cap=$('#gCap');if(cap)cap.textContent=t('ter_'+G[gi][1]);
  var c=$('#gCnt');if(c)c.textContent=(gi+1)+' / '+G.length;
  var p=$('#gProg');if(p){p.style.transition='none';p.style.width='0';void p.offsetWidth;p.style.transition='width 4.6s linear';p.style.width='100%'}
}
document.addEventListener('click',function(e){
  var s=e.target.closest('[data-gstep]');if(s){gShow(gi+ +s.dataset.gstep);return}
  var g=e.target.closest('[data-g]');if(g){gShow(+g.dataset.g)}
});
document.addEventListener('mouseover',function(e){gHover=!!e.target.closest('#pstage')});
setInterval(function(){if(cur==='galeria'&&!gHover&&!document.hidden)gShow(gi+1)},4700);

/* ---------- reproductor ---------- */
var AUD=new Audio('audio/montagne.mp3');AUD.loop=true;AUD.preload='none';AUD.volume=.5;
function fmt(x){x=Math.floor(x||0);return Math.floor(x/60)+':'+('0'+x%60).slice(-2)}
function playerHTML(){
  return '<div class="hud player"><div class="tag2">'+BADGE+t('pl')+'</div><div class="pl"><div class="ptitle"><span>♪ '+t('trk')+'</span></div>'
   +'<div class="prow"><button type="button" class="pbtn" data-play aria-label="Play">▶</button><input type="range" class="pseek" min="0" max="1000" value="0" aria-label="Seek"><span class="ptime">0:00</span></div>'
   +'<div class="prow"><span class="vi">🔈</span><input type="range" class="pvol" min="0" max="100" value="'+Math.round(AUD.volume*100)+'" aria-label="Volume"></div></div></div>';
}
function syncPlayer(){
  var pl=!AUD.paused;
  $$('.pbtn').forEach(function(b){b.textContent=pl?'❚❚':'▶'});
  $$('.player').forEach(function(p){p.classList.toggle('playing',pl)});
  document.body.classList.toggle('musicon',pl);
  var d=AUD.duration||0,v=d?Math.round(AUD.currentTime/d*1000):0;
  $$('.pseek').forEach(function(r){if(!r.dataset.drag)r.value=v});
  $$('.ptime').forEach(function(x){x.textContent=fmt(AUD.currentTime)});
}
['timeupdate','play','pause','loadedmetadata'].forEach(function(ev){AUD.addEventListener(ev,syncPlayer)});
document.addEventListener('click',function(e){
  if(e.target.closest('[data-play]')){if(AUD.paused){AUD.preload='auto';var pr=AUD.play();if(pr&&pr.catch)pr.catch(function(){})}else AUD.pause();return}
  if(e.target.closest('#moreBtn')){e.preventDefault();$('#moreSheet').classList.toggle('on');return}
  if($('#moreSheet').classList.contains('on')&&(e.target.closest('#moreSheet a.ni')||!e.target.closest('.msbox')))$('#moreSheet').classList.remove('on');
});
document.addEventListener('input',function(e){
  if(e.target.classList.contains('pseek')){e.target.dataset.drag=1;if(AUD.duration)AUD.currentTime=e.target.value/1000*AUD.duration;clearTimeout(AUD._t);AUD._t=setTimeout(function(){delete e.target.dataset.drag},300)}
  if(e.target.classList.contains('pvol')){AUD.volume=e.target.value/100;$$('.pvol').forEach(function(r){r.value=e.target.value})}
});

/* ---------- protección (disuasoria) ---------- */
(function(){
  var ok=function(e){return e.target&&e.target.closest&&e.target.closest('input,textarea')};
  document.addEventListener('contextmenu',function(e){if(!ok(e))e.preventDefault()});
  document.addEventListener('dragstart',function(e){e.preventDefault()});
  document.addEventListener('selectstart',function(e){if(!ok(e))e.preventDefault()});
  ['copy','cut'].forEach(function(ev){document.addEventListener(ev,function(e){if(!ok(e)){e.preventDefault();try{e.clipboardData.setData('text/plain','')}catch(x){}}})});
  document.addEventListener('keydown',function(e){
    var k=(e.key||'').toLowerCase(),c=e.ctrlKey||e.metaKey;
    if(e.key==='F12'||(c&&e.shiftKey&&'ijc'.indexOf(k)>-1)||(c&&'suap'.indexOf(k)>-1&&!(ok(e)&&(k==='a')))){e.preventDefault()}
    if(c&&k==='c'&&!ok(e))e.preventDefault();
  });
})();

/* ---------- idioma ---------- */
function applyStatic(){
  $$('[data-i]').forEach(function(el){
    var k=el.dataset.i;if(ORIG[k]===undefined)ORIG[k]=el.innerHTML;
    var tr=LANG==='es'?ORIG[k]:(window.I18N[LANG]&&window.I18N[LANG][k]);
    el.innerHTML=(tr!=null?tr:ORIG[k]);
  });
  document.documentElement.lang=LANG;
}
function setLang(l){
  LANG=l;try{localStorage.setItem('ll_lang',l)}catch(e){}
  applyStatic();buildSide();buildDyn();
  $$('.sh,.rv').forEach(function(el){el.classList.add('in')});
  route(true);
}

/* ---------- rutas (vistas) ---------- */
var VIEWS=['inicio','noticias','fox-17','fox-v2','proyectos','juguetes','toy','videos','stunning','galeria','network','sugerencias','contacto'],cur='inicio';
function route(keep){
  var r=(location.hash||'#inicio').slice(1),anchor=null;
  if(r==='fox-ja-v2')r='fox-v2';
  if(r==='descargas'){r='fox-17';anchor='descargas'}
  var toyId=null;if(r.indexOf('toy-')===0){toyId=r.slice(4);r='toy'}
  if(VIEWS.indexOf(r)<0)r='inicio';
  cur=r;
  $$('.view').forEach(function(v){v.classList.toggle('on',v.dataset.view===r)});
  if(toyId)renderToy(toyId);
  var hl=r==='fox-v2'?'noticias':r==='fox-17'?(anchor?'descargas':'noticias'):r==='toy'?'juguetes':r;
  $$('[data-r]').forEach(function(a){a.classList.toggle('on',a.dataset.r===hl)});
  watch($('.view.on'));
  if(anchor){setTimeout(function(){var el=document.getElementById(anchor);if(el)el.scrollIntoView({block:'start'})},60)}
  else if(!keep)window.scrollTo(0,0);
  var tab=t({inicio:'ti',noticias:'tn','fox-17':'tf','fox-v2':'tf',proyectos:'tp',juguetes:'tj',toy:'tt',videos:'tv',stunning:'ts',galeria:'tg',network:'tnw',sugerencias:'tsu',contacto:'tc'}[r]);
  document.title=tab+' · Loco Lyoko 4';
}
window.addEventListener('hashchange',function(){route()});
document.addEventListener('click',function(e){
  var a=e.target.closest('a[href^="#"]');if(!a)return;
  var h=a.getAttribute('href');if(h==='#'||a.getAttribute('aria-disabled')==='true'){e.preventDefault();return}
  if(h===location.hash||(!location.hash&&h==='#inicio')){e.preventDefault();route()}
});

/* ---------- parallax + viaje horizontal ---------- */
(function(){
  var mx=0,my=0,tx=0,ty=0;
  var trip=$('#viaje'),track=$('#track'),prog=$('#prog'),dots=$$('#dots b'),sectors=$$('.sector'),pin=$('.pin'),topb=$('#topb');
  var stage=$$('.stage .fl');
  window.addEventListener('pointermove',function(e){tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2},{passive:true});
  function frame(){
    mx+=(tx-mx)*.07;my+=(ty-my)*.07;
    var sy=window.scrollY,vh=innerHeight;
    if(!reduce&&cur==='inicio'){
      stage.forEach(function(el){
        var d=parseFloat(el.dataset.d||0),s=parseFloat(el.dataset.s||0);
        el.style.translate=(mx*d*30).toFixed(1)+'px '+(my*d*18-sy*s).toFixed(1)+'px';
      });
    }
    if(cur==='galeria'&&trip&&innerWidth>900){
      var r=trip.getBoundingClientRect(),total=trip.offsetHeight-vh,p=clamp(-r.top/total,0,1),n=sectors.length,W=pin.clientWidth;
      track.style.transform='translate3d('+(-p*(n-1)*W)+'px,0,0)';
      prog.style.transform='scaleX('+p+')';
      var c=Math.round(p*(n-1));dots.forEach(function(d,i){d.classList.toggle('on',i===c)});
      if(r.bottom>-vh&&r.top<vh*1.2){
        sectors.forEach(function(sc,i){
          var o=i-p*(n-1);if(Math.abs(o)>1.6)return;
          $$('[data-x]',sc).forEach(function(el){
            var k=parseFloat(el.dataset.x);
            el.style.translate=(o*k*-.18*W).toFixed(1)+'px '+(reduce?0:(my*k*8)).toFixed(1)+'px';
          });
        });
      }
    }
    topb.classList.toggle('on',sy>vh*.8);
    requestAnimationFrame(frame);
  }
  applyStatic();buildSide();buildDyn();route();
  requestAnimationFrame(frame);
})();
})();
