/* Data: FILE.10 people at the scene (NPCs) (English) */
'use strict';

/* Twenty years ago, the boy taken into custody was your brother (13). You were six.
   Takizawa never lies. He says nothing, on his own, about the nine pieces of curious evidence or about Miyoshi (not until after the confession).
   The protagonist never says "I" about themself in narration, and is never given a gender. The brother calls you "the kid". */
const f10Proven=()=>{const h=HYPS.find(x=>x.id==='h4'); return !!h&&hypStatus(h)==='proven';};

defCase('file10',{NPCS:{
  /* Takizawa: Major Crimes. Hints */
  takizawa:{map:'office',x:6,y:5,dir:'right',name:'Takizawa',look:LOOK.takizawa,talk:talkTakizawa,alert:()=>false},

  /* Okochi: Major Crimes. The old statements */
  okochi:{map:'office',x:11,y:2,dir:'down',name:'Okochi (Inspector)',look:LOOK.okochi,alert:()=>findable('sakakiWord'),talk(){
    if(findable('sakakiWord')){
      say('Okochi','...The Shiomi Land case. Takizawa told me.');
      say('Okochi','Here are the statements from back then. This is what got the boy taken into custody.');
      sys('The statement of the manager, Sakaki. “A little after nine I went out on my rounds, and a boy came running out of the machine room with a lighter in his hand. Right after that, smoke went up.”');
      say('Okochi','An eyewitness — the manager. Soot on the boy’s hands. A lighter in front of the door. ...The investigators back then decided that was enough.');
      say('Okochi','Rookie. This one’s family. Don’t let it cloud your eyes. Nobody believes evidence found with clouded eyes.');
      give('sakakiWord');
    }else if(f10Proven()){
      say('Okochi','...I’ve kept the interrogation room free. Mr. Sakaki has agreed to come in voluntarily.');
    }else if(phase()>=3){
      say('Okochi','Insurance. Account books. ...And nobody looked at any of it twenty years ago?','think');
    }else if(phase()>=1){
      say('Okochi','So the manager’s statement is starting to crack. ...Break testimony with evidence. That’s the way.');
    }else if(!S.flags.okochiMet){
      S.flags.okochiMet=1;
      say('Okochi','Okochi. ...A last check of the seized evidence before it’s disposed of. That’s what Takizawa told me.');
      say('Okochi','Nine tomorrow morning. I can’t wait any longer than that.');
    }else{
      say('Okochi','You look pale. ...Not that telling you will make you rest.');
    }
  }},

  /* Mori: forensics. Beside the evidence box. Engraving, report, cloth, jacket */
  mori:{map:'office',x:12,y:8,dir:'left',name:'Mori (Forensics)',look:LOOK.mori,
    alert:()=>(findable('lighterMark')&&has('lighter'))||findable('fireReport')||findable('kerosene')||findable('sleeve'),talk(){
    if(findable('lighterMark')&&has('lighter')){
      say('Mori','I tried cleaning the soot off that seized lighter. ...Rookie, look at this.','surprise');
      sys('On the metal, black a moment ago, an engraving has appeared. “Shiomi Land — 30th Anniversary — No.1.”');
      say('Mori','I asked Shiomi Land. It’s a keepsake from the park’s thirtieth anniversary. They gave numbered ones to the senior staff.');
      say('Mori','No.1 was... the manager’s. Not the kind of thing a thirteen-year-old would be carrying.');
      give('lighterMark');
    }else if(findable('fireReport')){
      say('Mori','I got the old fire investigation report from the fire department.');
      say('Mori','The fire started at the back of the machine room. Behind the hydraulic pump. That’s where the burning is worst; it spread from there.');
      say('Mori','That’s more than five meters from the ashtray can by the door.','think');
      give('fireReport');
    }else if(findable('kerosene')){
      say('Mori','The charred cloth from the evidence box — the one found behind the pump. I re-tested it.');
      say('Mori','...Kerosene.','surprise');
      say('Mori','Nothing like the hydraulic fluid the machinery uses. There’s no way kerosene soaks into a cloth back there by itself. ...Somebody poured it.');
      give('kerosene');
    }else if(findable('sleeve')){
      say('Mori','I re-examined the boy’s jacket. ...Rookie, could you take a look?');
      say('Mori','The soot on both sleeves is where he held his arms over his mouth and nose. Those are the sleeves of someone who walked into the smoke on purpose.');
      say('Mori','And the back and the sides. Scuff marks, and navy cotton fibers. ...The same fibers as Kaji’s work clothes.');
      say('Mori','Marks from dragging something heavy, walking backward. A thirteen-year-old, dragging a grown man.','sad');
      give('sleeve');
    }else if(findable('lighterMark')){
      say('Mori','Have you looked in the evidence box yet? There’s a lighter in there. I think there might be something under the soot.');
    }else if(f10Proven()){
      say('Mori','Twenty years of soot is surprisingly honest. ...It stayed there for us.');
    }else if(phase()>=2){
      say('Mori','Amazing that evidence from twenty years ago is still around. Looks like somebody filed to extend its storage every year.','think');
    }else if(!S.flags.moriMet){
      S.flags.moriMet=1;
      say('Mori','Mori, forensics. Takizawa asked me to go back over the evidence box.');
      say('Mori','Things forensics couldn’t see twenty years ago, we might be able to see now. ...Leave it to me.');
    }else{
      say('Mori','Burned things remember a lot, in their own burned way.');
    }
  }},

  /* Noguchi: Major Crimes. Custody record, alarm, scene inspection */
  noguchi:{map:'office',x:4,y:10,dir:'up',name:'Noguchi (Officer)',look:LOOK.noguchi,
    alert:()=>findable('record')||findable('alarm')||findable('noForce'),talk(){
    if(findable('record')){
      say('Noguchi','I’ve brought it up from the records room! ...The custody record from twenty years ago.');
      sys('“October 12, 21:20. Thirteen-year-old boy taken into custody outside the Ferris wheel machine room, Shiomi Land. Soot on both hands and jacket sleeves. Suspected of setting fire to the machine room.”');
      sys('“Officer in charge: Miyoshi, Juvenile Division.” In the remarks, in the same hand: “Denies it consistently. Needs further investigation.”');
      say('Noguchi','The officer in charge had very neat handwriting. ...I wonder if anyone ever actually read these remarks.','sad');
      give('record');
    }else if(findable('alarm')){
      say('Noguchi','I’ve got the fire department’s dispatch log too!');
      say('Noguchi','The fire alarm in the machine room went off at 21:04. The call came in at 21:09, from the Shiomi Land office building!');
      say('Noguchi','The fire department says the fire probably started a few minutes before the alarm went off.');
      give('alarm');
    }else if(findable('noForce')){
      say('Noguchi','The scene inspection record from back then! I’ll read out the part about the machine room door.');
      sys('“No signs of forcing on the door. Key still in the lock. Key believed to belong to the wheel operator.”');
      say('Noguchi','That key’s in the evidence box too, tag and all!');
      give('noForce');
    }else if(f10Proven()){
      say('Noguchi','...I don’t know what to say.','sad');
      say('Noguchi','But I’ll take that box off the nine o’clock disposal list myself!');
    }else if(!S.flags.noguchiMet){
      S.flags.noguchiMet=1;
      say('Noguchi','Officer Noguchi, reporting! ...Today, just tell me what you need. The records room, the fire department — I’ll run anywhere.');
    }else{
      const l=['It just won’t stop raining...','I’ve still got the key to the records room. Just say the word!'];
      say('Noguchi',l[S.ev.length%l.length]);
    }
  }},

  /* Komatsu: admin. The old newspapers */
  komatsu:{map:'office',x:16,y:11,dir:'left',name:'Komatsu (Admin)',look:LOOK.komatsu,alert:()=>findable('serial'),talk(){
    if(findable('serial')){
      say('Komatsu','Newspapers from twenty years ago? We have them, in the admin archive. Not the reduced-size editions — the real thing.');
      sys('Komatsu comes back hugging a bundle of yellowed newspapers. “Another Arson in Harbor Town — Kerosene Poured, Shed Burns Down — Fourth This Autumn.”');
      say('Komatsu','At first the papers called the Shiomi Land fire “another in the string of arsons,” too. Then the next day it was “Boy Taken Into Custody.”');
      say('Komatsu','...Back then, everyone was relieved, you know. That they’d found who did it.','sad');
      give('serial');
    }else if(f10Proven()){
      say('Komatsu','I’ll make some tea. ...It’s going to be a long night.');
    }else{
      const l=['Rice cracker? ...They go soft on rainy days, though.','It’s cold today. Shall I lend you a lap blanket?'];
      say('Komatsu',l[S.ev.length%l.length]);
    }
  }},

  /* ---------- Shiomi Land ---------- */

  /* Kaji: wheel operator. In front of the control booth. That night */
  kaji:{map:'wheelR',x:7,y:6,dir:'right',name:'Kaji (Wheel Operator)',look:LOOK.kaji,
    alert:()=>findable('kajiStay')||findable('kajiRescue'),talk(){
    if(findable('kajiStay')){
      say('Kaji','The machine room fire, twenty years back? ...Ah, I’ll never forget it. I was in there.','uneasy');
      say('Kaji','That night the manager told me, “It’s raining. No need for anyone to stay late. Go home.”');
      say('Kaji','But if you don’t get the rain covers on the gondolas, the seats end up soaked. So I stayed.');
      say('Kaji','Around 20:40. I finished the covers and had a smoke by the machine room door. Then I went in and got up on the inspection platform to check the motor.');
      say('Kaji','...After that, I don’t really remember. When I woke up, I was in the hospital.','sad');
      give('kajiStay');
    }else if(findable('kajiRescue')){
      say(ME,'Mr. Kaji. ...The thirteen-year-old boy taken into custody outside the machine room that night is my brother.');
      say('Kaji','...What did you say?','surprise');
      say('Kaji','I see. ...So he was your brother.');
      say('Kaji','...When I said I don’t remember, that was a lie. I remember. Every day, for twenty years.');
      say('Kaji','Up on the platform, I smelled something like kerosene. Smoke came up from below. I tried to climb down, and my foot slipped.');
      say('Kaji','Next thing I knew, I was being dragged through the smoke by a pair of skinny arms. “Mister, hang on!” ...It was a child’s voice.');
      say('Kaji','Three weeks in the hospital, and when I came back, the case was all wrapped up. I told them it was that boy who saved me. They said, “Since when does the kid who set a fire save the man inside?”','sad');
      say('Kaji','Just one detective came to the hospital to hear me out. Wrote it all down in a notebook, in neat handwriting. ...And that was the end of it.');
      say('Kaji','The shift sheet from that night is in my locker, in the staff room in the office building. ...Twenty years, and I couldn’t throw it away.');
      give('kajiRescue');
    }else if(f10Proven()){
      say('Kaji','...I’ll keep the control booth open. Tell your brother to come by any time.');
    }else if(phase()>=3){
      say('Kaji','...I was just wondering if that boy back then might’ve been your brother. Never mind.','uneasy');
    }else if(phase()>=2){
      say('Kaji','The machine room key? There’s the main key, on the ring at my belt. The spare’s in the manager’s office. ...Always been the rule.');
    }else if(phase()>=1){
      say('Kaji','After the fire, the wheel got a whole new renovation. ...Funny thing. That fire is what kept this old girl alive.');
    }else if(!S.flags.kajiMet){
      S.flags.kajiMet=1;
      say('Kaji','Kaji, wheel operator. ...Oh, it’s you. Thanks for your help with young Minato.');
      say('Kaji','It’s raining till closing today. Not a single customer.');
    }else{
      say('Kaji','The wheel’s nice and quiet on a rainy day. ...The lights, though — I turn them on every night. Till nine.');
    }
  }},

  /* Sakaki: Shiomi Land adviser (then the manager). In the reception room. Gives no evidence */
  sakaki:{map:'parkOffice',x:14,y:3,dir:'right',name:'Sakaki (Adviser)',look:LOOK.sakaki,alert:()=>false,talk(){
    if(f10Proven()){
      say('Sakaki','...To the station? Voluntarily, you say. ...Very well.','uneasy');
    }else if(phase()>=3){
      say('Sakaki','Account books? Insurance? ...Detective, this was twenty years ago.','uneasy');
      say('Sakaki','I saw it with my own eyes. What more could you need?');
    }else if(phase()>=2){
      say('Sakaki','The papers said at the time that it might have been the firebug. ...But I saw it, you understand.');
    }else if(phase()>=1){
      say('Sakaki','You mustn’t take what Kaji says at face value. The man breathed in all that smoke. He doesn’t remember a thing.');
    }else if(!S.flags.sakakiMet){
      S.flags.sakakiMet=1;
      say('Sakaki','I’m Sakaki, adviser to Shiomi Land. I stepped down as manager fifteen years ago.');
      say('Sakaki','The fire twenty years ago? ...Ah, a sad business. A child playing with fire. I saw it with my own eyes.');
      say('Sakaki','He came flying out of the machine room, lighter in his fist. ...I’ll never forget the look on his face.');
    }else{
      const l=['What is there left to investigate now? ...The boy must be a grown man by now.','After that fire, the wheel was splendidly reborn. My last piece of work here.'];
      say('Sakaki',l[S.ev.length%l.length]);
    }
  }},
}});
