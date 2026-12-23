(function(){
if(!document.getElementById('landing'))return;
var $=function(s){return document.querySelector(s)},RM=matchMedia('(prefers-reduced-motion: reduce)').matches,PI=Math.PI;
function run(el,fn){var v=0,raf=0,t0=performance.now();function f(t){raf=0;fn(Math.max(0,t-t0)/1000);if(v&&!RM)go()}function go(){if(!raf)raf=requestAnimationFrame(f)}
new IntersectionObserver(function(e){v=e[0].isIntersecting;if(v)go()}).observe(el);addEventListener('resize',go);return go}
function fit(c,d){var w=c.clientWidth,h=c.clientHeight;if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=w*d;c.height=h*d}var x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);return[x,w,h]}
var hash=function(a,b){var s=Math.sin(a*12.9898+b*78.233)*43758.5453;return s-Math.floor(s)};

/* fond pixel ripple du hero */
var hero=$('.hero'),pc=$('#vx-ripple'),mx=-999,my=-999;
hero.addEventListener('pointermove',function(e){var r=pc.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
hero.addEventListener('pointerleave',function(){mx=my=-999});
run(pc,function(t){var a=fit(pc,1),x=a[0],w=a[1],h=a[2];x.clearRect(0,0,w,h);
var c=Math.max(14,Math.min(22,w/74)),s=c*.26,ox=w/2,oy=Math.min(h*.25,380),reach=Math.hypot(ox,h-oy),front=RM?1e9:reach*(1-Math.pow(1-Math.min(t/1.5,1),3));
for(var y=c/2,j=0;y<h;y+=c,j++)for(var px=(w%c)/2,i=0;px<w;px+=c,i++){var d=Math.hypot(px-ox,y-oy);if(d>front)continue;
var g=Math.max(0,1-Math.hypot((px-ox)/(w*.8),(h-y)/(h*.35))),ring=0;
if(!RM)for(var k=0;k<2;k++){var rr=((t/6+k/2)%1)*reach,o=(d-rr)/48;ring=Math.max(ring,Math.exp(-o*o)*(1-rr/reach))}
var hv=Math.pow(Math.max(0,1-Math.hypot(px-mx,y-my)/170),2),z=s*(1+1.4*hv);
x.fillStyle=ring>.25&&hash(i,j)<.24?'rgba(243,239,255,'+Math.min(1,ring*1.4)+')':g>.4?'rgba(233,226,255,'+g*.8+')':'rgba('+(ring+hv>.2?'168,147,255':'110,74,255')+','+Math.min(1,.3+ring*.7+hv)+')';
x.fillRect(px-z/2,y-z/2,z,z)}});

/* révélation au scroll (WebGL) */
var rv=$('#vx-reveal'),gc=rv.querySelector('canvas'),gl=gc.getContext('webgl',{alpha:false}),tx=rv.querySelectorAll('.vx-say');
if(gl){var pr=gl.createProgram();[[35633,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[35632,'precision highp float;uniform vec2 r;uniform float p;uniform vec3 c[6];void main(){vec2 u=gl_FragCoord.xy/r;float g=clamp(p/.5,0.,1.);float grow=1.-(1.-g)*(1.-g);float rise=pow(p*p*(3.-2.*p),1.35);float w=.25*clamp(1.6*r.y/r.x,1.,1.9);float a=(u.x-.5)/w;float e=rise*1.4+.6*grow*exp(-a*a);float t=clamp((e-u.y)/.38,0.,1.);t=t*t*(3.-2.*t)*5.;vec3 col=c[0];for(int i=1;i<6;i++){col=mix(col,c[i],clamp(t-float(i-1),0.,1.));}col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5)*4./255.;gl_FragColor=vec4(col,1.);}']].forEach(function(s){var o=gl.createShader(s[0]);gl.shaderSource(o,s[1]);gl.compileShader(o);gl.attachShader(pr,o)});
gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,5126,false,0,0);
var col=[];'fafafa e9e2ff a893ff 6e4aff 2d146b 050508'.split(' ').forEach(function(h){for(var i=0;i<6;i+=2)col.push(parseInt(h.substr(i,2),16)/255)});gl.uniform3fv(gl.getUniformLocation(pr,'c'),col)}
var shown=0,sm=function(a,b,v){v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v)};
var kickR=run(rv,function(){var r=rv.getBoundingClientRect(),T=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight))/.85);shown=RM||Math.abs(T-shown)<.001?T:shown+(T-shown)*.12;
var o=sm(.12,.45,shown),n=sm(.75,1,shown);tx[0].style.opacity=1-o;tx[0].style.filter='blur('+o*6+'px)';tx[1].style.opacity=n;tx[1].style.filter='blur('+(1-n)*6+'px)';
if(!gl){gc.style.background=shown>.5?'#050508':'#fafafa';return}var d=Math.min(devicePixelRatio||1,1.5),w=gc.clientWidth*d|0,h=gc.clientHeight*d|0;if(gc.width!==w||gc.height!==h){gc.width=w;gc.height=h}gl.viewport(0,0,w,h);gl.uniform2f(gl.getUniformLocation(pr,'r'),w,h);gl.uniform1f(gl.getUniformLocation(pr,'p'),shown);gl.drawArrays(4,0,3)});
addEventListener('scroll',kickR,{passive:true});

/* carrousel incurvé */
var G='#10b981',I='#0b0b0f',V='#6e4aff',CARDS=[
['Deal','Renault Clio 4','+750 €',G,81,'clio-4',[['Prix affiché','7 900 €'],['Cote estimée','9 200 €'],['Frais','550 €'],['Gain net','+750 €']],'Clio'],
['Scan trié par marge','Peugeot 308','+1 850 €',G,86,'scan',[['Indice de confiance','86/100'],['Meilleure marge du scan','+1 850 €']],'308'],
['Deal','Peugeot 208','+1 200 €',G,84,'208',[['Prix affiché','9 400 €'],['Cote estimée','11 300 €'],['Frais','700 €'],['Gain net','+1 200 €']],'208'],
['Piège évité','Audi A3','1 800 €',I,38,'trap',[['Alerte','Historique d’entretien incomplet'],['Frais cachés évités','1 800 €']],'A3'],
['Deal','VW Golf 7','+2 246 €',G,88,'golf-7',[['Prix affiché','11 900 €'],['Cote estimée','15 100 €'],['Frais','954 €'],['Gain net','+2 246 €']],'Golf'],
['Calcul de marge','Citroën C3','+1 120 €',G,0,'calc',[['Achat','6 800 €'],['Revente','8 700 €'],['Carte grise','240 €'],['Contrôle technique','80 €'],['Remise en état','460 €'],['Marge nette','+1 120 €']],'C3'],
['Comparateur','Toyota Yaris','86/100',I,0,'vs',[['Score','86/100'],['Critères','Prix, fiabilité, coût au km']],'Yaris'],
['Négociation','Dacia Sandero','−600 €',V,0,'talk',[['À négocier','600 €'],['Argument','Entretien à prévoir, comparables moins chers']],'Sandero']];
var BRAND=['Renault','Peugeot','Peugeot','Audi','Volkswagen','Citroën','Toyota','Dacia'];
function paint(d,img){var c=document.createElement('canvas'),x=c.getContext('2d'),F='"Inter Tight",Inter,system-ui,sans-serif';c.width=600;c.height=760;x.scale(2,2);
function box(a,b,w,h,r,f){x.fillStyle=f;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()}
function text(s,a,b,size,f,wt){x.fillStyle=f;x.font=(wt||800)+' '+size+'px '+F;x.fillText(s,a,b)}
box(0,0,300,380,24,'#e4e2ec');box(1,1,298,378,23,'#fff');
var g=x.createLinearGradient(0,0,0,220);g.addColorStop(0,'#14092f');g.addColorStop(1,'#6e4aff');box(10,10,280,210,16,g);
var k=d[5];
if(img){x.save();x.beginPath();x.roundRect(10,10,280,210,16);x.clip();var s=Math.max(280/img.width,210/img.height);x.drawImage(img,150-img.width*s/2,115-img.height*s/2,img.width*s,img.height*s);x.restore()}
else if(k==='scan')[0,1,2,3].forEach(function(i){box(30,38+i*44,240,32,9,i<2?'#fff':'#ffffff30');box(42,50+i*44,90-i*8,8,4,i<2?I:'#fff');box(200-(i<1?20:0),47+i*44,58+(i<1?20:0),14,7,i<2?G:'#ffffff50')});
else if(k==='trap'){x.fillStyle='#f59e0b';x.beginPath();x.moveTo(150,48);x.lineTo(214,156);x.lineTo(86,156);x.fill();text('!',142,142,60,'#14092f');text('Frais cachés détectés',62,192,17,'#fff',700)}
else if(k==='calc')['Carte grise','Contrôle technique','Remise en état'].forEach(function(s,i){box(40,42+i*54,220,40,20,'#fff');text('− '+s,62,67+i*54,15,I,700)});
else if(k==='talk'){box(34,48,190,58,18,'#fff');text('Un entretien est à prévoir.',48,82,13,I,600);box(92,124,174,58,18,'#a893ff');text('On peut faire −600 € ?',108,158,13,I,700)}
else if(k==='vs'){box(36,52,106,140,14,'#fff');box(158,72,106,120,14,'#ffffff40');text('86',62,134,46,V);text('71',184,140,46,'#fff')}
else{x.textAlign='center';text(d[7].toUpperCase(),150,174,d[7].length>3?86:100,'#ffffff4d',900);x.textAlign='left';if(LOGO)x.drawImage(LOGO,22,24,86,86*LOGO.height/LOGO.width)}
if(d[4]){box(208,20,72,28,14,'#fff');text(d[4]+'/100',219,39,14,d[4]>60?I:'#ef4444')}
text(d[0].toUpperCase(),22,250,12,d[0]==='Piège évité'?'#b45309':V);text(d[1],22,281,25,I);text(d[2],20,338,50,d[3]);
text(k==='trap'?'évités':d[3]===G?'marge nette':d[6][0][0].toLowerCase(),22,362,13,'#5a5a66',600);
return c.toDataURL()}
var LOGO=null,sec=$('#vx-deals'),tr=$('#vx-track'),dlg=$('#vx-dlg'),URLS=[],tiles=[],W,H,R,P,N=CARDS.length,off=0,goal=null,vel=0,drag=null,hov=false,last=0;
function layout(){var m=tr.clientWidth<640;W=m?232:300;H=W*380/300;R=Math.max(tr.clientWidth*.42,W*2);P=W+22;tr.style.height=H*1.4+'px';tr.style.perspective=R*1.55+'px';tr.innerHTML='';var deg=180/PI/R,sh=W/16;
tiles=URLS.map(function(u,i){var t=document.createElement('div');t.className='vx-tile';t.dataset.i=i;t.style.cssText='width:'+W+'px;height:'+H+'px;margin:'+(-H/2)+'px 0 0 '+(-W/2)+'px';
for(var k=0;k<16;k++){var s=document.createElement('i');s.style.cssText='left:'+(W-sh)/2+'px;width:'+(sh+(k<15?1:0))+'px;background:url('+u+') '+(-k*sh)+'px 0/'+W+'px '+H+'px no-repeat;transform:translateZ('+R+'px) rotateY('+(W/2-(k+.5)*sh)*deg+'deg) translateZ('+-R+'px)';t.appendChild(s)}tr.appendChild(t);return t});place()}
function pos(i){var L=N*P;return(((i*P-off)%L)+L*1.5)%L-L/2}
function place(){tiles.forEach(function(t,i){var s=pos(i),a=s/R;t.style.visibility=Math.abs(a)>1.15?'hidden':'visible';t.style.transform='translateZ('+R+'px) rotateY('+-a*180/PI+'deg) translateZ('+-R+'px)'})}
function center(){return((Math.round(off/P)%N)+N)%N}
function open(i){var d=CARDS[i];dlg.querySelector('img').src=URLS[i];dlg.querySelector('h3').textContent=d[1];dlg.querySelector('dl').innerHTML=d[6].map(function(r){return'<div><dt>'+r[0]+'</dt><dd'+(r[1][0]==='+'?' class="up"':'')+'>'+r[1]+'</dd></div>'}).join('');dlg.dataset.i=i;dlg.showModal()}
function step(n){goal=(Math.round((goal===null?off:goal)/P)+n)*P;vel=0;if(RM){off=goal;goal=null;place()}}
tr.addEventListener('pointerdown',function(e){drag={x:e.clientX,m:0,t:e.target.closest('.vx-tile')};vel=0;goal=null;tr.setPointerCapture(e.pointerId)});
tr.addEventListener('pointermove',function(e){if(!drag)return;var d=e.clientX-drag.x;drag.x=e.clientX;drag.m+=Math.abs(d);off-=d;vel=-d;place()});
tr.addEventListener('pointerup',function(){if(drag&&drag.m<8&&drag.t)open(+drag.t.dataset.i);drag=null});
tr.addEventListener('pointercancel',function(){drag=null});
tr.addEventListener('pointerenter',function(e){hov=e.pointerType==='mouse'});tr.addEventListener('pointerleave',function(){hov=false});
sec.querySelector('[data-v="-1"]').onclick=function(){step(-1)};sec.querySelector('[data-v="1"]').onclick=function(){step(1)};sec.querySelector('[data-v="0"]').onclick=function(){open(center())};
dlg.addEventListener('click',function(e){var a=e.target.closest('[data-a]');if(e.target===dlg||a)dlg.close();if(a&&a.dataset.a==='search'){var i=+dlg.dataset.i;$('#hs-make').value=BRAND[i];$('#hs-model').value=CARDS[i][7];$('[data-hm="search"]').click();$('.hero-box').scrollIntoView({behavior:'smooth',block:'center'})}});
function start(){Promise.all(CARDS.map(function(d){return new Promise(function(ok){if(d[0]!=='Deal')return ok(paint(d));var im=new Image();im.onload=function(){ok(paint(d,im))};im.onerror=function(){ok(paint(d))};im.src='assets/cars/'+d[5]+'.jpg'})})).then(function(u){URLS=u;layout();addEventListener('resize',layout);
run(tr,function(t){var dt=Math.min(.05,t-last);last=t;if(!drag){if(goal!==null){off+=(goal-off)*.14;if(Math.abs(goal-off)<.5){off=goal;goal=null}}else if(Math.abs(vel)>.3){off+=vel;vel*=.93}else if(!hov&&!dlg.open&&!RM)off+=26*dt}place()})})}
var lg=new Image();lg.onload=lg.onerror=function(){LOGO=lg.width?lg:null;document.fonts.load('800 40px "Inter Tight"').then(start,start)};lg.src='assets/velto-logo-light.png';

/* footer : crêtes tramées violettes */
var fc=$('#vx-mount'),B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],PAL=['050508','0e0a1f','1b1140','2d146b','4a25c4','6e4aff','a893ff'].map(function(h){var n=parseInt(h,16);return 0xff000000|(n&255)<<16|n&65280|n>>16}),crest=[],img,buf,gw=0,gh=0,last2=0;
function noise(x,s){var i=Math.floor(x),f=x-i;f=f*f*(3-2*f);return hash(i,s)*(1-f)+hash(i+1,s)*f}
run(fc,function(t){if(t-last2<.05&&gw)return;last2=t;var w=Math.ceil(fc.clientWidth/3),h=Math.ceil(fc.clientHeight/3),x=fc.getContext('2d');
if(w!==gw||h!==gh){gw=fc.width=w;gh=fc.height=h;img=x.createImageData(w,h);buf=new Uint32Array(img.data.buffer);crest=[0,1,2,3,4,5].map(function(l){var a=[];for(var i=0;i<w;i++){var u=i/w,r=1-Math.abs(noise(u*(7-l)+l*3,l)*2-1),e=Math.pow(Math.abs(u*2-1),2.5);a.push(h*(.32+l*.13)-h*.3*r*r-h*.08*noise(u*23,l+9)-h*.035*noise(u*70,l+4)-h*.03*l*e*2)}return a})}
for(var y=0;y<h;y++)for(var i=0;i<w;i++){var tone=0;for(var l=5;l>=0;l--){var c=crest[l][i];if(y>=c){var deep=h*(.1+.04*l);tone=(.22+.14*l)*Math.max(.12,1-(y-c)/deep*.85);var mist=noise(i*.018+t*.12*(l%2?1:-1)+l*7,l+20)*Math.min(1,(y-c)/deep);tone*=1-mist*.7;break}}
buf[y*w+i]=PAL[Math.min(6,Math.floor(tone*6+(B[(y&3)*4+(i&3)]+.5)/16))]}
x.putImageData(img,0,0)});
})();
