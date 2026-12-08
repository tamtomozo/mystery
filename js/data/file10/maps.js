/* データ：FILE.10 のマップ定義（当たり判定） */
'use strict';

/* FILE.10 は、すでにあるマップを使う
     捜査一課（office）……… FILE.03 のもの（js/data/file03/maps.js）
     汐見ランドの管理棟（parkOffice）… FILE.07 のもの（js/data/file07/maps.js）
     汐見ランドの観覧車広場 … FILE.07 の wheel に雨を降らせたもの（wheelR）。背景は wheel と同じ（js/render/bg-file10.js）
   推理シーンは、ゴンドラを描かない観覧車の背景に雨を降らせたもの（wheelRS）で再生する。
   rain は、雨を降らせない屋根の下 [x,y,w,h]：操作室・乗り場の屋根・機械室 */
const F10_ROOFS=[[5,5,2,2],[8,5,4,2],[13,1,5,6]];
Object.assign(MAPDEF,{
  wheelR:{...MAPDEF.wheel,dusk:false,rain:F10_ROOFS},   // 夕焼けの色は重ねず、雨の夜の暗さを重ねる（js/render/bg-file10.js の overlay）
  wheelRS:{name:MAPDEF.wheel.name,solids:[],rain:F10_ROOFS},
});
