/* 背景：FILE.10（雨の夜の汐見ランドと、押収品の箱）
   背景は、FILE.07 の観覧車広場（js/render/bg-file07.js）と、FILE.03 の捜査一課（js/render/bg-file03.js）をそのまま使う。
     wheelR  … 捜査する観覧車広場（ゴンドラあり）。雨は MAPDEF の rain（js/data/file10/maps.js）
     wheelRS … 推理シーンの観覧車広場（ゴンドラなし）
   時計が進むほど、雨の広場は青く暗くなっていく（夕焼けの色は重ねない）。
   捜査一課の島の机には、FILE.10 のあいだだけ、押収品の段ボール箱を描き足す */
'use strict';

Object.assign(DRAWERS,{wheelR:DRAWERS.wheel,wheelRS:DRAWERS.wheelS});

// 雨の夕方から夜へ：時計の dusk（0〜1）に合わせて、青い闇を重ねる
MAPDEF.wheelR.overlay=g=>{
  const d=CASE&&CASE.clock?CASE.clock().dusk:0;
  g.save();
  g.globalCompositeOperation='multiply'; g.fillStyle=`rgb(${(208-90*d)|0},${(214-80*d)|0},${(228-50*d)|0})`; g.fillRect(0,0,PW,PH);
  g.restore();
};

// 押収品の段ボール箱（右の島の机の、右はし）。ほかの事件では描かない
const f10OfficeOverlay=MAPDEF.office.overlay;
MAPDEF.office.overlay=(g,t)=>{
  if(f10OfficeOverlay) f10OfficeOverlay(g,t);
  if(!CASE||CASE.id!=='file10') return;
  const x=10.15*TS, y=7.05*TS, w=TS*1.6, h=TS*.95;
  R(g,'rgba(0,0,0,.28)',x+3,y+4,w,h);
  R(g,'#b8925e',x,y,w,h); R(g,'#a07c4c',x,y+h*.55,w,h*.45);
  R(g,'#d8c8a4',x+w*.47,y,w*.06,h);   // ガムテープ
  R(g,'#efe6d2',x+w*.12,y+h*.18,w*.3,h*.32);   // 札
  R(g,'#5a4a3a',x+w*.15,y+h*.26,w*.24,1.2); R(g,'#5a4a3a',x+w*.15,y+h*.36,w*.18,1.2);
};
