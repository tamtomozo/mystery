/* 気になる物証（本筋とは関係のない、シリーズを通した物証） */
'use strict';

/* =========================================================
   気になる物証
   事件データの CURIO（js/data/curios.js）に、隠し場所と台詞がある。
   - 隠し場所を調べると、その場所のもとの台詞の代わりに find() が出て、手に入る（光らない）
   - 捜査ボードには「？」のカードで並ぶ。どの推理にも使えない（選んでも「突き合わせる」は出ない）
   - 見つけたことは事件ごとに残す（解決しても、はじめからやり直しても消えない）。
     このプレイで見つけたかは S.flags.curio（ボードに出すかどうか）
   - 9つすべて見つけると、一本の線でつながり、FILE選択に FILE.10 が加わる（title.js）
   ========================================================= */
const CURIO_KEY='hidden-truth-curios';
function curiosFound(){
  try{const a=JSON.parse(localStorage.getItem(CURIO_KEY)||'[]'); return Array.isArray(a)?a:[];}catch(e){return [];}
}
const curioFound=id=>curiosFound().includes(id);
// 気になる物証のある事件（FILE選択の順）
const curioCases=()=>FILES.filter(f=>CASES[f.id]&&CASES[f.id].CURIO).map(f=>f.id);
const curioCount=()=>curioCases().filter(curioFound).length;
const allCurios=()=>curioCases().every(curioFound);
function markCurio(id){
  const a=curiosFound(); if(a.includes(id)) return;
  a.push(id); try{localStorage.setItem(CURIO_KEY,JSON.stringify(a));}catch(e){}
}

// 調べた場所が、このプレイでまだ見つけていない気になる物証の隠し場所なら、その物証を返す（player.js の interactAt）
function curioAt(x,y){
  const c=CASE&&CASE.CURIO;
  return c&&!S.flags.curio&&c.map===S.map&&c.x===x&&c.y===y?c:null;
}
// 捜査ボードに出すか：捜査中はこのプレイで見つけたら。解決後の振り返りでは、一度でも見つけていたら
const curioOnBoard=()=>!!(CASE&&CASE.CURIO&&(S.review?curioFound(S.review):S.flags.curio));

function findCurio(c){
  // これで9つそろうか（見つける前に数える）
  const last=!curioFound(CASE.id)&&curioCases().every(id=>id===CASE.id||curioFound(id));
  c.find();
  run(()=>{S.flags.curio=1; markCurio(CASE.id); AU.sfx('reveal'); saveGame();});
  sys(L.curioGot(c.name));
  if(last){
    band('event',{...L.curioAllBand,auto:3200});
    L.curioAll.forEach(t=>sys(t));
  }
}
