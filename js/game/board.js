/* 捜査ボード（推理の検証） */
'use strict';

/* =========================================================
   捜査ボード（推理の検証）
   ========================================================= */
const B={hyp:null,claim:null,ev:null,pick:false,round:0,msg:'',act:null,ret:'explore',slam:null,slots:{},penShown:0,curio:false};   // curio：気になる物証のカードを選んでいる   // penShown：もう描いた赤ペンの本数（増えた分だけ、線を引く動きをする）   // slam：判を押す演出をする推理のID。slots：空欄に選んでいる言葉（推理ID:主張の番号 → 言葉）

/* 穴あきの主張（主張のデータの slot:{choices,answer}）
   主張の文の {} が空欄。プレイヤーが候補から言葉を選び、その言葉ごと物証と突き合わせる。
   言葉が答えと合っていれば裏付けになり、空欄に答えが入る。
   推理の要約や再現シーンの {0} {1}… は、その番号の主張を裏付けるまで空欄のまま（slotWord が null を返す） */
const slotKey=(h,i)=>h.id+':'+i;
function slotWord(h,i){const st=S.hyps[h.id]; return st&&st.claims[i]==='ok'?h.claims[i].slot.answer:null;}
const blankHtml=w=>w?`<span class="slot fill">${w}</span>`:`<span class="slot">${L.b.blank}</span>`;
function fillSum(h){return h.summary.replace(/\{(\d+)\}/g,(_,i)=>{const w=slotWord(h,+i); return w?`<b class="slotw">${w}</b>`:blankHtml(null);});}
function claimText(h,c,i,r){
  if(!c.slot) return c.t;
  return c.t.replace('{}',r?`<b class="slotw">${c.slot.answer}</b>`:blankHtml(B.slots[slotKey(h,i)]));
}
// 選んでいる主張が空欄つきで、まだ言葉を選んでいないとき true
function needSlot(){
  if(B.pick||B.claim==null||!B.hyp) return false;
  const h=HYPS.find(x=>x.id===B.hyp), c=h.claims[B.claim];
  return !!c.slot&&!B.slots[slotKey(h,B.claim)];
}
function openBoard(pick,round){
  if(!['explore','interro'].includes(S.mode)) return;
  if(S.mode==='explore'&&pick) return;
  B.ret=S.mode; S.mode='board'; B.pick=!!pick; B.round=round||0;
  B.claim=null; B.ev=null; B.act=null;
  B.msg=pick?L.b.pickMsg(CASE.suspect):'';
  $('#bqname').textContent=CASE.suspect;
  const ul=unlockedHyps();
  if(!B.hyp||!S.hyps[B.hyp]) B.hyp=ul.length?ul[ul.length-1].id:null;
  if(!pick&&ul.length){const last=ul[ul.length-1]; if(hypStatus(last)==='open') B.hyp=last.id;}
  renderBoard(); $('#board').classList.remove('hidden'); AU.sfx('paper');
}
function hideBoard(){$('#board').classList.add('hidden')}
/* 解決済みの事件の捜査ボードを振り返る（FILE選択画面から開く。読み取り専用）
   解決したときに残したボード（save.js の saveBoard）を、そのまま表示する。
   残っていないとき（この機能より前に解決した事件）は、事件データから「すべてを調べ終えた」ボードを組み立てる：
   物証はすべて、推理はすべて、主張はすべて判定済み（正しい主張は ✔、誤った主張は ✖） */
function openReview(id){
  useCase(id); S.review=id;
  const d=readBoard(id);
  if(d){
    S.ev=(d.ev||[]).filter(e=>EV[e]);
    S.hyps={}; for(const h of HYPS) if(d.hyps&&d.hyps[h.id]) S.hyps[h.id]={claims:{...d.hyps[h.id].claims}};
  }else{
    S.ev=Object.keys(EV);
    S.hyps={}; for(const h of HYPS) S.hyps[h.id]={claims:Object.fromEntries(h.claims.map((c,i)=>[i,c.truth?'ok':'ng']))};
  }
  S.seenEv=new Set(S.ev); S.flags={pens:d&&d.pens||0}; S.phaseShown=phase(); B.penShown=pens();
  const note=d?L.b.reviewNote(new Date(d.time).toLocaleString(L.locale,{year:'numeric',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})):L.b.reviewNoteAll;
  S.mode='board'; B.ret='files'; B.pick=false; B.round=0;
  const ul=unlockedHyps();
  if(!B.hyp||!S.hyps[B.hyp]) B.hyp=ul.length?ul[ul.length-1].id:null;
  B.claim=null; B.ev=null; B.act=null; B.slam=null; B.msg=`<span class="muted">${note}</span>`;
  renderBoard(); $('#board').classList.remove('hidden'); $('#bbody').scrollTop=0; AU.sfx('paper');
}
// 振り返りから推理シーンを再生する。見終わったら（スキップしても）振り返りのボードに戻る
function reviewReplay(hid){
  const id=S.review, f=FILES.find(x=>x.id===id);
  hideBoard(); $('#files').classList.add('hidden'); $('#app').classList.remove('menu');
  $('#loc').textContent=`${f.no}　${f.title}`;
  startScene(hid,false,{after:()=>{
    $('#app').classList.add('menu'); $('#files').classList.remove('hidden'); $('#loc').textContent=L.caseFiles;
    S.mode='files'; openReview(id); B.hyp=hid; renderBoard();
  }});
}
function closeReview(){
  hideBoard(); AU.sfx('paper');
  S.review=null; S.mode='files'; B.hyp=null; renderFiles();
}
function closeBoard(cancel){
  if(S.review){closeReview(); return;}
  hideBoard(); S.mode=B.ret||'explore'; AU.sfx('paper');
  for(const id of S.ev) S.seenEv.add(id);
  if(B.pick){ if(cancel){round(B.round); startDialog();} return; }
  saveGame();
  if(!checkPhase()) checkUnlock();
}

function renderBoard(){
  const rf=S.review&&FILES.find(x=>x.id===S.review);
  $('#btitle').textContent=B.pick?L.b.titlePick:rf?L.b.titleReview(rf.no,rf.title):L.b.title;
  $('#bquote').classList.toggle('hidden',!B.pick);
  if(B.pick) $('#bqtext').textContent=ROUNDS[B.round].stmt;
  $('#hypsec').classList.toggle('hidden',B.pick);
  $('#bbody').classList.toggle('single',B.pick);
  if(!B.pick){
    const ul=unlockedHyps();
    $('#htabs').innerHTML=ul.map(h=>`<button class="htab ${h.id===B.hyp?'sel':''} ${hypStatus(h)}" data-h="${h.id}">${L.b.tab(h.no)}</button>`).join('');
    if(!ul.length){
      $('#hview').innerHTML=`<p class="empty">${L.b.noHyp}</p>`;
    }else{
      const h=HYPS.find(x=>x.id===B.hyp), st=hypStatus(h), cs=S.hyps[h.id].claims;
      const slam=B.slam===h.id?' slam':''; B.slam=null;
      const left=h.claims.filter((c,i)=>!cs[i]).length;
      const guide= st==='refuted'?L.b.refuted:
                   st==='proven'?L.b.proven:
                   h.final?L.b.finalLeft(left):
                   L.b.howTo;
      $('#hview').innerHTML=
        `<div class="hcard">${st==='refuted'?`<div class="stamp${slam}">${L.b.stampNg}</div>`:st==='proven'?`<div class="stamp ok${slam}">${L.b.stampOk}</div>`:''}
          <div class="hno">${L.b.tab(h.no)}</div><h2>${h.title}</h2><p class="sum">${fillSum(h)}</p>
          <button class="btn small" data-replay="${h.id}">${L.b.replay}</button></div>
         <p class="guide">${guide}</p>
         <ul class="claims">${h.claims.map((c,i)=>{const r=cs[i];
           // 空欄つきの主張を選んでいるときは、その下に空欄の候補を並べる
           const ch=c.slot&&!r&&B.claim===i&&!S.review?`<div class="slotch">${c.slot.choices.map(w=>`<button class="btn small slotb ${B.slots[slotKey(h,i)]===w?'sel':''}" data-s="${w}">${w}</button>`).join('')}</div>`:'';
           const ca=!r&&B.claim===i?claimAct():'';
           return `<li class="claim ${r||''} ${B.claim===i?'sel':''}" data-c="${i}"><span class="mark">${r==='ok'?'✔':r==='ng'?'✖':L.b.unchecked}</span><div><div class="ct">${claimText(h,c,i,r)}</div>${ch}${ca}${r?`<div class="why">${c.why}</div>`:''}</div></li>`;}).join('')}</ul>`;
      if(slam) slamStamp();
    }
  }
  renderPens();
  $('#evnum').textContent=`${S.ev.length}/${EV_TOTAL}`;
  // 気になる物証は、物証の最後に「？」のカードで並べる（取調べで物証を選ぶときは出さない。数にも入れない）
  const cu=!B.pick&&curioOnBoard()?CASE.CURIO:null; if(!cu) B.curio=false;
  $('#evgrid').innerHTML=S.ev.length||cu?S.ev.map(id=>`<button class="evc ${B.ev===id?'sel':''} ${S.seenEv.has(id)?'':'new'}" data-e="${id}"><span class="k">${EV[id].k}</span><span>${EV[id].name}</span></button>`).join('')
    +(cu?`<button class="evc curio ${B.curio?'sel':''}" data-curio><span class="k">？</span><span>${cu.name}</span></button>`:''):`<p class="empty">${L.b.noEv}</p>`;
  $('#evdetail').innerHTML=B.curio?`<b>${cu.name}</b><br>${cu.desc}<br><span class="muted">${L.b.curioNote}</span>`
    :B.ev?`<b>${EV[B.ev].name}</b><br>${EV[B.ev].desc}`:`<span class="muted">${L.b.evHint}</span>`;
  let msg=B.msg;
  if(!msg&&!B.pick){
    if(needSlot()) msg=`<span class="muted">${L.b.pickSlot}</span>`;
    else if(B.claim!=null&&!B.ev) msg=`<span class="muted">${L.b.pickEv}</span>`;
    else if(B.ev&&B.claim==null&&B.hyp&&hypStatus(HYPS.find(x=>x.id===B.hyp))==='open') msg=`<span class="muted">${L.b.pickClaim}</span>`;
  }
  $('#bmsg').innerHTML=msg||'';
  let btn='';
  if(B.act) btn=`<button class="btn gold" data-act>${B.act.label}</button>`;
  else if(B.pick&&B.ev) btn=`<button class="btn gold" data-present>${L.b.present(EV[B.ev].name)}</button>`;
  else if(!B.pick&&B.claim!=null&&B.ev&&!needSlot()) btn=`<button class="btn gold narrow" data-present>${L.b.think}</button>`;   // 広い画面では主張の中のボタンを使う（css の .narrow）
  $('#bact').innerHTML=btn;
}
// 選んでいる主張の中に出す「突き合わせる」ボタン（下の欄まで目を動かさずに押せるように）
// 物証をまだ選んでいなければ、その場所に案内を薄く出す。空欄の言葉を選ぶまでは何も出さない
function claimAct(){
  if(B.pick||B.act||S.review||needSlot()) return '';
  return B.ev?`<div class="cact"><button class="btn gold" data-present>${L.b.thinkWith(EV[B.ev].name)}</button></div>`
             :`<div class="cact muted">${L.b.pickEvShort}</div>`;
}
// 捜査ボードの見出しの横に、赤ペンの線を本数だけ引く（5本ごとに間をあける。20本を超えた分は数字で）
function renderPens(){
  const n=pens(), el=$('#bpen');
  if(!n){el.innerHTML=''; el.title=''; B.penShown=0; return;}
  const show=Math.min(n,20), from=Math.min(B.penShown,show);
  el.innerHTML=`<span class="plabel">${L.b.pens(n)}</span><span class="pen">${Array.from({length:show},(_,i)=>
    `<i${i>=from?` class="new" style="animation-delay:${((i-from)*.12).toFixed(2)}s"`:''}></i>`).join('')}</span>${n>show?`<span class="pmore">+${n-show}</span>`:''}`;
  el.title=L.b.penTitle;
  B.penShown=n;
}
// 外したとき：赤ペンを1本足す。その事件で初めてなら、赤ペンの決まりを知らせる文を返す（2本目からは文を出さず、線だけ）
function missPen(){
  addPen(); saveGame();
  return pens()===1?L.b.penFirst:'';
}
const penNote=t=>t?`<br><span class="penc">${t}</span>`:'';
const addPen=()=>{S.flags.pens=pens()+1;};
// 推理が確定／否定された瞬間：判が降ってきて、ぽん！と押される
// （css の .stamp.slam：0.25秒待って 0.55秒で押す。紙に当たるのは 60% の時点 ≒ 0.58秒。音と揺れをそこに合わせる）
function slamStamp(){
  const card=$('#hview .hcard'), body=$('#bbody');
  body.scrollTo({top:0,behavior:'smooth'});   // 推理のカードはボードの先頭にある（スマホの1列表示でも）
  body.classList.add('stamping');   // 大きく降ってくる判で、スクロールバーが出ないように
  setTimeout(()=>{AU.sfx('stamp'); card.classList.remove('thud'); void card.offsetWidth; card.classList.add('thud');},580);
  setTimeout(()=>body.classList.remove('stamping'),1300);
}
function doPresent(){
  const h=HYPS.find(x=>x.id===B.hyp), c=h.claims[B.claim], st=S.hyps[h.id];
  // 空欄の言葉が違うと、物証が合っていても裏付けにならない
  const w=c.slot&&B.slots[slotKey(h,B.claim)];
  if(c.slot&&c.ev.includes(B.ev)&&w!==c.slot.answer){
    B.msg=`<span class="muted">${L.b.slotMiss(w)}</span>${penNote(missPen())}`;
    AU.sfx('wrong'); renderBoard(); return;
  }
  if(c.ev.includes(B.ev)){
    st.claims[B.claim]=c.truth?'ok':'ng';
    B.msg=c.truth?`<b class="okc">${L.b.ok}</b>　${c.why}`:`<b class="ngc">${L.b.ng}</b>　${c.why}`;
    B.claim=null; B.ev=null;
    const s=hypStatus(h);
    if(s==='refuted'||s==='proven') B.slam=h.id;
    AU.sfx(s==='proven'?'proven':c.truth?'support':'refute');
    saveGame();
    if(s==='refuted'){
      B.msg+=`<br>${L.b.hypRefuted(h.no,h.title)}`;
      if(phase()>S.phaseShown){
        B.msg+=`<br><span class="muted">${L.b.progressed}</span>`;
        B.act={label:L.b.backToScene,fn:()=>closeBoard()};
      }
    }else if(s==='proven'){
      B.msg+=`<br><b class="okc">${L.b.allProven}</b><br><span class="muted">${CASE.goTak||L.b.goTak}</span>`;   // goTak は事件ごとに差し替えられる
    }
  }else{
    const ng=L.b.miss;
    B.msg=`<span class="muted">${ng[(Math.random()*ng.length)|0]}</span>${penNote(missPen())}`;
    AU.sfx('wrong');
  }
  renderBoard();
}
$('#board').addEventListener('click',e=>{
  const t=e.target.closest('[data-curio],[data-s],[data-h],[data-c],[data-e],[data-present],[data-act],[data-replay],#bclose');
  if(!t) return;
  if(t.id==='bclose'){closeBoard(true); return;}
  if(t.dataset.h||t.dataset.c!=null||t.dataset.e||t.dataset.s) AU.sfx('inspect');
  if(t.hasAttribute('data-curio')){AU.sfx('inspect'); B.curio=true; B.ev=null; renderBoard(); return;}
  if(t.dataset.e) B.curio=false;
  if(t.dataset.s){const h=HYPS.find(x=>x.id===B.hyp); B.slots[slotKey(h,B.claim)]=t.dataset.s; B.msg=''; renderBoard(); return;}
  if(t.dataset.h){B.hyp=t.dataset.h; B.claim=null; B.msg=''; renderBoard(); return;}
  if(t.dataset.c!=null){
    const h=HYPS.find(x=>x.id===B.hyp), i=+t.dataset.c;
    if(S.review||hypStatus(h)!=='open'||S.hyps[h.id].claims[i]) return;
    B.claim=B.claim===i?null:i; B.msg=''; renderBoard(); return;
  }
  if(t.dataset.e){B.ev=t.dataset.e; S.seenEv.add(B.ev); if(!B.act||B.pick) B.msg=B.pick?B.msg:''; renderBoard(); return;}
  if(t.hasAttribute('data-present')){B.pick?onPick(B.ev):doPresent(); return;}
  if(t.hasAttribute('data-act')){const f=B.act.fn; B.act=null; f(); return;}
  if(t.dataset.replay&&S.review){reviewReplay(t.dataset.replay); return;}
  if(t.dataset.replay){hideBoard(); S.mode='explore'; startScene(t.dataset.replay,false); return;}
});

