/* Toussu Experience - sons, compteur a rouleaux, match */
(function(){
var S={};window.TOUSSU=S;
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
S.muet=lsGet('toussu_son')==='0';
var ctx=null;function ac(){if(!ctx){var C=window.AudioContext||window.webkitAudioContext;if(C)ctx=new C()}return ctx}
/* sonnerie d'electromecanique : 3 cloches comme les 10 / 100 / 1000 */
S.ding=function(n){if(S.muet)return;var a=ac();if(!a)return;var f=[784,659,523][n==null?Math.floor(Math.random()*3):n],t=a.currentTime;
 [[1,.5],[2.76,.18],[5.4,.08]].forEach(function(p){var o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=f*p[0];
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(p[1]*.6,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+1.4);
 o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+1.5)})};
/* clac de piece dans le monnayeur */
S.clac=function(){if(S.muet)return;var a=ac();if(!a)return;var t=a.currentTime;
 var len=a.sampleRate*.08,buf=a.createBuffer(1,len,a.sampleRate),d=buf.getChannelData(0);for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,4);
 var s=a.createBufferSource(),bp=a.createBiquadFilter(),g=a.createGain();s.buffer=buf;bp.type='bandpass';bp.frequency.value=3200;g.gain.value=.9;s.connect(bp);bp.connect(g);g.connect(a.destination);s.start(t);
 [2900,4100].forEach(function(f,k){var o=a.createOscillator(),g2=a.createGain();o.frequency.value=f;g2.gain.setValueAtTime(.12,t+.02+k*.09);g2.gain.exponentialRampToValueAtTime(.0001,t+.3+k*.09);o.connect(g2);g2.connect(a.destination);o.start(t+.02+k*.09);o.stop(t+.4+k*.09)})};
/* bouton haut-parleur */
function majBtn(b){b.innerHTML=S.muet?'&#128263;':'&#128266;';b.title=S.muet?'Remettre le son':'Couper le son'}
document.addEventListener('DOMContentLoaded',function(){
 var b=document.createElement('button');b.id='sonbtn';majBtn(b);
 b.onclick=function(){S.muet=!S.muet;lsSet('toussu_son',S.muet?'0':'1');majBtn(b);if(!S.muet)S.ding(1)};document.body.appendChild(b);
 /* ding sur les boutons du menu */
 document.querySelectorAll('a.btn').forEach(function(l){l.addEventListener('click',function(e){
  if(S.muet||l.target==='_blank'||l.getAttribute('href')==='#'||l.getAttribute('onclick'))return;S.ding();
  var h=l.href;e.preventDefault();setTimeout(function(){location.href=h},220)})});
 /* compteur a rouleaux */
 var c=document.getElementById('cpt');
 function rouleaux(n){if(!c)return;var s=String(n);while(s.length<6)s='0'+s;s=s.slice(-6);
  c.querySelectorAll('.strip').forEach(function(st,i){setTimeout(function(){st.style.transform='translateY(-'+(+s[i])+'em)'},i*180)})}
 var total=0;
 function match(){var m=document.getElementById('match');if(!m)return;var v=Math.floor(Math.random()*10);
  m.querySelector('b').textContent=v*10<10?'00':String(v*10);
  if(v===total%10){var r=document.getElementById('replay');if(r){r.style.display='block';var f=window.TOUSSU_FAITS||[];
   r.querySelector('span').innerHTML=f.length?f[Math.floor(Math.random()*f.length)]:'';setTimeout(function(){S.ding(0);setTimeout(function(){S.ding(0)},350)},600)}}}
 var g=c&&c.getAttribute('data-goat');
 if(g&&location.protocol!=='file:'){fetch('https://'+g+'.goatcounter.com/counter/TOTAL.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){total=parseInt(String(j.count).replace(/[^0-9]/g,''))||0;rouleaux(total);match()}).catch(function(){match()})}
 else{rouleaux(0);match()}
});
})();
