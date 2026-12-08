/* Data: FILE.10 places to examine (hotspots) (English) */
'use strict';

/* Every case's data shares the same globals, so function names carry f10 */

/* ---------- Getting around ---------- */
function f10ToPark(){
  ask('','Go to Shiomi Land?',[
    {label:'To Shiomi Land',fn:()=>fade(()=>setMap('wheelR',9,13,'up'))},
    {label:'Not now',fn:()=>{}}]);
}
function f10WheelGate(){
  ask('','The gate at the bottom of the plaza. Where to?',[
    {label:'To the office building',fn:()=>fade(()=>setMap('parkOffice',9,1,'down'))},
    {label:'Back to headquarters',fn:()=>fade(()=>setMap('office',9,13,'up'))},
    {label:'Not now',fn:()=>{}}]);
}
function f10ToWheel(){
  ask('','Go back to the Ferris wheel plaza?',[
    {label:'To the plaza',fn:()=>fade(()=>setMap('wheelR',9,13,'up'))},
    {label:'Not now',fn:()=>{}}]);
}
function f10OfficeFront(){
  ask('','The front entrance. Go back to headquarters?',[
    {label:'Back to headquarters',fn:()=>fade(()=>setMap('office',9,13,'up'))},
    {label:'Not now',fn:()=>{}}]);
}

/* ---------- Major Crimes ---------- */
// The evidence box on the island desk
function f10Box(){
  if(!has('lighter')){
    say(ME,'A single cardboard box on the island desk. “Seized Evidence — 20 Years Ago — Shiomi Land Machine Room Fire.” The tape has been peeled off and stuck back down many times.');
    say(ME,'I open the lid. A faint smell of burning drifts up.');
    sys('A scorched metal oil lighter. A scrap of blackened cloth. One key with a tag on it. A child’s navy jacket.');
    say(ME,'...A child’s jacket.');
    say(ME,'The lighter is caked in soot, black all over. Its label reads “Left in front of the machine room door.”');
    give('lighter');
  }else{
    say(ME,'The evidence box. The lighter, the charred cloth, the key, the navy jacket.');
    if(has('sleeve')) say(ME,'The soot on the jacket sleeves has the shape of arms held over a mouth. ...The sleeves of someone who walked into the smoke on purpose.');
    else if(phase()>=2) say(ME,'The key tag is worn thin. The writing is hard to read.');
    else{
      say(ME,'Inside the lid, copies of storage extension requests are stuck one on top of another.');
      say(ME,'The first dozen or so are in neat handwriting. The last few change to a blocky, angular hand.');
    }
  }
}
// Your desk: copies of the file (the brother's statement)
function f10Desk(){
  if(!has('broStmt')){
    say(ME,'My desk. There’s a bundle of copies from the file that Noguchi left.');
    say(ME,'At the very bottom, the boy’s statement. ...The boy’s name has been blacked out.');
    sys('“It’s the kid’s birthday. I wanted to show the kid the Ferris wheel lights after closing. We got in through a gap in the fence. I didn’t start any fire.”');
    sys('“I left the kid waiting under the Ferris wheel. It’s raining. Please, go get the kid.”');
    say(ME,'...He says the same thing, over and over, to the very end.','sad');
    give('broStmt');
  }else{
    say(ME,'My desk. The bundle of copies from the file.');
    say(ME,'“I left the kid waiting under the Ferris wheel.”');
  }
}

/* ---------- Ferris wheel plaza ---------- */
function f10Butts(){
  if(!avail('butts')){
    say(ME,'A tin can beside the machine room door. The rain is drumming on its lid.');
    return;
  }
  if(!has('butts')){
    say(ME,'The tin ashtray can beside the machine room door. Rainwater has pooled on the lid.');
    say(ME,'They say Kaji has been having his smoke here for forty years.');
    say(ME,'On the bottom of the can, in faded paint: “Showa.” ...It must have been right here at the time of the fire, twenty years ago.');
    give('butts');
  }else say(ME,'The ashtray can. It’s more than five meters from here to the back of the hydraulic pump, where the fire started.');
}
function f10Under(){
  say(ME,'Under the roof of the boarding platform. I look up at the Ferris wheel.');
  if(f10Proven()) say(ME,'Twenty years ago, I watched from here until the lights went out. My brother was right beside me.');
  else if(phase()>=1) say(ME,'...A red umbrella. The sound of rain. The lights going out, one by one. “Wait here.”');
  else say(ME,'Through the rain, the gondola lights look blurred.');
}

/* ---------- Office building ---------- */
function f10Shelf(){
  if(!has('maigo')){
    say(ME,'The document shelf in the office. “Inspection Records,” “Lost Property,” “Lost Children.”');
    say(ME,'I open the “Lost Children” binder. ...I’ve opened this binder before.');
    sys('“A rainy night. 21:40: one child taken in under the Ferris wheel, after closing. Age six. Belongings: one red umbrella. No guardian came; an off-duty detective who happened to be present took the child.”');
    say(ME,'On the next page, what the child said is written down.');
    sys('“Me and my brother watched the Ferris wheel till all the lights went out.”');
    sys('“Then there was smoke, and my brother ran that way. He said wait here.”');
    say(ME,'...The Ferris wheel lights go out at exactly nine every night. Kaji said so.');
    give('maigo');
  }else say(ME,'The lost child record. “He said wait here.”');
}
function f10KeyBook(){
  if(!avail('keyTag')){
    say(ME,'Behind the reception desk, an old key cabinet and the key register.');
    return;
  }
  if(!has('noForce')){
    say(ME,'The key register. ...I should check on the key in the evidence box first.');
    return;
  }
  if(!has('keyTag')){
    say(ME,'I page through the key register to twenty years ago.');
    sys('“Machine Room: 2 keys. Main — wheel operator (key ring at belt). Spare — manager’s office, desk drawer.”');
    say(ME,'The key from the evidence box. I read the worn tag again. ...“Machine Room (Spare).”');
    say(ME,'Kaji’s main key was on the ring at his belt that night, as always. The key in the lock was the spare.');
    give('keyTag');
  }else say(ME,'The key register. The spare key lives in the manager’s desk drawer.');
}
function f10Ledger(){
  if(!avail('ledger')){
    say(ME,'The reception desk. The Ferris wheel booking book, next to a row of old account books.');
    return;
  }
  if(!has('ledger')){
    say(ME,'I search the old account books for the year, twenty years ago.');
    sys('Red figures, page after page. In the autumn column: “Ferris wheel renovation — postponed, no prospect of funding.” The seal of the manager, Sakaki.');
    say(ME,'That year, Shiomi Land had no money to fix the wheel.');
    give('ledger');
  }else say(ME,'The old account books. The wheel renovation: “Postponed.”');
}
function f10Insurance(){
  if(!avail('insurance')){
    say(ME,'A document box by the wall, stuffed with binders of contracts.');
    return;
  }
  if(!has('insurance')){
    say(ME,'The contract binders. I pull out the “Fire Insurance” bundle.');
    sys('“Machine Room — Change of Insured Amount — Old → New (×3).” Dated exactly one month before the fire. Arranged by: Manager Sakaki.');
    say(ME,'After the fire, the insurance paid out to Shiomi Land. That money is what paid for the wheel’s renovation.');
    give('insurance');
  }else say(ME,'The fire insurance contract. Tripled, one month before the fire.');
}
function f10Locker(){
  if(!avail('shiftEdit')||!has('kajiRescue')){
    say(ME,'A staff locker with a name tag: “Kaji.” ...Better not open it without asking.');
    return;
  }
  if(!has('shiftEdit')){
    say(ME,'Kaji’s locker. The top shelf, just as he said.');
    say(ME,'Under his work clothes, a single sheet of paper in a plastic bag.');
    sys('The shift sheet for October 12, twenty years ago. The after-closing “Late Duty” column. “Kaji” struck through, and “None” beside it. Next to the correction, the seal of the manager, Sakaki.');
    say(ME,'...That night, no one was supposed to be in the park. And the one who decided that was Sakaki.');
    give('shiftEdit');
  }else say(ME,'Kaji’s locker. That day’s shift sheet was kept in here for twenty years.');
}

defCase('file10',{HS:{
  office:[
    {x:9,y:14,act:f10ToPark},
    {x:10,y:14,act(){say(ME,'The card reader by the door. ...Outside, it’s raining.');}},
    {x:5,y:7,glow:()=>!has('broStmt'),act:f10Desk},
    ...spots([[10,7],[11,7]],f10Box,()=>!has('lighter')),
    {x:2,y:7,act(){
      say(ME,'Takizawa’s desk. Today, there isn’t a single empty coffee can on it.');
      if(phase()>=2) say(ME,'On the desk, an old fountain pen. ...I’ve never seen Takizawa use it.');}},
    {x:3,y:7,act(){say(ME,'An empty seat. You can tell Noguchi spread the copies out here.');}},
    {x:9,y:7,act(){say(ME,'A senior detective’s desk. Nobody’s sitting here today.');}},
    {x:9,y:2,act(){say(ME,'Inspector Okochi’s desk. The nameplate: “Major Crimes — Inspector Okochi.”');}},
    ...spots([[1,4],[1,5]],()=>{
      say(ME,'The whiteboard with everyone’s schedule.');
      sys('Takizawa: In　/　Mori: Checking seized evidence　/　Noguchi: Records room, fire dept.');
      say(ME,'Only my row is blank.');}),
    {x:14,y:11,act(){say(ME,'Komatsu’s desk in admin. A big bag of rice crackers and a bundle of newspapers.');}},
    ...spots([[18,8],[18,9]],()=>say(ME,'The copier. Dozens of copies of the file came out of this.')),
    {x:4,y:0,act(){
      say(ME,'Through the gaps in the blinds, the city in the rain.');
      if(phase()>=2) say(ME,'Far off, the lights of the Shiomi Land Ferris wheel, blurred.');}},
    {x:1,y:13,act(){say(ME,'A potted pothos. It’s cold by the window today.');}},
  ],
  wheelR:[
    ...spots([[9,14],[10,14]],f10WheelGate),
    {x:16,y:6,glow:()=>findable('butts'),act:f10Butts},
    {x:15,y:6,act(){
      say(ME,'The iron door of the machine room. “Authorized Personnel Only.”');
      if(phase()>=2) say(ME,'The lock is new. ...Twenty years ago, the spare key was left in this door.');
      else say(ME,'Inside, the motor that turns the wheel hums low.');}},
    ...spots([[13,6],[14,6],[17,6]],()=>{
      say(ME,'The machine room wall. It must have been rebuilt after the fire; only the walls are new.');
      if(phase()>=1) say(ME,'Rain streams down the “Shiomi Land” letters on the rooftop sign.');}),
    ...spots([[8,6],[11,6]],f10Under),
    ...spots([[9,5],[10,5]],()=>{
      say(ME,'Gondola 7, held at the boarding platform.');
      say(ME,'The windows are covered in raindrops.');}),
    {x:5,y:6,act(){say(ME,'The control booth window. Even on a rainy night, the anemometer chart turns slowly.');}},
    {x:6,y:6,act(){say(ME,'The control panel. A timer: “LIGHTS — AUTO OFF 21:00.”');}},
    ...spots([[2,4],[2,5]],()=>{
      say(ME,'The plaza clock tower.');
      sys(`The hands point to ${CASE.clock().main}.`);}),
    {x:12,y:6,act(){say(ME,'The green public phone beside the platform, glowing all alone under its little rain shelter.');}},
    ...spots([[2,10],[3,10],[4,10],[4,11],[4,12],[4,13]],()=>say(ME,'The merry-go-round, under a rain cover.')),
    ...spots([[6,13],[7,13]],()=>say(ME,'The soft-serve stand. The shutter is down.')),
    ...spots([[15,11],[16,11],[17,11]],()=>say(ME,'A plaza bench, wet with rain. Nobody’s sitting there.')),
    ...spots([[13,13],[14,13],[15,13],[16,13],[17,13]],()=>say(ME,'The plaza flowerbed. The rain is knocking the petals off.')),
    {x:18,y:12,act(){
      say(ME,'The fence on the sea side. In one spot on the old fence, a new board has been nailed on.');
      if(has('broStmt')) say(ME,'“We got in through a gap in the fence.” ...So this is where he came in.');}},
  ],
  parkOffice:[
    ...spots([[9,0],[10,0]],f10ToWheel),
    ...spots([[9,14],[10,14]],f10OfficeFront),
    {x:5,y:1,glow:()=>!has('maigo'),act:f10Shelf},
    {x:3,y:1,glow:()=>findable('keyTag')&&has('noForce'),act:f10KeyBook},
    {x:2,y:1,glow:()=>findable('ledger'),act:f10Ledger},
    {x:1,y:1,glow:()=>findable('insurance'),act:f10Insurance},
    {x:4,y:13,glow:()=>findable('shiftEdit')&&has('kajiRescue'),act:f10Locker},
    ...spots([[1,13],[2,13],[3,13]],()=>say(ME,'Staff lockers. The name tags read “Soft-Serve,” “Merry-Go-Round,” “Cleaning.”')),
    ...spots([[1,7],[3,7]],()=>{
      say(ME,'The lost children’s counter. One small chair.');
      if(has('maigo')) say(ME,'Twenty years ago, someone here dried my wet hair with a towel. ...Or so it feels.');}),
    {x:14,y:1,act(){say(ME,'The reception room sofa. On the wall, a framed photo of the renovated Ferris wheel.');}},
    ...spots([[15,2],[16,2]],()=>say(ME,'The reception room table. Sakaki’s teacup sits there, gone cold.')),
    ...spots([[18,1],[18,2],[18,3]],()=>{
      say(ME,'A window. Beyond the rain, the ring of the Ferris wheel.');
      if(phase()>=3) say(ME,'The gondola lights are on.');}),
    {x:18,y:7,act(){say(ME,'A vending machine. The lamps on the “HOT” row glow dimly.');}},
    ...spots([[8,9],[11,9]],()=>say(ME,'A potted plant.')),
    ...spots([[15,11],[16,11]],()=>say(ME,'The PA room microphone, with the script for the closing announcement. “Thank you for visiting us today, in spite of the rain...”')),
  ],
}});
