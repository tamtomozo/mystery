/* セーブ（localStorage） */
'use strict';

/* =========================================================
   セーブ（ブラウザの localStorage に自動保存）
   ========================================================= */
// 事件ごとに別の場所へ保存する（保存先は事件データの saveKey）
function readSave(id){
  try{const d=JSON.parse(localStorage.getItem(CASES[id].saveKey)||'null'); return d&&d.v===1?d:null;}catch(e){return null;}
}
function clearSave(){if(CASE) try{localStorage.removeItem(CASE.saveKey);}catch(e){}}

/* 解決済みの事件ファイル（FILE選択画面の「解決」印に使う） */
const CLEAR_KEY='hidden-truth-cleared';
function clearedFiles(){
  try{const a=JSON.parse(localStorage.getItem(CLEAR_KEY)||'[]'); return Array.isArray(a)?a:[];}catch(e){return [];}
}
const isCleared=id=>clearedFiles().includes(id);
// 初めて解決したときは true を返す
function markCleared(id){
  const a=clearedFiles(); if(a.includes(id)) return false;
  a.push(id); try{localStorage.setItem(CLEAR_KEY,JSON.stringify(a));}catch(e){}
  return true;
}

/* 解決したときの捜査ボード（FILE選択画面の「捜査ボードを見る」で振り返る）
   クリア時にセーブは消えるので、ボード（集めた物証と推理の判定）だけを事件ごとに残しておく。
   もう一度解決したら、新しいボードで上書きする */
const BOARD_KEY='hidden-truth-boards';
function readBoards(){
  try{const o=JSON.parse(localStorage.getItem(BOARD_KEY)||'{}'); return o&&typeof o==='object'?o:{};}catch(e){return {};}
}
const readBoard=id=>{const d=readBoards()[id]; return d&&d.v===1?d:null;};
function saveBoard(){
  const o=readBoards(); o[CASE.id]={v:1,time:Date.now(),ev:S.ev.slice(),hyps:S.hyps,pens:pens()};
  try{localStorage.setItem(BOARD_KEY,JSON.stringify(o));}catch(e){}
}

/* 赤ペン（外した回数）と解決の判
   捜査ボードで合わない物証を出す（空欄の言葉が違うときも）か、取調べで外すたびに、赤ペンが1本入る。
   本数は S.flags.pens に数えるので、途中の記録にも残る（はじめからやり直すと 0 に戻る）。
   解決したときの本数で判が決まる：0本 → 名推理（gold）／penBorder 本まで → 解決（solved）／それより多い → 辛勝（hard）
   事件ごとに、いちばん少ない本数を残す */
const RANK_KEY='hidden-truth-ranks';
const RANKS=['gold','solved','hard'];
const pens=()=>S.flags.pens||0;
// 「解決」の判の境目。事件データの penBorder があればそれを、なければ主張と取調べの問いの数の 1/4（FILE.01 は 5本）
function penBorder(id){
  const c=CASES[id]; if(c.penBorder!=null) return c.penBorder;
  return Math.ceil((c.HYPS.reduce((a,h)=>a+h.claims.length,0)+c.ROUNDS.length)/4);
}
const rankOf=(id,n)=>n<=0?'gold':n<=penBorder(id)?'solved':'hard';
function readRanks(){
  try{const o=JSON.parse(localStorage.getItem(RANK_KEY)||'{}'); return o&&typeof o==='object'?o:{};}catch(e){return {};}
}
// その事件で、いちばん少なかった赤ペンの本数（この機能より前に解決した事件は null）
const bestPens=id=>{const n=readRanks()[id]; return typeof n==='number'?n:null;};
// 解決した事件の、いちばんよい判（記録がなければ「解決」）
function fileRank(id){const n=bestPens(id); return n==null?'solved':rankOf(id,n);}
// 今回の本数を残す。判が上がったとき（初めて残すときも）true を返す
function recordPens(id,n){
  const o=readRanks(), old=o[id], first=typeof old!=='number';
  const up=first||RANKS.indexOf(rankOf(id,n))<RANKS.indexOf(rankOf(id,old));
  if(first||n<old){o[id]=n; try{localStorage.setItem(RANK_KEY,JSON.stringify(o));}catch(e){}}
  return up;
}

/* ---------- セーブ／ロード ---------- */
let savedT=0;
function saveGame(){
  if(!CASE||S.review||S.mode==='title'||S.mode==='files'||S.mode==='credits'||S.mode==='end'||S.flags.confess) return;
  const interro=S.map==='interro';
  const data={v:1,time:Date.now(),ev:S.ev,hyps:S.hyps,flags:S.flags,phaseShown:S.phaseShown,seen:[...S.seenEv],
    map:S.map,x:P.moving?P.tx:P.x,y:P.moving?P.ty:P.y,dir:P.dir,round:interro?(S.round||0):null};
  try{localStorage.setItem(CASE.saveKey,JSON.stringify(data));}catch(e){return;}
  const el=$('#saved'); el.classList.add('on'); clearTimeout(savedT); savedT=setTimeout(()=>el.classList.remove('on'),1400);
}

