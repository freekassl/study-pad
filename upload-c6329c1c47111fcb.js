(function(){var st=document.createElement("style");st.textContent="\n*{box-sizing:border-box}\nhtml{touch-action:manipulation;-webkit-text-size-adjust:100%}\nbody{margin:0;font-family:-apple-system,BlinkMacSystemFont,\"Apple SD Gothic Neo\",\"Noto Sans KR\",sans-serif;background:#f4f6fb;color:#1f2937}\n#app{max-width:1100px;margin:0 auto;padding:14px 14px 60px}\nh1{font-size:24px;margin:6px 0 4px}\n.sub{color:#6b7280;font-size:15px;line-height:1.5}\n.card{background:#fff;border-radius:16px;box-shadow:0 1px 3px rgba(0,0,0,.08);padding:16px;margin:12px 0}\n.center{text-align:center}\n.btn{display:block;width:100%;border:0;border-radius:14px;background:#2f5bd3;color:#fff;font-size:18px;font-weight:800;padding:15px;margin:12px 0 0;cursor:pointer}\n.btn.green{background:#15803d}.btn.gray{background:#e5e7eb;color:#374151}.btn:disabled{opacity:.6}\n.link{border:0;background:none;color:#2f5bd3;font-size:16px;font-weight:700;padding:6px 0;cursor:pointer}\n.top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}\n.badge{background:#eef2ff;color:#3730a3;border-radius:999px;padding:5px 12px;font-size:14px;font-weight:700}\n.day{display:flex;align-items:center;gap:12px;cursor:pointer}\n.day .dn{font-size:20px;font-weight:800;min-width:84px}\n.day .st{margin-left:auto;font-weight:800;font-size:15px;white-space:nowrap}\n.ok{color:#15803d}.wait{color:#b45309}.todo{color:#6b7280}\n.done{background:#dcfce7;color:#166534;border-radius:14px;padding:14px;font-weight:800;font-size:18px;text-align:center;margin:12px 0}\n.rule{font-size:14px;color:#4b5563;line-height:1.6}\n.vt{width:100%;border-collapse:collapse;font-size:16px}\n.vt td{border-bottom:1px solid #eef0f4;padding:9px 6px;vertical-align:middle}\n.vt td.n{color:#9ca3af;width:30px;font-size:13px}\n.vt td.w{font-weight:800;font-size:18px;width:38%}\n.vt td.m{color:#374151}\n.vt td.sp{width:44px;text-align:center}\n.say{border:0;background:#eef2ff;border-radius:10px;font-size:16px;padding:6px 8px;cursor:pointer}\n.hide td.hw .tx,.hide2 td.m .tx{visibility:hidden}\n.hide td.hw,.hide2 td.m{background:repeating-linear-gradient(45deg,#f3f4f6,#f3f4f6 6px,#fff 6px,#fff 12px);cursor:pointer}\ntd.shown .tx{visibility:visible!important}\n.flag{display:inline-block;font-size:11px;font-weight:700;color:#b91c1c;background:#fee2e2;border-radius:6px;padding:1px 6px;margin-left:6px;vertical-align:2px}\n.mine-tag{font-size:12px;color:#9ca3af}\n.tools{display:flex;border:1px solid #cbd5e1;border-radius:10px;overflow:hidden}\n.tb{border:0;background:#fff;padding:9px 14px;font-size:15px;font-weight:700;color:#374151;cursor:pointer}\n.tb.on{background:#2f5bd3;color:#fff}\n.sec{font-weight:800;font-size:17px;margin:16px 0 6px}\n.tgrid{display:grid;grid-template-columns:1fr 1fr;gap:0 18px}\n@media(max-width:720px){.tgrid{grid-template-columns:1fr}}\n.trow{display:flex;align-items:center;gap:8px;padding:5px 0}\n.tn{width:26px;color:#6b7280;font-weight:700;font-size:14px;text-align:right;flex:none}\n.tp{width:150px;flex:none;font-size:15px;line-height:1.25}\n.tp.e{font-weight:800;font-size:18px}\n.tbox{flex:1;height:64px;border:2px solid #cbd5e1;border-radius:10px;background:#fff;position:relative;overflow:hidden}\n.tbox.has{border-color:#93c5fd}\n.tbox canvas{position:absolute;left:0;top:0;touch-action:none}\n.wbox{display:flex;flex-wrap:wrap;gap:8px;background:#fff7e6;border-radius:12px;padding:10px 12px;margin:6px 0 4px}\n.wbox span{font-weight:800;font-size:17px;padding:2px 8px}\n.brow{padding:8px 0;border-top:1px dashed #e5e7eb}\n.bq{font-size:17px;line-height:1.5;margin-bottom:6px}\n.bq b{color:#6b7280;margin-right:6px}\n.brow .tbox{height:64px;max-width:420px}\n.msg{background:#fff7ed;color:#9a3412;border-radius:10px;padding:10px 12px;margin-top:10px;font-size:15px}\n.big{font-size:40px;font-weight:900;margin:6px 0}\n.party{font-size:44px}\ncanvas.mink{display:block;border:1px solid #e5e7eb;border-radius:8px;margin-top:4px;background:#fff}\n.wl td{vertical-align:top}\n.twrap,.twrap *{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}\n";document.head.appendChild(st);if(!document.getElementById("app")){var a=document.createElement("div");a.id="app";document.body.appendChild(a);}})();

(function(){
// ---- 단어 (능률VOCA DAILY TEST 사진 기준. 21~25 단어의 뜻은 사진에 없어 사전 뜻으로 넣음) ----
var WEEKS={
 '1221':{title:'12/21(월)까지 숙제', days:[
  {id:'d12', name:'DAY 12', page:'91쪽',
   words:[['depart','출발하다, 떠나다'],['anticipate','예상[예측]하다; 기대하다'],['absolute','완전한; 절대적인; 확실한'],['admire','존경하다, 감탄하다'],['accompany','동행하다; 반주하다; 수반하다'],['expose','드러내다, 노출시키다; 폭로하다'],['declare','선언[공표]하다; 단언하다; (세관에) 신고하다'],['abandon','버리다, 떠나다; 단념하다, 그만두다'],['compromise','타협[절충]; 타협[절충]하다'],['adjust','적응하다[시키다]; 조절[조정]하다'],
          ['exhaust','지치게 하다; 다 써 버리다'],['approach','다가가다; 가까워지다; 접근'],['balance','균형; 잔고; 균형을 잡다'],['complain','불평하다; 호소하다'],['debate','논의, 토론; 논의[토론]하다'],['export','수출하다; 수출(품)'],['absorb','흡수하다; 받아들이다'],['exaggerate','과장하다'],['contrast','대조[대비]하다; 대조[대비]'],['exceed','넘다, 초과하다'],
          ['afford','(~할) 여유가 있다'],['appoint','임명하다; (날짜·시간을) 정하다'],['twist','비틀다, 돌리다'],['combine','결합하다, 섞다'],['contrary','반대(의) · contrary to ~와 반대로']],
   ek:['exhaust','approach','balance','complain','debate','export','absorb','exaggerate','contrast','exceed'],
   ke:['depart','anticipate','absolute','admire','accompany','expose','declare','abandon','compromise','adjust'],
   box:['afford','appoint','twist','combine','contrary'],
   bl:[['We can\u2019t ____ a big house, so we live in a small apartment.'],['The school will ____ a new principal next month.'],['Don\u2019t ____ the cap too hard, or it will break.'],['If you ____ blue and yellow, you get green.'],['____ to what I thought, the test was very easy.']],
   slip:['contrary']},
  {id:'d13', name:'DAY 13', page:'99쪽',
   words:[['disagree','동의하지 않다, 일치하지 않다'],['interaction','상호 작용'],['outcome','결과, 성과'],['enable','~할 수 있게 하다, 가능하게 하다'],['enhance','향상하다; 강화하다'],['inherent','내재된, 타고난'],['interfere','간섭하다; 방해하다'],['union','결합, 합체; 연합, 조합'],['informal','격식을 차리지 않는, 비공식의'],['discourage','낙담[단념]시키다'],
          ['disappear','사라지다, 없어지다'],['discount','할인하다; 무시하다; 할인'],['insight','통찰(력)'],['independent','독립한; 독립심이 강한'],['international','국제적인, 국가 간의'],['ensure','확실히 하다, 보장하다'],['illustrate','설명하다; 삽화를 넣다'],['embrace','포옹하다; 받아들이다'],['differ','다르다'],['intake','섭취(량)'],
          ['dispose','(dispose of) 처리하다, 버리다'],['interval','간격; (쉬는) 시간'],['outstanding','뛰어난'],['universe','우주'],['inevitable','피할 수 없는, 필연적인']],
   ek:['disappear','discount','insight','independent','ensure','illustrate','embrace','differ','intake','disagree'],
   ke:['international','interaction','outcome','enable','enhance','inherent','interfere','union','informal','discourage'],
   box:['dispose','interval','outstanding','universe','inevitable'],
   bl:[['Please ____ of your gum in the trash can.'],['There is a ten-minute ____ between the two classes.'],['She got an award for her ____ drawing.'],['Our sun is just one of billions of stars in the ____.'],['If you never study, a bad grade is almost ____.']],
   slip:['international','inevitable']}
 ]}
};
var NEED=24, RETEST=13;
var LESSON='단어K2', API='https://script.google.com/macros/s/AKfycbyF7P3Kw9PEZ2T6ZIiDnwfsKZNc0z2Laru1H3K5RGd5ejFQWiLC7ZR1vFHxuiVNxIk4/exec';
var LSK='nevoca';
var app=document.getElementById('app');
var Q=new URLSearchParams(location.search);
var wk=Q.get('w'); if(!WEEKS[wk]){ wk=Object.keys(WEEKS).sort().pop(); }
var W=WEEKS[wk];
var st; try{ st=JSON.parse(localStorage.getItem(LSK)||'{}'); }catch(e){ st={}; }
if(!st[wk]) st[wk]={};
var S=st[wk];
function save(){ try{ localStorage.setItem(LSK,JSON.stringify(st)); var p=W.days.filter(function(d){ return S[d.id]&&S[d.id].passed; }).length; var o={passed:p,total:W.days.length,done:p===W.days.length}; var old={}; try{ old=JSON.parse(localStorage.getItem('nevoca-'+wk)||'{}'); }catch(e){} o.doneAt=o.done?(old.doneAt||new Date().toISOString()):null; localStorage.setItem('nevoca-'+wk,JSON.stringify(o)); }catch(e){} }
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function dayOf(id){ for(var i=0;i<W.days.length;i++) if(W.days[i].id===id) return W.days[i]; return null; }
function mean(d,w){ for(var i=0;i<d.words.length;i++) if(d.words[i][0]===w) return d.words[i][1]; return ''; }
function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function ds(id){ return S[id]||(S[id]={passed:false,round:1,phase:'study'}); }
function go(q){ history.pushState(null,'',location.pathname+q); render(); }
window.addEventListener('popstate',function(){ Q=new URLSearchParams(location.search); render(); });
// item: {k:'e'|'k'|'b', w:word, b:index for blank}
function allItems(d){
  var a=shuffle(d.ek).map(function(w){ return {k:'e',w:w}; });
  var b=shuffle(d.ke).map(function(w){ return {k:'k',w:w}; });
  var c=shuffle([0,1,2,3,4]).map(function(i){ return {k:'b',b:i}; });
  return a.concat(b,c);
}
function iKey(it){ return it.k==='b'?'b'+it.b:it.k+':'+it.w; }
function order(list){ var r={e:0,k:1,b:2}; return list.slice().sort(function(x,y){ return r[x.k]-r[y.k]; }); }
function say(w){ try{ var u=new SpeechSynthesisUtterance(w); u.lang='en-US'; u.rate=0.85; speechSynthesis.cancel(); speechSynthesis.speak(u); }catch(e){} }
function hhmm(d){ return (d.getMonth()+1)+'/'+d.getDate()+' '+d.getHours()+':'+('0'+d.getMinutes()).slice(-2); }
function render(){
  Q=new URLSearchParams(location.search);
  var id=Q.get('d'), d=id&&dayOf(id);
  if(!d){ home(); return; }
  var s=ds(id);
  if(s.passed && s.phase!=='result') { studyView(d,s); return; }
  if(s.phase==='test') testView(d,s); else if(s.phase==='wait') waitView(d,s); else if(s.phase==='result') resultView(d,s); else studyView(d,s);
}
function home(){
  var p=W.days.filter(function(d){ return S[d.id]&&S[d.id].passed; }).length;
  var h='<h1>영어 단어 · 능률VOCA</h1><div class="sub">'+esc(W.title)+' · DAY마다 공부하고 손글씨 시험을 봐.</div>';
  if(p===W.days.length) h+='<div class="done">🏆 '+W.days.length+'개 DAY 모두 통과!</div>';
  W.days.forEach(function(d){ var s=S[d.id]||{}; var t=s.passed?'<span class="ok">통과 ✓</span>':s.phase==='wait'?'<span class="wait">채점 기다리는 중</span>':s.phase==='test'?'<span class="wait">시험 보는 중</span>':(s.round>1||(s.phase==='result'&&s.res&&!s.res.passed))?'<span class="wait">재시험 남음</span>':'<span class="todo">시작 전</span>';
    h+='<div class="card day" data-d="'+d.id+'"><span class="dn">'+esc(d.name)+'</span><span class="sub">단어 25개 · 책 '+esc(d.page)+' 시험</span><span class="st">'+t+'</span></div>'; });
  h+='<div class="card rule"><b>통과 기준</b><br>1차 시험: 25문제 중 '+NEED+'개 이상 맞으면 통과.<br>재시험: 틀린 문제 + 다른 문제를 섞어 '+RETEST+'문제, 모두 맞아야 통과.<br>뜻 쓰기는 뜻 하나만 맞게 써도 돼. 영어는 철자까지 맞아야 해.</div>';
  app.innerHTML=h;
  app.querySelectorAll('[data-d]').forEach(function(el){ el.onclick=function(){ go('?w='+wk+'&d='+el.getAttribute('data-d')); }; });
  window.scrollTo(0,0);
}
function studyView(d,s){
  var focus=s.study||[];
  var h='<div class="top"><button class="link" id="back">← DAY 목록</button><span class="badge">'+esc(d.name)+(s.passed?' · 통과 ✓':s.round>1?' · 재시험 '+(s.round-1)+'차 준비':' · 공부')+'</span></div>';
  if(focus.length) h+='<div class="card"><div class="sec" style="margin-top:0">틀린 문제 다시 보기</div>'+wrongList(d,focus,s.lastMine||{},s.lastAns||{})+'</div>';
  h+='<div class="card"><div class="top"><div class="sec" style="margin:0">단어 25개</div><div class="tools"><button class="tb" id="hE">영어 가리기</button><button class="tb" id="hK">뜻 가리기</button></div></div>';
  h+='<div class="sub" style="margin:6px 0">가린 칸을 누르면 잠깐 보여. 🔊를 누르면 발음이 나와.</div><table class="vt" id="vt"><tbody>';
  d.words.forEach(function(x,i){ h+='<tr><td class="n">'+(i+1)+'</td><td class="w hw"><span class="tx">'+esc(x[0])+(d.slip.indexOf(x[0])>=0?'<span class="flag">숙제 때 철자 틀림</span>':'')+'</span></td><td class="m"><span class="tx">'+esc(x[1])+'</span></td><td class="sp"><button class="say" data-say="'+esc(x[0])+'">🔊</button></td></tr>'; });
  h+='</tbody></table></div>';
  if(!s.passed) h+='<button class="btn" id="start">'+(s.round>1?'재시험 보기 ('+Math.max(RETEST,(s.study||[]).length)+'문제)':'다 외웠어, 시험 보기 (25문제)')+'</button>';
  else h+='<div class="done">'+esc(d.name)+' 통과 ✓</div>';
  app.innerHTML=h;
  document.getElementById('back').onclick=function(){ go('?w='+wk); };
  var vt=document.getElementById('vt');
  document.getElementById('hE').onclick=function(){ vt.classList.toggle('hide'); this.classList.toggle('on'); };
  document.getElementById('hK').onclick=function(){ vt.classList.toggle('hide2'); this.classList.toggle('on'); };
  vt.querySelectorAll('td.hw,td.m').forEach(function(td){ td.onclick=function(){ td.classList.add('shown'); setTimeout(function(){ td.classList.remove('shown'); },1500); }; });
  app.querySelectorAll('[data-say]').forEach(function(b){ b.onclick=function(e){ e.stopPropagation(); say(b.getAttribute('data-say')); }; });
  var sb=document.getElementById('start');
  if(sb) sb.onclick=function(){
    if(s.round>1){ var wr=(s.study||[]).map(function(k){ return fromKey(k); }); var have=wr.map(iKey); var rest=shuffle(allItems(d)).filter(function(it){ return have.indexOf(iKey(it))<0; }); s.queue=order(wr.concat(rest.slice(0,Math.max(0,RETEST-wr.length)))); }
    else s.queue=allItems(d);
    s.ink={}; s.phase='test'; save(); render(); };
  paintMineAll(s.lastMine||{});
  window.scrollTo(0,0);
}
function fromKey(k){ if(k.charAt(0)==='b') return {k:'b',b:parseInt(k.slice(1),10)}; return {k:k.charAt(0),w:k.slice(2)}; }
// ---- 손글씨 ----
var INK={erase:false}, PENSEEN=false;
function inkPaint(ctx,strokes,ox,oy,H,k){
  var s=H/100*k;
  (strokes||[]).forEach(function(stv){
    ctx.save(); ctx.lineCap='round'; ctx.lineJoin='round';
    if(stv.e){ ctx.globalCompositeOperation='destination-out'; ctx.lineWidth=36*s; ctx.strokeStyle='#000'; ctx.fillStyle='#000'; }
    else { ctx.globalCompositeOperation='source-over'; ctx.lineWidth=Math.max(1.6*k,4.2*s); ctx.strokeStyle='#14306e'; ctx.fillStyle='#14306e'; }
    var p=stv.p;
    if(p.length<=2){ ctx.beginPath(); ctx.arc(ox+p[0]*s,oy+p[1]*s,ctx.lineWidth/2,0,Math.PI*2); ctx.fill(); }
    else { ctx.beginPath(); ctx.moveTo(ox+p[0]*s,oy+p[1]*s); for(var i=2;i<p.length;i+=2) ctx.lineTo(ox+p[i]*s,oy+p[i+1]*s); ctx.stroke(); }
    ctx.restore();
  });
}
function inkHas(a){ return (a||[]).some(function(x){ return !x.e; }); }
function setupInk(s){
  var dpr=window.devicePixelRatio||1;
  app.querySelectorAll('canvas.ink').forEach(function(cv){
    var key=cv.getAttribute('data-k'), box=cv.parentNode, Wd=box.clientWidth, H=box.clientHeight;
    cv.width=Math.round(Wd*dpr); cv.height=Math.round(H*dpr); cv.style.width=Wd+'px'; cv.style.height=H+'px';
    var ctx=cv.getContext('2d'); if(!ctx) return;
    var paint=function(){ ctx.clearRect(0,0,cv.width,cv.height); inkPaint(ctx,s.ink[key],0,0,H,dpr); box.classList.toggle('has',inkHas(s.ink[key])); };
    paint();
    var cur=null;
    var pt=function(e){ var r=cv.getBoundingClientRect(); return [Math.round((e.clientX-r.left)/r.height*1000)/10, Math.round((e.clientY-r.top)/r.height*1000)/10]; };
    cv.addEventListener('pointerdown',function(e){
      if(e.pointerType==='pen') PENSEEN=true;
      if(e.pointerType==='touch' && PENSEEN) return;
      e.preventDefault(); try{ cv.setPointerCapture(e.pointerId); }catch(x){}
      if(!s.ink[key]) s.ink[key]=[];
      cur={e:INK.erase?1:0,p:pt(e)}; s.ink[key].push(cur); paint();
    });
    cv.addEventListener('pointermove',function(e){ if(!cur) return; e.preventDefault(); var q=pt(e); cur.p.push(q[0],q[1]); paint(); });
    var end=function(){ if(!cur) return; cur=null; if(!inkHas(s.ink[key])) delete s.ink[key]; save(); paint(); tCount(s); };
    cv.addEventListener('pointerup',end); cv.addEventListener('pointercancel',end);
    cv.addEventListener('pointerleave',function(e){ if(e.pointerType==='mouse') end(); });
    cv.addEventListener('touchstart',function(e){ e.preventDefault(); },{passive:false});
    cv.addEventListener('touchmove',function(e){ e.preventDefault(); },{passive:false});
  });
}
function tCount(s){ var el=document.getElementById('tcount'); if(!el) return; var n=s.queue.filter(function(it){ return inkHas(s.ink[iKey(it)]); }).length; el.textContent='쓴 칸 '+n+' / '+s.queue.length; }
function label(s){ return s.round>1?'재시험 '+(s.round-1)+'차':'1차 시험'; }
function subId(d,s){ return LESSON+'-'+wk+'-'+d.id+'-r'+s.round; }
function prompt(d,it){ return it.k==='e'?it.w:it.k==='k'?mean(d,it.w):d.bl[it.b][0]; }
function testView(d,s){
  if(!s.ink) s.ink={};
  var q=s.queue, h='<div class="twrap"><div class="top"><button class="link" id="back">← DAY 목록 (저장됨)</button><span class="badge">'+esc(d.name)+' · '+label(s)+'</span></div>';
  h+='<div class="top" style="margin-top:6px"><div><b style="font-size:20px">단어 시험</b> <span id="tcount" class="sub"></span></div><div class="tools"><button class="tb'+(INK.erase?'':' on')+'" id="tpen">✏️ 펜</button><button class="tb'+(INK.erase?' on':'')+'" id="terase">🧽 지우개</button></div></div>';
  var E=[],K=[],B=[]; q.forEach(function(it,i){ (it.k==='e'?E:it.k==='k'?K:B).push(i); });
  var row=function(i){ var it=q[i]; return '<div class="trow"><span class="tn">'+(i+1)+'</span><span class="tp '+(it.k==='e'?'e':'k')+'">'+esc(prompt(d,it))+'</span><div class="tbox"><canvas class="ink" data-k="'+iKey(it)+'"></canvas></div></div>'; };
  var grid=function(ix){ var half=Math.ceil(ix.length/2); return '<div class="tgrid"><div>'+ix.slice(0,half).map(row).join('')+'</div><div>'+ix.slice(half).map(row).join('')+'</div></div>'; };
  if(E.length) h+='<div class="card"><div class="sec" style="margin-top:0">영어 → 우리말 뜻을 써</div>'+grid(E)+'</div>';
  if(K.length) h+='<div class="card"><div class="sec" style="margin-top:0">우리말 → 영어 단어를 써</div>'+grid(K)+'</div>';
  if(B.length){ h+='<div class="card"><div class="sec" style="margin-top:0">빈칸에 알맞은 단어를 골라 써</div><div class="wbox">'+d.box.map(function(w){ return '<span>'+esc(w)+'</span>'; }).join('')+'</div>';
    B.forEach(function(i){ var it=q[i]; h+='<div class="brow"><div class="bq"><b>'+(i+1)+'</b>'+esc(d.bl[it.b][0])+'</div><div class="tbox"><canvas class="ink" data-k="'+iKey(it)+'"></canvas></div></div>'; });
    h+='</div>'; }
  h+='<button class="btn green" id="submit">다 썼어, 제출하기</button><div id="tmsg"></div></div>';
  app.innerHTML=h; save();
  document.getElementById('back').onclick=function(){ save(); go('?w='+wk); };
  var setMode=function(er){ INK.erase=er; document.getElementById('tpen').classList.toggle('on',!er); document.getElementById('terase').classList.toggle('on',er); };
  document.getElementById('tpen').onclick=function(){ setMode(false); }; document.getElementById('terase').onclick=function(){ setMode(true); };
  var arm=0, sb=document.getElementById('submit');
  sb.onclick=function(){
    var empty=[]; q.forEach(function(it,i){ if(!inkHas(s.ink[iKey(it)])) empty.push(i+1); });
    var m=document.getElementById('tmsg');
    if(empty.length && Date.now()-arm>8000){ arm=Date.now(); m.innerHTML='<div class="msg">빈칸이 '+empty.length+'개 있어 ('+empty.join(', ')+'번). 그래도 내려면 제출하기를 한 번 더 눌러.</div>'; return; }
    send(d,s,sb);
  };
  setupInk(s); tCount(s);
  window.scrollTo(0,0);
}
function wrapText(ctx,t,maxw){ var words=t.split(' '), lines=[], cur=''; words.forEach(function(w){ var n=cur?cur+' '+w:w; if(ctx.measureText(n).width>maxw && cur){ lines.push(cur); cur=w; } else cur=n; }); if(cur) lines.push(cur); return lines; }
function image(d,s){
  var q=s.queue, now=new Date(), CW=760, RH=110, BH=90, TOP=96;
  var top=[],bl=[]; q.forEach(function(it,i){ (it.k==='b'?bl:top).push(i); });
  var half=Math.ceil(top.length/2), BLH=170;
  var cv=document.createElement('canvas'); cv.width=CW*2; cv.height=TOP+half*RH+bl.length*BLH+30;
  var ctx=cv.getContext('2d'); ctx.fillStyle='#fff'; ctx.fillRect(0,0,cv.width,cv.height); ctx.textBaseline='middle';
  ctx.fillStyle='#111'; ctx.font='bold 34px sans-serif'; ctx.fillText('능률VOCA '+d.name+' '+label(s)+' ('+q.length+'문제)',24,44);
  ctx.font='22px sans-serif'; ctx.fillStyle='#555'; ctx.fillText(hhmm(now),CW*2-150,44);
  var box=function(key,bx,by,bw,bh){ ctx.strokeStyle='#9aa3b2'; ctx.lineWidth=2; ctx.strokeRect(bx,by,bw,bh); var t=document.createElement('canvas'); t.width=bw; t.height=bh; inkPaint(t.getContext('2d'),s.ink[key],0,0,bh,1); ctx.drawImage(t,bx,by); };
  top.forEach(function(i,j){ var it=q[i], colx=j<half?0:CW, y=TOP+(j<half?j:j-half)*RH, e=it.k==='e';
    ctx.fillStyle='#666'; ctx.font='bold 24px sans-serif'; ctx.fillText(String(i+1),colx+16,y+RH/2);
    ctx.fillStyle='#111'; var t=prompt(d,it); ctx.font=(e?'bold 30px ':'22px ')+'sans-serif';
    if(!e){ var ls=wrapText(ctx,t,215); if(ls.length>1){ ctx.font='18px sans-serif'; ls=wrapText(ctx,t,215); } ls.slice(0,3).forEach(function(l,k){ ctx.fillText(l,colx+58,y+RH/2+(k-(Math.min(ls.length,3)-1)/2)*22); }); }
    else ctx.fillText(t,colx+58,y+RH/2,215);
    box(iKey(it),colx+280,y+(RH-BH)/2,CW-300,BH); });
  var y0=TOP+half*RH+10;
  if(bl.length){ ctx.fillStyle='#7a5a00'; ctx.font='bold 22px sans-serif'; ctx.fillText('보기: '+d.box.join('   '),24,y0); y0+=26; }
  bl.forEach(function(i,j){ var it=q[i], y=y0+j*BLH; ctx.fillStyle='#666'; ctx.font='bold 24px sans-serif'; ctx.fillText(String(i+1),16,y+28); ctx.fillStyle='#111'; ctx.font='26px sans-serif'; ctx.fillText(d.bl[it.b][0],58,y+28,CW*2-80); box(iKey(it),58,y+56,620,100); });
  return cv.toDataURL('image/png');
}
function send(d,s,btn){
  var m=document.getElementById('tmsg')||document.getElementById('wmsg'), id=subId(d,s);
  if(btn){ btn.disabled=true; btn.textContent='보내는 중…'; }
  var img; try{ img=image(d,s); }catch(e){ img=null; }
  if(!img){ if(btn){ btn.disabled=false; btn.textContent='다시 제출하기'; } if(m) m.innerHTML='<div class="msg">답안 사진을 만들지 못했어. 다시 눌러 줘.</div>'; return; }
  var key=s.queue.map(function(it,i){ return (i+1)+' '+(it.k==='e'?it.w+'→뜻':it.k==='k'?it.w+'(뜻→영어)':'빈칸'+(it.b+1)); }).join(' / ');
  var body=JSON.stringify({ lesson:LESSON, note:'능률VOCA '+d.name+' '+label(s)+' · '+s.queue.length+'문제 · 채점 기록 번호 '+id+' · '+key, answers:[{ no:id+'-p1', data:img }] });
  fetch(API,{ method:'POST', credentials:'omit', redirect:'follow', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:body })
    .then(function(r){ return r.json(); })
    .then(function(res){ if(!res||!res.ok) throw new Error(res&&res.error?res.error:'알 수 없는 오류');
      s.phase='wait'; s.sub={id:id,at:new Date().toISOString(),n:s.queue.length}; save(); render(); })
    .catch(function(err){ if(btn){ btn.disabled=false; btn.textContent='다시 제출하기'; } if(m) m.innerHTML='<div class="msg">보내지 못했어. 인터넷을 확인하고 다시 눌러 줘. ('+esc(err&&err.message?err.message:err)+')</div>'; });
}
function fetchGrade(id,cb){
  fetch(API+'?api=lesson',{credentials:'omit',redirect:'follow'}).then(function(r){ return r.json(); }).then(function(res){
    var it=null; ((res&&res.data&&res.data.items)||[]).forEach(function(x){ if(x.kind==='단어채점' && String(x.no)===id) it=x; });
    cb(null,it);
  }).catch(function(e){ cb(e); });
}
function parseGrade(txt,n){
  var t=String(txt||'').trim(), out={nums:[],ans:{}};
  if(!t || /^(없음|0개|모두 맞음|다 맞음)/.test(t)) return out;
  if(/GMT|\d{4}-\d{2}-\d{2}/.test(t)) return null;
  t.split(/[,\/]/).forEach(function(p){ var m=/(\d+)\s*번?\s*([A-Za-z][A-Za-z\- ]*)?/.exec(p); if(!m) return; var k=parseInt(m[1],10); if(k>=1&&k<=n&&out.nums.indexOf(k)<0){ out.nums.push(k); if(m[2]) out.ans[k]=m[2].trim(); } });
  out.nums.sort(function(a,b){ return a-b; }); return out;
}
function waitView(d,s){
  var at=new Date(s.sub.at);
  var h='<div class="top"><button class="link" id="back">← DAY 목록</button><span class="badge">'+esc(d.name)+' · '+label(s)+'</span></div>';
  h+='<div class="card center"><div class="party">📝</div><div style="font-size:22px;font-weight:800">채점 기다리는 중</div><div class="sub" style="margin-top:8px">'+hhmm(at)+'에 '+s.sub.n+'문제 답안을 보냈어.<br>채점이 끝나면 여기서 결과가 보여.</div><div id="wmsg" class="sub" style="margin-top:10px"></div></div>';
  h+='<button class="btn" id="check">채점 결과 확인</button><button class="btn gray" id="resend">답안 다시 보내기</button>';
  app.innerHTML=h;
  document.getElementById('back').onclick=function(){ go('?w='+wk); };
  var msg=document.getElementById('wmsg');
  var check=function(){ msg.textContent='확인하는 중…'; fetchGrade(s.sub.id,function(err,it){
    if(err){ msg.textContent='결과를 불러오지 못했어. 잠시 뒤 다시 눌러 줘.'; return; }
    if(!it){ msg.textContent='아직 채점 전이야.'; return; }
    var g=parseGrade(it.text,s.queue.length); if(!g){ msg.textContent='채점 기록을 읽지 못했어. 부모님께 말해 줘.'; return; }
    finish(d,s,g,it.size||'');
  }); };
  document.getElementById('check').onclick=check;
  var rArm=0; document.getElementById('resend').onclick=function(){ var b=this; if(Date.now()-rArm>3000){ rArm=Date.now(); b.textContent='한 번 더 누르면 다시 보내'; return; }
    b.disabled=true; b.textContent='보내는 중…'; send(d,s,null); setTimeout(function(){ b.disabled=false; b.textContent='답안 다시 보내기'; },4000); };
  check();
  window.scrollTo(0,0);
}
function finish(d,s,g,memo){
  var n=s.queue.length, wrong=g.nums.map(function(k){ return s.queue[k-1]; }), ok=n-wrong.length, first=s.round===1;
  var passed=first?ok>=NEED:wrong.length===0;
  var mine={}, ans={}; g.nums.forEach(function(k){ var it=s.queue[k-1], key=iKey(it); mine[key]=s.ink[key]||[]; if(g.ans[k]) ans[key]=g.ans[k]; });
  s.res={round:s.round,first:first,ok:ok,n:n,wrong:wrong.map(iKey),memo:memo,passed:passed};
  s.lastMine=mine; s.lastAns=ans;
  if(passed){ s.passed=true; s.at=new Date().toISOString(); }
  s.phase='result'; save(); render();
}
function rightAns(d,key,ans){
  var it=fromKey(key);
  if(it.k==='e') return mean(d,it.w);
  if(it.k==='k') return it.w;
  return ans[key]||'';
}
function wrongList(d,keys,mine,ans){
  return '<table class="vt wl"><tbody>'+keys.map(function(key){ var it=fromKey(key), r=rightAns(d,key,ans);
    var p=it.k==='b'?d.bl[it.b][0]:it.k==='e'?it.w:mean(d,it.w);
    return '<tr><td class="m" style="width:44%">'+esc(p)+'<div class="mine-tag" style="margin-top:4px">정답: <b style="color:#15803d">'+esc(r||'(채점 메모 확인)')+'</b></div></td><td>'+(mine[key]?'<div class="mine-tag">내가 쓴 답</div><canvas class="mink" data-k="'+key+'"></canvas>':'')+'</td></tr>'; }).join('')+'</tbody></table>';
}
function paintMineAll(mine){
  var dpr=window.devicePixelRatio||1;
  app.querySelectorAll('canvas.mink').forEach(function(cv){ var m=mine[cv.getAttribute('data-k')]; var Wd=220,H=48; cv.width=Wd*dpr; cv.height=H*dpr; cv.style.width=Wd+'px'; cv.style.height=H+'px'; var ctx=cv.getContext('2d'); if(ctx&&m) inkPaint(ctx,m,0,0,H,dpr); });
}
function resultView(d,s){
  var r=s.res, lb=r.first?'1차 시험':'재시험 '+(r.round-1)+'차';
  var h='<div class="top"><button class="link" id="back">← DAY 목록</button><span class="badge">'+esc(d.name)+' · '+lb+'</span></div>';
  var allDone=W.days.every(function(x){ return S[x.id]&&S[x.id].passed; });
  if(r.passed){
    h+='<div class="card center"><div class="party">'+(allDone?'🏆':'🎉')+'</div><div class="big">'+r.ok+' / '+r.n+'</div><div style="font-size:22px;font-weight:800;color:#15803d">'+esc(d.name)+' 통과!</div>'+(allDone?'<div class="done">능률VOCA 숙제 단어 모두 통과!</div>':'')+(r.memo?'<div class="sub" style="margin-top:8px">'+esc(r.memo)+'</div>':'')+'</div>';
    if(r.wrong.length) h+='<div class="card"><div class="sec" style="margin-top:0">틀린 문제 '+r.wrong.length+'개, 한 번 더 보고 가자</div>'+wrongList(d,r.wrong,s.lastMine,s.lastAns)+'</div>';
    h+='<button class="btn green" id="next">DAY 목록으로</button>';
  } else {
    var nn=Math.max(RETEST,r.wrong.length);
    h+='<div class="card center"><div class="big">'+r.ok+' / '+r.n+'</div><div style="font-size:19px;font-weight:800;color:#9a4a00">아직 통과 전이야 ('+(r.first?NEED+'개 이상이면 통과':r.n+'문제 모두 맞혀야 통과')+')</div>'+(r.memo?'<div class="sub" style="margin-top:6px">'+esc(r.memo)+'</div>':'')+'<div class="sub" style="margin-top:8px">틀린 문제를 다시 공부하고 재시험 '+nn+'문제를 봐. 모두 맞혀야 통과야.</div></div>';
    h+='<div class="card"><div class="sec" style="margin-top:0">틀린 문제 '+r.wrong.length+'개</div>'+wrongList(d,r.wrong,s.lastMine,s.lastAns)+'</div>';
    h+='<button class="btn" id="retry">다시 공부하고 재시험 보기 →</button>';
  }
  app.innerHTML=h; paintMineAll(s.lastMine||{});
  document.getElementById('back').onclick=function(){ if(r.passed) s.phase='done'; go('?w='+wk); };
  var nx=document.getElementById('next'); if(nx) nx.onclick=function(){ s.phase='done'; save(); go('?w='+wk); };
  var rt=document.getElementById('retry'); if(rt) rt.onclick=function(){ s.study=r.wrong.slice(); s.round++; s.phase='study'; s.queue=null; s.ink={}; s.sub=null; save(); render(); };
  window.scrollTo(0,0);
}
if(window.LiveShot) LiveShot.use(function(){ if(!app.querySelector('canvas.ink')) return null; var id=new URLSearchParams(location.search).get('d'), d=id&&dayOf(id), s=d&&ds(id); if(!s||s.phase!=='test') return null; return {no:subId(d,s)+'-p1',title:'능률VOCA '+d.name+' '+label(s),img:image(d,s)}; });
document.addEventListener('sp-sync', function (ev) { try { var ks = (ev && ev.detail && ev.detail.keys) || [];
  if (ks.indexOf('nevoca') >= 0) { try { st = JSON.parse(localStorage.getItem('nevoca') || '{}'); } catch (e) {} if (!st[wk]) st[wk] = {}; S = st[wk]; render(); }
  else if (ks.indexOf('nevoca-' + wk) >= 0) { render(); }
} catch (x) {} });
render();
})();
