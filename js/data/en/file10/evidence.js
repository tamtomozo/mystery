/* Data: FILE.10 evidence, investigation phases, clock, Takizawa's hints (English)
   The true timeline is written out at the top of js/data/file10/evidence.js */
'use strict';

/* =========================================================
   Evidence
   ========================================================= */
defCase('file10',{EV:{
  record:    {k:'📁',name:'The Custody Record',     desc:'The record from the night of October 12, twenty years ago. 21:20: a thirteen-year-old boy taken into custody outside the Ferris wheel machine room at Shiomi Land. Soot on both hands and on his jacket sleeves. “Suspected of setting fire to the machine room.” The boy was sent to family court and placed in a juvenile facility. Officer in charge: Miyoshi, Juvenile Division. In the remarks, in neat handwriting: “Denies it consistently. Needs further investigation.”'},
  broStmt:   {k:'🗣️',name:'Your Brother’s Statement',desc:'The boy’s statement, attached to the custody record. “It’s the kid’s birthday. I wanted to show the kid the Ferris wheel lights after closing. We got in through a gap in the fence. I didn’t start any fire.” “I left the kid waiting under the Ferris wheel. It’s raining. Please, go get the kid.” He says the same thing, over and over, to the very end.'},
  lighter:   {k:'🔥',name:'The Seized Lighter',     desc:'A scorched metal oil lighter from the box of seized evidence. It was found on the ground in front of the machine room door. It’s caked black with soot. At the time, it was taken to be the boy’s.'},
  sakakiWord:{k:'📝',name:'The Manager’s Statement',desc:'The statement of Sakaki, then the manager of Shiomi Land. “A little after nine I went out on my rounds, and a boy came running out of the machine room with a lighter in his hand. Right after that, smoke went up.” It was this statement that settled it: the boy had set the fire.'},
  maigo:     {k:'☂️',name:'Lost Child Record',      desc:'Shiomi Land’s lost-child record. 21:40: a child with a red umbrella (age 6) found under the Ferris wheel and taken in. On the next page, what the child said: “Me and my brother watched the Ferris wheel till all the lights went out.” “Then there was smoke, and my brother ran that way. He said wait here.” The Ferris wheel lights go out at exactly nine o’clock every night.'},
  alarm:     {k:'🚨',name:'The Alarm Record',       desc:'The fire department’s dispatch log. The fire alarm in the machine room went off at 21:04. The call came in at 21:09, from the Shiomi Land office building. The fire department’s estimate: the fire started a few minutes before the alarm went off.'},
  lighterMark:{k:'🔍',name:'The Lighter’s Engraving',desc:'Mori cleaned the soot off the seized lighter. An engraving came up from underneath: “Shiomi Land — 30th Anniversary — No.1.” Numbered keepsakes, given to the park’s senior staff for its thirtieth anniversary. No.1 was the manager’s. Not something a thirteen-year-old boy would have.'},
  kajiStay:  {k:'🧥',name:'Kaji on That Night',     desc:'Kaji’s account. “That night the manager told me, ‘It’s raining. No need for anyone to stay late. Go home.’ But if you don’t get the rain covers on the gondolas, the seats end up soaked. So I stayed.” “Around 20:40 I had a smoke by the machine room door, then went in. I was up on the inspection platform, checking the motor. ...After that, I don’t really remember.”'},
  butts:     {k:'🚬',name:'The Ashtray Can',        desc:'The can for cigarette butts beside the machine room door. Kaji has been having his smoke here for forty years. On the bottom of the can, in faded paint: “Showa.” It was right here twenty years ago, at the time of the fire, too.'},
  fireReport:{k:'📄',name:'The Fire Investigation Report',desc:'The fire department’s investigation report. The fire started at the back of the machine room, behind the hydraulic pump. The burning was worst there; that’s where it spread from. It’s more than five meters from the ashtray can by the entrance.'},
  kerosene:  {k:'🛢️',name:'The Charred Cloth',      desc:'A half-burned scrap of cloth from the evidence box, found behind the hydraulic pump. When Mori tested it again, it was soaked with kerosene. A completely different oil from the hydraulic fluid the machinery uses. Someone poured it there.'},
  serial:    {k:'📰',name:'The Old Newspapers',     desc:'Newspapers from twenty years ago, brought up from the admin archive by Komatsu. That autumn, there were four arsons using kerosene in the harbor town. All at night, and the culprit was never caught. At first, the papers called the Shiomi Land fire “another in the string of arsons?”'},
  noForce:   {k:'🚪',name:'The Machine Room Door',  desc:'The scene inspection record from the time. There are no signs that the machine room door was forced. The key was still in the lock. It’s still in the evidence box, tag and all. At the time, it was assumed to be the wheel operator’s key.'},
  keyTag:    {k:'🔑',name:'The Key Tag',            desc:'The tag on the seized key reads “Machine Room (Spare).” According to Shiomi Land’s key register, there are two machine room keys. The main key hangs on the wheel operator’s key ring at his belt; the spare is kept in the desk drawer in the manager’s office. Kaji’s main key was on his key ring that night, as always.'},
  ledger:    {k:'📒',name:'The Old Account Books',  desc:'The account books from twenty years ago, in the office building. That year, Shiomi Land was deep in the red. The Ferris wheel renovation planned for the autumn: “Postponed — no prospect of funding.” Stamped with the seal of the manager, Sakaki.'},
  insurance: {k:'📑',name:'The Insurance Contract', desc:'A fire insurance contract from a binder in the office. Exactly one month before the fire, the insured amount on the machine room was tripled. The paperwork was done by the manager, Sakaki. After the fire, the insurance paid out to Shiomi Land, and the Ferris wheel got its renovation after all.'},
  shiftEdit: {k:'🗓️',name:'That Day’s Shift Sheet', desc:'The shift sheet for that day, kept in Kaji’s locker. In the after-closing “Late Duty” column, “Kaji” was written first, then struck through and replaced with “None.” Next to the correction: the seal of the manager, Sakaki.'},
  kajiRescue:{k:'💪',name:'Kaji in the Smoke',      desc:'Kaji’s account. “Up on the platform, I smelled something like kerosene, and smoke came up from below. I tried to climb down and my foot slipped.” “Next thing I knew, I was being dragged through the smoke by a pair of skinny arms. ‘Mister, hang on!’ When I woke up, I was in the hospital.” “Three weeks later I came back and the case was all wrapped up. I told them it was that boy who saved me. They said, ‘Since when does the kid who set a fire save the man inside?’”'},
  sleeve:    {k:'🧶',name:'Your Brother’s Jacket',  desc:'The boy’s jacket, from the evidence box. Mori examined it again. The soot on both sleeves is where he held his arms over his mouth and nose. On the back and sides, scuff marks and navy cotton fibers — the same fibers as Kaji’s work clothes. The marks of someone dragging something heavy, walking backward.'},
}});

/* =========================================================
   Investigation phases
   ========================================================= */
defCase('file10',{EV_PHASE:{
  record:0, broStmt:0, lighter:0, sakakiWord:0, maigo:0, alarm:0, lighterMark:0,
  kajiStay:1, butts:1, fireReport:1, kerosene:1,
  serial:2, noForce:2, keyTag:2,
  ledger:3, insurance:3, shiftEdit:3, kajiRescue:3, sleeve:3,
}});

/* =========================================================
   Clock: the investigation starts at 15:50. Each piece of evidence moves it on (never past 20:50).
   The seized evidence is to be thrown out at nine tomorrow morning.
   ========================================================= */
const f10Min=()=>Math.min(20*60+50,15*60+50+S.ev.length*14);
defCase('file10',{clock(){
  const m=f10Min(), left=(24+9)*60-m, p2=n=>String(n).padStart(2,'0');
  return {main:`${Math.floor(m/60)}:${p2(m%60)}`,sub:`${Math.floor(left/60)} h ${p2(left%60)} min until disposal`,warn:false,dusk:Math.min(1,(m-15*60-50)/270)};
}});
defCase('file10',{phaseBand:{
  get 1(){return {title:CASE.clock().main,sub:'— The rain is getting heavier'};},
  get 2(){return {title:CASE.clock().main,sub:'— The closing music plays across Shiomi Land'};},
  get 3(){return {title:CASE.clock().main,sub:'— Beyond the rain, the Ferris wheel lights come on'};},
}});
defCase('file10',{PHASE_MSG:{
  1:['Your brother didn’t start that fire. When it broke out, he was under the Ferris wheel. And the lighter wasn’t his.',
     '...So who was in the park that night, after closing?',
     'Ask Kaji about that night. Mori has sent for the fire department’s report. He’s re-examining what’s left of the burned things in the box, too. And take a look at the machine room door.'],
  2:['It wasn’t a cigarette. The fire started at the back, and kerosene had been poured there. ...Somebody set it.',
     'That autumn, there was a string of kerosene arsons in the harbor town. Komatsu in admin keeps the old newspapers.',
     'Get Noguchi to show you the scene inspection record — what state the door was in. And Shiomi Land should have a key register.'],
  3:['It wasn’t some arsonist from outside. The door was opened with the spare key from the manager’s office.',
     '...Who could have taken that key?',
     'The office in the park building should have the old account books and the insurance binders. Talk to Kaji once more. And Mori is re-examining your brother’s jacket.'],
}});
defCase('file10',{finalOpen:[
  'Back up every claim in Deduction 4 with evidence. Open the Case Board.',
  '...Before nine tomorrow morning.',
]});

defCase('file10',{EVHINT:{
  record:'Noguchi pulled the old custody record from the records room.',
  broStmt:'I left a copy of the file on your desk. Your brother’s statement is in there.',
  lighter:'The evidence box is on the island desk. Start by looking inside.',
  sakakiWord:'What settled it back then? Okochi has the statements.',
  maigo:'That night, a child was taken in under the Ferris wheel. There should be a record in the Shiomi Land office building. The shelf in the office.',
  alarm:'What time did the fire start? Have Noguchi get the fire department’s dispatch log.',
  lighterMark:'There may be something under the soot on that lighter. Show it to Mori.',
  kajiStay:'Who was in the park after closing that night? Kaji, the wheel operator, has been there forty years.',
  butts:'Go and look at the machine room entrance at Shiomi Land.',
  fireReport:'Where in the machine room did the fire start? Mori has sent for the fire report.',
  kerosene:'There’s a charred scrap of cloth in the evidence box, too. Mori is re-examining it.',
  serial:'Check what was going on in the harbor town that autumn, in the papers. Komatsu in admin keeps them.',
  noForce:'What state was the machine room door in? Get Noguchi to show you the scene inspection record.',
  keyTag:'Whose key is the one in the evidence box? The park office should have a key register.',
  ledger:'I want to know how Shiomi Land was doing for money that year. The old account books are in the office.',
  insurance:'Who gained from that fire? There may be insurance papers in the office binders.',
  shiftEdit:'Is that night’s shift sheet still around? Ask Kaji again.',
  kajiRescue:'Kaji said he “doesn’t remember” what happened in the smoke. ...Ask him again.',
  sleeve:'Your brother’s jacket is in the evidence box. Have Mori examine it again.',
}});
