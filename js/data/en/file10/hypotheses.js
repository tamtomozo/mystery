/* Data: FILE.10 deductions (English) */
'use strict';

/* =========================================================
   Deductions (assembled in order as evidence comes together)
   ① not your brother (he was under the wheel when the fire started; the lighter was the manager's)
   ② not a cigarette (the fire started at the back, with kerosene)
   ③ not an arsonist from outside (the door was opened with the spare key from the manager's office) → ④ who, how and why
   ========================================================= */
defCase('file10',{HYPS:[
  {id:'h1',no:'①',title:'The Brother Theory',requires:['record','broStmt','lighter','sakakiWord'],
   summary:'A rainy night, twenty years ago. After closing, a thirteen-year-old boy — your brother — slipped into Shiomi Land through a gap in the fence on the sea side. He got into the Ferris wheel machine room, played with a lighter, and started a fire. The manager, Sakaki, saw the boy run out of the machine room with a lighter in his hand. The boy’s hands and sleeves were covered in soot.',
   hint:'That was how it was closed back then. ...But where was your brother when the fire broke out? And was that lighter really his?',
   claims:[
     {t:'Your brother sneaked into Shiomi Land after closing',truth:true,ev:['broStmt'],why:'“We got in through a gap in the fence.” He said so himself.'},
     {t:'Your brother had soot on his hands and sleeves',truth:true,ev:['record'],why:'The custody record. Soot on both hands and on his jacket sleeves.'},
     {t:'A lighter was lying in front of the machine room door',truth:true,ev:['lighter'],why:'A scorched metal oil lighter. It’s still in the evidence box.'},
     {t:'Your brother brought the lighter in with him',truth:false,ev:['lighterMark'],why:'Under the soot: “30th Anniversary — No.1.” A keepsake given to the senior staff, and No.1 was the manager’s. It was never a thirteen-year-old’s!'},
     {t:'Your brother set fire to the machine room',truth:false,ev:['maigo','alarm'],why:'Until the wheel lights went out at nine, your brother was under the Ferris wheel. The fire started a few minutes before the alarm went off at 21:04. Your brother only ran off after the smoke appeared!'},
   ]},
  {id:'h2',no:'②',title:'The Accident Theory',requires:['kajiStay','butts','fireReport'],
   summary:'That night, Kaji, the wheel operator, stayed on after closing to put the rain covers on the gondolas. He had a smoke at the machine room door, then went inside. The embers from his cigarette caught, and fire spread through the machine room. Kaji was overcome by the smoke and collapsed. Nobody’s fault — just a careless cigarette. The boy only happened to be there.',
   hint:'If it was a careless cigarette, nobody’s to blame. ...But where did the fire start? Take another look at what’s left of the burned things in the box, too.',
   claims:[
     {t:'Kaji stayed in the park after closing',truth:true,ev:['kajiStay'],why:'He was told to go home, but stayed to put the rain covers on the gondolas.'},
     {t:'Kaji had a smoke at the machine room door',truth:true,ev:['butts','kajiStay'],why:'Around 20:40, he had a smoke by the ashtray can at the entrance, then went inside.'},
     {t:'The fire spread from the back of the machine room',truth:true,ev:['fireReport'],why:'The worst burning is behind the hydraulic pump, at the back.'},
     {t:'Kaji’s cigarette set things alight',truth:false,ev:['kerosene','fireReport'],why:'The fire started more than five meters back from the ashtray can. And the charred cloth found there was soaked in kerosene. That was no cigarette. Someone poured kerosene and set it alight!'},
   ]},
  {id:'h3',no:'③',title:'The Serial Arsonist Theory',requires:['serial','kerosene','noForce'],
   summary:'That autumn, there was a string of kerosene arsons in the harbor town. The same culprit got into Shiomi Land after closing, poured kerosene at the back of the machine room, and set it alight, then got away under cover of the rain. The boy was just unlucky enough to be there.',
   hint:'If it was a roving firebug, that makes things simple. ...But how did he get into the machine room?',
   claims:[
     {t:'That autumn, there was a string of kerosene arsons in the harbor town',truth:true,ev:['serial'],why:'Four arsons, all at night. The culprit was never caught.'},
     {t:'The machine room fire was also started with kerosene',truth:true,ev:['kerosene'],why:'Kerosene in the charred cloth from behind the hydraulic pump.'},
     {t:'The machine room door was opened with a key',truth:true,ev:['noForce'],why:'No signs of forcing, and the key was still in the lock.'},
     {t:'An arsonist from outside got hold of the machine room key',truth:false,ev:['keyTag'],why:'The key in the lock was the “Machine Room (Spare).” The spare was kept in the desk drawer in the manager’s office. No outsider could have taken it from the manager’s office after closing!'},
   ]},
  // Claims 2 and 4 have blanks ({} — see slot in js/game/board.js). {1} {3} in the summary stay blank until that claim is supported
  {id:'h4',no:'④',title:'The Sakaki Theory',requires:['ledger','insurance','shiftEdit','keyTag','kajiRescue','sleeve'],final:true,
   summary:'Shiomi Land was in the red, with no money to renovate the Ferris wheel. A month before the fire, the manager, Sakaki, raised the fire insurance on the machine room to {1}, and on that night he rewrote the shift sheet so that no one would stay late. After closing, he opened the machine room with the spare key from the {3}, poured kerosene at the back, and set it alight with his anniversary lighter. But inside the machine room was Kaji, who had stayed on even after being told to go home. The one who carried Kaji out of the smoke was your thirteen-year-old brother, who came running from under the Ferris wheel. Sakaki pointed at the soot-covered boy and said, “He did it.”',
   claims:[
     {t:'Shiomi Land was in the red, with no money to renovate the Ferris wheel',truth:true,ev:['ledger'],why:'Deep in the red that year. The wheel renovation: “Postponed — no prospect of funding.”'},
     {t:'A month before the fire, Sakaki raised the machine room’s fire insurance to {}',slot:{choices:['double','triple','ten times'],answer:'triple'},truth:true,ev:['insurance'],why:'The paperwork was done by the manager, Sakaki. After the fire, the insurance money paid for the wheel’s renovation.'},
     {t:'Sakaki rewrote the shift sheet so no one would stay that night',truth:true,ev:['shiftEdit','kajiStay'],why:'“Kaji” struck out of the late duty column and replaced with “None,” with Sakaki’s seal beside it. Kaji had been told to go home.'},
     {t:'The machine room was opened with the spare key from the {}',slot:{choices:['wheel operator','general office','manager’s office'],answer:'manager’s office'},truth:true,ev:['keyTag','noForce'],why:'The key left in the lock was the “Machine Room (Spare),” kept in the desk drawer in the manager’s office.'},
     {t:'It was Sakaki who poured the kerosene and lit it with his anniversary lighter',truth:true,ev:['lighterMark','kerosene'],why:'The lighter in front of the door was “30th Anniversary — No.1.” The manager’s own.'},
     {t:'Your brother carried Kaji out of the smoke',truth:true,ev:['sleeve','kajiRescue'],why:'The soot on his sleeves is where he covered his mouth with his arms. On his back and sides, navy fibers from Kaji’s work clothes. Kaji remembers being dragged through the smoke by “a pair of skinny arms.”'},
   ]},
]});
