/* Data: FILE.10 interrogation questions and seating (English) */
'use strict';

// Sakaki clings to his statement from twenty years ago. Break his lies, one at a time, with evidence.
defCase('file10',{ROUNDS:[
  {stmt:'That night, after closing, I only went out on my rounds. I never so much as touched the machine room key.',ans:['keyTag','noForce'],
   win:[[ME,'The key was still in the machine room lock. Its tag says “Machine Room (Spare).”'],
        [ME,'According to the key register, the spare was kept in the desk drawer in the manager’s office. Kaji’s main key was on the ring at his belt that night, as always.'],
        ['Okochi','And who could open the drawers in the manager’s office, I wonder.'],
        ['Sakaki','...Someone must have taken it.']]},
  {stmt:'The lighter? A cheap thing — you can buy them anywhere. The boy must have picked it up somewhere.',ans:['lighterMark'],
   win:[[ME,'When the soot came off, there was an engraving. “Shiomi Land — 30th Anniversary — No.1.”'],
        [ME,'A numbered keepsake given to the senior staff. No.1 was the manager’s. ...It’s your lighter.'],
        ['Sakaki','...I lost it. Long before that.']]},
  {stmt:'I saw it with my own eyes. That brat came flying out of the machine room with a lighter in his fist.',ans:['maigo','sleeve'],
   win:[[ME,'Until the wheel lights went out at nine, the boy was under the Ferris wheel. He only ran to the machine room after the smoke appeared. The child who was taken in that night said so.'],
        [ME,'The boy’s jacket. The soot on the sleeves is where he held his arms over his mouth. And on the back and sides, navy fibers — the same as Kaji’s work clothes.'],
        [ME,'The boy didn’t come flying out. ...He was dragging Kaji out of the smoke.'],
        ['Sakaki','.........']]},
  {stmt:'I raised the insurance because the machine room was old. I only did what any manager would do.',ans:['insurance','ledger'],
   win:[[ME,'That year, Shiomi Land was deep in the red. The wheel renovation: “Postponed — no prospect of funding.” With your seal.'],
        [ME,'And exactly one month before the fire, you tripled the insurance on the machine room.'],
        [ME,'After the fire, the insurance paid out, and the Ferris wheel got its renovation.'],
        ['Okochi','A very well-timed fire.'],
        ['Sakaki','.........']]},
  {stmt:'...There was no one on late duty that night. The machine room was empty. I never meant to hurt anyone.',ans:['kajiRescue','kajiStay'],
   win:[[ME,'You struck out “Kaji” on the shift sheet and wrote “None.” But Kaji was worried about the gondolas in the rain, and he stayed.'],
        [ME,'From 20:45 he was up on the inspection platform in the machine room, checking the motor. When you poured the kerosene and lit it, Kaji was inside.'],
        [ME,'And the one who carried Kaji out of the smoke — was the thirteen-year-old boy you pointed at and said “He set the fire.”'],
        ['Sakaki','.........','sad']]},
]});

defCase('file10',{INTERRO_ACTORS:[
  {x:10,y:5.2,look:LOOK.sakaki,dir:'down',label:'Sakaki',suspect:true},
  {x:12.7,y:7.3,look:LOOK.okochi,dir:'left',label:'Okochi'},
  {x:10,y:8.95,look:LOOK.player,dir:'up',label:ME},
]});
