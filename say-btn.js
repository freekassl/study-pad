/* 영어 단어 바로 옆 스피커 단추 (단어 암기, 동사 암기, 동사 패턴 공부 화면에서 같이 씀)
   SAY.word('apply') -> 단어 + 단추. 단추는 그 단어만 읽고, 단어를 가려 둔 줄을 열지 않는다. */
(function(){
  var css='.wb{white-space:nowrap}'
  +'.spk{position:relative;display:inline-flex;align-items:center;justify-content:center;width:38px;height:32px;margin:0 2px 0 7px;padding:0;border:1.5px solid #93b4f5;border-radius:10px;background:#dbeafe;color:#1d3f8f;vertical-align:middle;cursor:pointer;-webkit-appearance:none;appearance:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}'
  +'.spk::before{content:"";position:absolute;left:-5px;right:-5px;top:-5px;bottom:-5px}'
  +'.spk svg{width:21px;height:21px;display:block;pointer-events:none}'
  +'.spk.on{background:#2f5fd0;border-color:#2f5fd0;color:#fff}'
  +'html body .vt td.w[data-say]::after{content:none;display:none}'
  +'.saymsg{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:60;max-width:88vw;background:#1f2937;color:#fff;font-size:16px;font-weight:700;line-height:1.4;border-radius:12px;padding:10px 16px}';
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
  var ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9.5v5h4l5 4.5V5L7 9.5z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.3a8 8 0 0 1 0 11.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var esc=function(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); };
  /* 읽을 말: 우리말 자리 표시와 기호는 뺀다 */
  var clean=function(t){ return String(t||'').replace(/\([^)]*\)/g,' ').replace(/[^A-Za-z' -]+/g,' ').replace(/\s+/g,' ').trim(); };
  var SS=window.speechSynthesis||null, voice=null, keep=null, timer=null;
  function pick(){ if(!SS) return []; var vs=[]; try{ vs=SS.getVoices()||[]; }catch(e){}
    var f=function(re){ for(var i=0;i<vs.length;i++) if(re.test(vs[i].lang)) return vs[i]; return null; };
    voice=f(/^en[-_]US/i)||f(/^en/i); return vs; }
  pick(); if(SS&&SS.addEventListener) try{ SS.addEventListener('voiceschanged',pick); }catch(e){}
  function msg(t){ var o=document.querySelector('.saymsg'); if(o) o.remove(); var d=document.createElement('div'); d.className='saymsg'; d.textContent=t; document.body.appendChild(d); setTimeout(function(){ d.remove(); },3500); }
  function say(t){
    t=clean(t); if(!t) return;
    if(!SS||!window.SpeechSynthesisUtterance){ msg('이 기기에서는 소리를 낼 수 없어.'); return; }
    var vs=pick(); if(vs.length&&!voice){ msg('이 기기에 영어 음성이 없어서 소리를 낼 수 없어.'); return; }
    try{
      if(SS.speaking||SS.pending) SS.cancel();
      var u=keep=new SpeechSynthesisUtterance(t), ok=false; u.lang='en-US'; u.rate=0.9; if(voice) u.voice=voice;
      u.onstart=u.onend=function(){ ok=true; };
      u.onerror=function(e){ ok=true; if(keep===u&&!/interrupted|canceled/.test(e&&e.error||'')) msg('소리가 나오지 않았어. 한 번 더 눌러 봐.'); };
      SS.speak(u); /* 누르는 그 순간에 바로 읽는다 (아이패드) */
      clearTimeout(timer); timer=setTimeout(function(){ if(!ok&&keep===u&&!SS.speaking) msg('소리가 나오지 않았어. 한 번 더 눌러 봐.'); },2500);
    }catch(e){ msg('소리가 나오지 않았어. 한 번 더 눌러 봐.'); }
  }
  document.addEventListener('click',function(e){ var b=e.target&&e.target.closest&&e.target.closest('.spk'); if(!b) return;
    e.stopPropagation(); e.preventDefault(); say(b.getAttribute('data-spk'));
    b.classList.add('on'); setTimeout(function(){ b.classList.remove('on'); },700);
  },true);
  window.SAY={ say:say, clean:clean,
    btn:function(t){ return '<button type="button" class="spk" data-spk="'+esc(clean(t))+'" aria-label="발음 듣기">'+ICON+'</button>'; },
    word:function(t,html){ return '<span class="wb">'+(html||esc(t))+SAY.btn(t)+'</span>'; } };
})();
