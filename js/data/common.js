/* データ：全事件で共通（人物の見た目・取調室・滝沢のヒント会話） */
'use strict';

/* ---------- 登場人物の見た目 ---------- */
const LOOK={
  player:  {coat:'#2b3a58',coat2:'#22304a',hair:'#18161a'},
  takizawa:{coat:'#776247',coat2:'#5f4e38',hat:'#3a3026'},
  mori:    {coat:'#3f6385',coat2:'#335270',cap:'#25384c'},
  noguchi: {coat:'#1f2c4a',coat2:'#18233c',cap:'#152038',badge:true},
  okochi:  {coat:'#3b3b3e',coat2:'#2f2f32',hair:'#8a8a8a',tie:'#2a3a5a'},
  // FILE.01
  kashiwagi:{coat:'#55585f',coat2:'#46494f',hair:'#2a2420',tie:'#7a2a2a'},
  // FILE.02
  hayase:  {coat:'#7d6a58',coat2:'#685645',hair:'#3a2620'},
  iwata:   {coat:'#4d5862',coat2:'#3f4851',cap:'#323b45',badge:true},
  kuga:    {coat:'#2f2b27',coat2:'#25221f',hair:'#c4c4c4',tie:'#6a1f2a'},
  washio:  {coat:'#4b4038',coat2:'#3d342d',hair:'#e6e6e6',tie:'#2a4a3a'},
  // FILE.03
  komatsu: {coat:'#8a6a78',coat2:'#735866',hair:'#4a3328'},
  // FILE.04
  juho:     {coat:'#3e3a44',coat2:'#322e38',hair:'#e6e6e6'},
  takanashi:{coat:'#2e3a4e',coat2:'#252f40',hair:'#5c5c5c'},
  miyauchi: {coat:'#8a3a40',coat2:'#722f35',hair:'#1c1416'},
  chizuru:  {coat:'#6a7458',coat2:'#575f48',hair:'#3a2820'},
  kuroda:   {coat:'#6a5a44',coat2:'#574a38',hair:'#1a1a1a',tie:'#8a6a1a'},
  kenta:    {coat:'#3a6aaa',coat2:'#30588e',cap:'#e3c23a'},
  // FILE.05
  shirakawa:{coat:'#b9a2c4',coat2:'#9d88a8',hair:'#2a1a14'},
  genda:    {coat:'#5e6a4c',coat2:'#4c573e',cap:'#55653f'},
  yota:     {coat:'#d0663a',coat2:'#b05430',hair:'#2a1c14'},
  daichi:   {coat:'#c98a2a',coat2:'#a87020',cap:'#e8e6dc'},
  yomisaka: {coat:'#2a2a30',coat2:'#1e1e24',hair:'#c0507a'},
  nonomura: {coat:'#4a4a52',coat2:'#3c3c44',hair:'#9a9a9a',tie:'#7a2a3a'},
  // FILE.06
  yaeko:    {coat:'#6a3a4a',coat2:'#57303d',hair:'#d8d4cc'},
  goda:     {coat:'#3a4048',coat2:'#2f343b',cap:'#4a3e30'},
  akari:    {coat:'#c8b07a',coat2:'#ad9764',hair:'#3a2418'},
  mashiba:  {coat:'#34404e',coat2:'#2a3440',hair:'#1c1c1e',tie:'#9a8a3a'},
  // FILE.07
  kaji:     {coat:'#c84a3a',coat2:'#a83c2f',cap:'#2a3a5a'},
  toru:     {coat:'#6a7a3a',coat2:'#57652f',hair:'#5a3a24'},
  haru:     {coat:'#7a6a8a',coat2:'#665872',hair:'#bdb6ac'},
  asakura:  {coat:'#22262e',coat2:'#1a1d24',hair:'#141416',tie:'#5a2a3a'},
  // FILE.08
  shiho:    {coat:'#4a3a5e',coat2:'#3c2f4d',hair:'#2a1c18'},
  shuzo:    {coat:'#3e3833',coat2:'#322d29',hair:'#ececec',tie:'#6a2a2a'},
  tatsumi:  {coat:'#4e5a6a',coat2:'#3f4956',cap:'#dcd6c8'},
  mizuhara: {coat:'#c4b8a2',coat2:'#a89c86',hair:'#3a2418'},
  kusumi:   {coat:'#2a3040',coat2:'#222735',hair:'#3a3a3a',tie:'#8a6a2a'},
  kuramochi:{coat:'#3a5a7a',coat2:'#2f4a66',hair:'#1a1a1a'},
  chihaya:  {coat:'#6e2a3a',coat2:'#5a2230',hair:'#1a1414'},
  // FILE.09
  hinata:   {coat:'#e89a3a',coat2:'#c8802e',hair:'#2a1a12',small:true},
  satomi:   {coat:'#8aa07a',coat2:'#728764',hair:'#3a2418'},
  kohei:    {coat:'#4a5668',coat2:'#3c4656',hair:'#1c1c1e'},
  gondo:    {coat:'#3e4a5a',coat2:'#323c49',cap:'#2a2e36'},
  onodera:  {coat:'#5a8a6a',coat2:'#4a7258',hair:'#4a3020'},
  matsui:   {coat:'#e6e2d8',coat2:'#c8c4ba',cap:'#e8eef4'},
  omori:    {coat:'#2a4a7a',coat2:'#223c64',hair:'#2a2a2a'},
  segawa:   {coat:'#c84a3a',coat2:'#a83c2f',cap:'#2a3a5a'},
  ashida:   {coat:'#e8eef2',coat2:'#c8d2da',hair:'#3a2a20'},
  mugi:     {dog:true,fur:'#c8843a',collar:'#c8302a',bell:true},
  kotetsu:  {dog:true,fur:'#d08a3c',collar:'#c8302a'},
  // FILE.10
  sakaki:   {coat:'#5a4a3e',coat2:'#4a3d33',hair:'#d0ccc4',tie:'#3a2a4a'},
};

/* ---------- マップ（取調室は全事件で共通。現場のマップは各事件のフォルダで足す） ---------- */
const MAPDEF={
  interro:{name:L.interroRoom,border:true,solids:[[8,6,4,2]]},
};
const INTERRO_Z=1.75, INTERRO_CY=0.5;   // 取調室の拡大率と、机を置く画面上の高さ（割合）
const SOLID={};
function solidOf(id){
  if(SOLID[id]) return SOLID[id];
  const m=MAPDEF[id], g=Array.from({length:H},()=>Array(W).fill(false));
  if(m.border){for(let x=0;x<W;x++){g[0][x]=g[H-1][x]=true}for(let y=0;y<H;y++){g[y][0]=g[y][W-1]=true}}
  for(const [x,y,w,h] of m.solids) for(let j=0;j<h;j++) for(let i=0;i<w;i++) g[y+j][x+i]=true;
  return SOLID[id]=g;
}

/* =========================================================
   滝沢（先輩刑事）のヒント
   ========================================================= */
// 解決済みの事件を遊び直しているとき、気になる物証をまだ見つけていなければ、滝沢が隠し場所をほのめかす（事件データの CURIO.hint）
// いつもの話のあとに足す。選択肢（取調べへ向かうか）や、予約された処理（FILE.06・07 はそのまま取調べへ移る）があるときは、その前に入れる
function talkTakizawa(){
  const n=dq.length;
  takizawaTalk();
  const c=CASE.CURIO;
  if(!c||!c.hint||!isCleared(CASE.id)||curioFound(CASE.id)||S.flags.curio) return;
  const line={name:L.tak,text:c.hint};
  const k=dq.findIndex((d,i)=>i>=n&&(d.choices||d.fn));
  if(k<0) dq.push(line); else dq.splice(k,0,line);
}
function takizawaTalk(){
  const ul=unlockedHyps(), n=ul.length, cur=ul[n-1];
  if(n===0){
    const miss=HYPS[0].requires.filter(id=>!has(id));
    say(L.tak,CASE.hint0);
    if(miss.length) say(L.tak,EVHINT[miss[0]]);
    return;
  }
  const st=hypStatus(cur);
  if(cur.final){
    if(st==='proven'){
      if(CASE.provenTalk) return CASE.provenTalk();   // 事件ごとに差し替えられる（FILE.06 は取調べの前に脱出する）
      say(L.tak,CASE.provenLine);
      ask('',L.askInterro,[{label:L.goInterro,fn:()=>goInterro()},{label:L.stayScene,fn:()=>{}}]);
    }else if(CASE.finalOpen) CASE.finalOpen.forEach(l=>say(L.tak,l));   // 事件ごとに差し替えられる
    else say(L.tak,L.takFinal(cur.no));
    return;
  }
  if(st==='open'){
    say(L.tak,L.takOpen(cur.no,cur.title));
    say(L.tak,cur.hint);
    const falses=cur.claims.filter(c=>!c.truth);
    if(!falses.some(c=>c.ev.some(has))) say(L.tak,EVHINT[falses[0].ev.find(id=>!has(id))||falses[0].ev[0]]);
    else say(L.tak,L.takReady);
    return;
  }
  const next=HYPS[n], miss=next.requires.filter(id=>!has(id));
  say(L.tak,L.takBroken(cur.no));
  if(miss.length) say(L.tak,EVHINT[miss[0]]);
}
