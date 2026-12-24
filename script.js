var Q=[
["الأول","الصراحة أم المجاملة؟","","هل الصراحة في العمل دائماً أفضل من المجاملة؟ ومتى تتحول الصراحة إلى إساءة؟","زميلك قدّم عرضاً ضعيفاً أمام العميل ثم سألك: «كيف كان العرض؟» ماذا تقول له؟","💬"],
["الثاني","ملاحظة الجهود وتقديرها","","كيف يستطيع المدير تمييز الموظف المجتهد، حتى وإن لم يتحدث عن إنجازاته؟","هل يكفي أن تنجز عملك بإتقان، أم تحتاج أيضاً إلى إظهار إنجازاتك؟","🏆"],
["الثالث","الخطأ الصامت","اكتشفت خطأً ارتكبه أحد زملائك، وقد يؤثر هذا الخطأ على سير العمل إذا لم يتم تداركه، بينما لم ينتبه إليه أحد حتى الآن.","كيف ستتعامل مع الموقف؟","هل تصحح الخطأ بصمت، أم تخبر زميلك، أم تصعّد الموضوع للمسؤول؟ ولماذا؟","🔍"],
["الرابع","اختلاف وجهات النظر","","إذا كنت مقتنعاً برأيك بينما مديرك يتبنى رأياً مختلفاً، كيف تتعامل مع الموقف؟","ماذا تفعل إذا لم يمنحك مديرك فرصة لشرح وجهة نظرك؟","🧭"],
["الخامس","ساعات العمل والإنتاجية","","هل ساعات العمل الطويلة تعني إنتاجية أعلى؟","هل الموظف الذي ينجز مهامه في 4 ساعات أقل إنتاجية من موظف يحتاج إلى 8 ساعات؟","⏱️"],
["السادس","راتب أعلى أم بيئة أفضل؟","","لو خُيّرت بين راتب أعلى وبيئة عمل أفضل، أيهما تختار؟ ولماذا؟","ما العامل الذي قد يجعلك تستمر في بيئة عمل رغم حصولك على عرض وظيفي براتب أعلى؟","💰"],
["السابع","التوازن بين العمل والحياة","","هل يمكنك فصل عملك عن حياتك الشخصية فعلاً؟ وكيف؟","ما العادة البسيطة التي تساعدك على ترك العمل خلف الباب عند نهاية الدوام؟","⚖️"]
];
var h="";
Q.forEach(function(q,i){
h+='<section class="slide q"><div class="qh rv"><span class="tag">السؤال '+q[0]+' • '+q[1]+'</span></div><div class="qgrid"><div>'
+''
+(q[2]?'<p class="sc rv" style="--d:.6s">'+q[2]+'</p>':'')
+'<p class="main rv" style="--d:'+(q[2]?1:.6)+'s">'+q[3]+'</p>'
+'<div class="gate"><div class="extra"><small>سؤال إضافي للنقاش</small>'+q[4]+'</div></div>'
+'<button class="btn reveal rv" style="--d:1.6s" data-a="open">اضغط لعرض سؤال النقاش</button></div>'
+'<div class="stage rv" style="--d:1.2s"><div class="c3"><b>'+q[5]+'</b><b>'+q[5]+'</b><b></b><b></b></div><div class="glow"></div>'
+'<div class="timer"><div class="tw"><svg viewBox="0 0 100 100"><circle class="tb" cx="50" cy="50" r="46"/><circle class="tf" cx="50" cy="50" r="46"/></svg><div class="tn">20</div></div>'
+'<div class="tc"><div><button data-a="play">▶ ابدأ</button><button data-a="pause">⏸</button><button data-a="reset">↺</button></div><span class="tm"></span></div></div></div></div></section>';
});
document.getElementById("qs").outerHTML=h;
function words(id,t,d){document.getElementById(id).innerHTML=t.split(" ").map(function(w,i){return '<span class="rv" style="--d:'+(d+i*.22)+'s">'+w+'</span>'}).join(" ")}
words("q2","«ليس كل ما يحدث في بيئة العمل يُقال بصوت عالٍ!»",.3);
words("q11","«قد نختلف في وجهات النظر، لكن الحوار هو ما يجعلنا نفهم بعضنا بشكل أفضل.»",.3);

var S=[].slice.call(document.querySelectorAll(".slide")),cur=0,tv=20,ti=null,dots=document.getElementById("dots");
S.forEach(function(_,i){var b=document.createElement("button");b.setAttribute("aria-label","شريحة "+(i+1));b.onclick=function(){go(i)};dots.appendChild(b)});
function stopT(){clearInterval(ti);ti=null}
function drawT(s){s.querySelector(".tn").textContent=tv;s.querySelector(".tf").style.strokeDashoffset=289*(1-tv/20)}
function go(n){
  if(n<0||n>=S.length)return;
  stopT();tv=20;
  S[cur].classList.remove("active");cur=n;
  var s=S[cur];s.classList.remove("open");s.classList.add("active");
  if(s.querySelector(".tn")){drawT(s);s.querySelector(".tm").textContent=""}
  var w=document.getElementById("wipe");w.classList.remove("go");void w.offsetWidth;w.classList.add("go");
  [].forEach.call(dots.children,function(d,i){d.classList.toggle("on",i===cur)});
  document.getElementById("cnt").textContent=(cur+1)+" / "+S.length;
  tgt=cur*.55;
}
function next(){var s=S[cur];if(s.querySelector(".gate")&&!s.classList.contains("open"))s.classList.add("open");else go(cur+1)}
document.getElementById("next").onclick=next;
document.getElementById("prev").onclick=function(){go(cur-1)};
document.addEventListener("keydown",function(e){
  if(e.key==="ArrowLeft"||e.key===" "||e.key==="Enter"||e.key==="PageDown"){e.preventDefault();next()}
  else if(e.key==="ArrowRight"||e.key==="PageUp"){go(cur-1)}
  else if(e.key==="Home")go(0);else if(e.key==="End")go(S.length-1);
});
document.addEventListener("click",function(e){
  var a=e.target.getAttribute&&e.target.getAttribute("data-a");if(!a)return;
  var s=S[cur];
  if(a==="open")s.classList.add("open");
  if(a==="play"){if(ti)return;if(tv<=0)tv=20;s.querySelector(".tm").textContent="";ti=setInterval(function(){tv--;drawT(s);if(tv<=0){stopT();s.querySelector(".tm").textContent="انتهى وقت التفكير، ابدأوا النقاش!"}},1000)}
  if(a==="pause")stopT();
  if(a==="reset"){stopT();tv=20;drawT(s);s.querySelector(".tm").textContent=""}
});

/* 3D background */
var tgt=0;
(function(){
  if(!window.THREE)return;
  var cv=document.getElementById("bg"),r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
  r.setPixelRatio(Math.min(devicePixelRatio,2));
  var sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(55,1,.1,100);cam.position.z=9;
  sc.add(new THREE.AmbientLight(0x6677aa,.6));
  var L=new THREE.PointLight(0xffd60a,2.2,40);L.position.set(4,4,6);sc.add(L);
  var L2=new THREE.PointLight(0x3b6bff,1.6,40);L2.position.set(-6,-3,4);sc.add(L2);
  var g=new THREE.Group();sc.add(g);
  var geos=[new THREE.IcosahedronGeometry(1,0),new THREE.OctahedronGeometry(1,0),new THREE.TorusGeometry(.8,.28,16,40),new THREE.TetrahedronGeometry(1,0)],ms=[];
  for(var i=0;i<22;i++){
    var wire=i%3===0,m=new THREE.Mesh(geos[i%4],wire?new THREE.MeshBasicMaterial({color:0xffd60a,wireframe:true,transparent:true,opacity:.5}):new THREE.MeshStandardMaterial({color:i%2?0xffd60a:0x14306b,metalness:.6,roughness:.3}));
    var a=Math.random()*6.28,d=5+Math.random()*5;
    m.position.set((Math.random()<.5?-1:1)*(4.5+Math.random()*5),(Math.random()-.5)*9,Math.sin(a)*d-4);
    m.scale.setScalar(.25+Math.random()*.7);m.userData={s:.003+Math.random()*.008,p:Math.random()*6};
    g.add(m);ms.push(m);
  }
  var mx=0,my=0;addEventListener("pointermove",function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
  function rs(){r.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
  addEventListener("resize",rs);rs();
  var t=0,reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
  (function loop(){
    requestAnimationFrame(loop);t+=.01;
    g.rotation.y+=(tgt-g.rotation.y)*.04;
    cam.position.x+=(mx*2-cam.position.x)*.04;cam.position.y+=(-my*2-cam.position.y)*.04;cam.lookAt(0,0,-2);
    if(!reduce)ms.forEach(function(m){m.rotation.x+=m.userData.s;m.rotation.y+=m.userData.s*1.3;m.position.y+=Math.sin(t+m.userData.p)*.004});
    r.render(sc,cam);
  })();
})();
go(0);
