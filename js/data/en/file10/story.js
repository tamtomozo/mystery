/* Data: FILE.10 story (opening, Takizawa's lines, interrogation intro, confession, ending) (English) */
'use strict';

/* The detective with the red umbrella is Miyoshi of the Juvenile Division. Miyoshi gathered and kept the nine pieces of curious evidence;
   at Miyoshi's request, Takizawa left them at your crime scenes. That is revealed only after the confession. */
defCase('file10',{
  saveKey:'hidden-truth-file10-save',
  start:['office',7,5,'left'],
  // Prologue (shown only when starting the case from the beginning. js/ui/prologue.js)
  prologue:{
    prehead:'For everyone who still remembers the one adult who believed them.',
    catch:'The evidence from a fire twenty years ago<br>will be thrown out tomorrow morning.',
    deck:[
      'A rainy autumn night, twenty years ago. At Shiomi Land, an amusement park in a harbor town, fire broke out in the Ferris wheel machine room.<br>The one taken into custody on the spot was a thirteen-year-old boy. — <b>Your brother</b>.',
      'Nine pieces of curious evidence, left one at a time at nine crime scenes. An old clipping, a lost child record, a red umbrella.<br>And today, in the police warehouse, the box of evidence from that night appeared on the disposal list.',
    ],
    lead:[
      'As a rookie detective, you face your own case from twenty years ago.',
      'The custody record, a scorched lighter, a small jacket covered in soot.<br>Break down the old conclusion, one piece of evidence at a time.',
      'When you finally stand beneath the Ferris wheel in the rain, you will learn<br>what your brother was really doing that night.',
    ],
  },
  intro(){
    sys('— October, a Thursday. 15:50. Prefectural Police HQ, Major Crimes. A cold rain has been falling since morning.');
    say('Takizawa','Rookie. ...Got a minute?');
    sys('Takizawa sets a sheet of paper on the desk. “Seized Evidence — Scheduled for Disposal.”');
    say('Takizawa','It’s the list of seized evidence in the police warehouse whose storage period has run out. It all gets disposed of at nine tomorrow morning.');
    say('Takizawa','This is on it.');
    sys('“20 Years Ago — October 12 — Shiomi Land Machine Room Fire (Juvenile Case) — All Seized Items”');
    say(ME,'...October 12.');
    say(ME,'I know that date. My sixth birthday. A rainy night. ...The night my brother didn’t come home.');
    say(ME,'Shiomi Land. ...So that was the Ferris wheel, that night.','surprise');
    say(ME,'The red umbrella. The lost child record. All that curious evidence left at nine crime scenes —');
    say('Takizawa','...Yeah. It’s your brother’s case.');
    say('Takizawa','Every year, someone filed a “storage extension” for this box, and it’s stayed in the warehouse for twenty years. But twenty years is the limit on extensions. It can’t be extended again.');
    say('Takizawa','By rights, I can’t let you near a case involving your own family. ...But this isn’t an investigation. It’s a check on seized evidence before disposal. That’s how I put it to Okochi, too.');
    say('Takizawa','Noguchi’s pulled the old file from the records room. The evidence box is on the island desk.');
    say('Takizawa','There’s time until nine tomorrow morning. ...Rookie. Prove it with evidence.');
  },
  hint0:'Get Noguchi to bring you the old file. The evidence box is on the island desk. Okochi has the statements that settled it back then.',
  finalIntro:'Sakaki, the manager back then... huh. But the key parts are blank. You pick the words, and fill them in with evidence. Back up every claim — before nine tomorrow morning.',
  provenLine:'...Sakaki, then. He’s an adviser at Shiomi Land now. He’s agreed to come in voluntarily. ...The interrogation room.',
  goTak:'Report to Takizawa.',

  suspect:'Sakaki',
  interroBand:{title:'That Night',sub:'Prefectural Police HQ — Interrogation Room'},
  interroIntro(){
    say('Okochi','Okochi, Major Crimes. Mr. Sakaki, we’d like to hear from you about the fire at Shiomi Land twenty years ago. This is voluntary. You’re free to leave at any time.');
    say('Sakaki','...I have nothing to say. I only told them what I saw.');
    say('Okochi','(Quietly) Rookie. This one’s family. By rights, I shouldn’t let you in this room.');
    say('Okochi','(Quietly) But you’re the one who gathered the evidence. You answer him, with the evidence. ...Don’t let it cloud your eyes.');
  },
  interroNg:['...I wouldn’t know.','...And what of it?','...That was twenty years ago.'],
  confession(){
    say('Sakaki','.........');
    say('Sakaki','...That year, Shiomi Land was nearly finished. If we couldn’t fix the Ferris wheel, we wouldn’t see another spring. The bank wouldn’t say yes.');
    say('Sakaki','If one old machine room burned, the insurance would bring the whole wheel back to life. A machine room, at night. No one would get hurt. ...That’s what I thought.');
    say('Sakaki','I set the late duty to “None,” and after closing I let myself into the machine room with the spare key. I poured the kerosene and lit it. ...It never crossed my mind that Kaji was up on the inspection platform.');
    say('Sakaki','I dropped the lighter as I ran. By the time I noticed, the alarm was already going.');
    say('Sakaki','When I went back... that boy was dragging Kaji out to the shrubs. His face black with soot, shouting, “Mister, hang on!”','sad');
    say('Okochi','And so you pointed at him.');
    say('Sakaki','...A child would get off lightly. Even if he went to a facility, he’d be out soon enough. If I were caught, Shiomi Land would be finished. ...That’s what I told myself.','sad');
    say('Sakaki','Twenty years. Every time I watched that wheel turn, I saw his face.');
    say('Okochi','Mr. Sakaki. After that fire, the boy’s family couldn’t stay in that town.');
    say('Okochi','The boy had a six-year-old sibling. The child who stood under the Ferris wheel that night with a red umbrella, waiting all that time for their brother.');
    say('Okochi','...Sitting in front of you right now.');
    say('Sakaki','...!','surprise');
    sys('For a long time, Sakaki looked at your face. Then he bowed so deeply his forehead nearly touched the table.');
    say('Sakaki','...I’m sorry.','sad');
    sys('The door of the interrogation room opened quietly. Takizawa stood there, holding an old fountain pen and an envelope.');
    say('Takizawa','Rookie. ...I’ve been keeping something for you.');
    say('Takizawa','That night, there was one detective who came running off duty and believed the boy — the only one who did. Miyoshi, from the Juvenile Division.');
    say('Takizawa','Miyoshi looked out for me when I was young, in Juvenile. “Prove it with evidence” — that was Miyoshi’s saying, first.');
    say('Takizawa','Miyoshi believed the boy was innocent. But couldn’t prove it with evidence. ...And regretted it for twenty years.');
    say('Takizawa','It was Miyoshi who filed the “storage extension” for that evidence box every year. After Miyoshi retired, I filed them instead.');
    say('Takizawa','But twenty years is the limit on extensions. This spring, from a hospital bed, Miyoshi told me:');
    say('Takizawa','“Let that child find it alone. A truth heard from someone else won’t be enough to make the kid believe in that brother completely. If the kid has become a detective who can prove things with evidence — then with the kid’s own hands.”');
    say('Takizawa','I’m the one who left the nine pieces of curious evidence at your crime scenes. Miyoshi spent twenty years gathering them, and kept them.');
    say('Takizawa','I’m sorry I kept quiet. ...But I never lied to you.','sad');
    sys('Takizawa sets the envelope in front of you. It’s addressed in neat handwriting: “To the child with the red umbrella.”');
    say('','To the child with the red umbrella.','letter');
    say('','That night, in the interview room, your brother kept saying the same thing. “I left the kid waiting under the Ferris wheel. Please, go get the kid.”','letter');
    say('','Not a word about being suspected — only about you, out in the rain. ...This boy is not lying, I thought.','letter');
    say('','Under the Ferris wheel, you were standing very still, holding a red umbrella. “My brother said wait here.”','letter');
    say('','I believed your brother. But I could not prove it with evidence. I was not good enough.','letter');
    say('','Staying close to you after that was the least I could do to make amends. I never told you my name because I did not want you to know I was the detective who took your brother away. ...I am sorry for being such a coward.','letter');
    say('','That New Year, you wrote “Promise” for your calligraphy, and then told me what it meant. “When I grow up, I’m going to be a police officer and look into my brother’s fire again.”','letter');
    say('','And you really kept that promise.','letter');
    say('','The red umbrella is in the umbrella box in Sakuragaoka, waiting until its owner comes for it.','letter');
    say('','This fountain pen is for you. It is engraved with the words I have been telling myself for twenty years.','letter');
    sys('Takizawa holds out the fountain pen. On the black barrel, a small engraving: “Prove it with evidence.”');
    say(ME,'.........');
    say('Takizawa','...You proved it. Well done.','happy');
  },
  ending:()=>`
    <h3>The Truth</h3>
    On the rainy night of October 12, twenty years ago, the one who set fire to the Ferris wheel machine room at Shiomi Land was the manager at the time, Sakaki. He wanted the fire insurance to bring back a Ferris wheel the park, deep in the red, could no longer afford to fix. A month before the fire he tripled the insurance; that night he rewrote the late duty to “None,” and let himself into the machine room with the spare key from his office.<br>
    But up on the inspection platform was Kaji, the wheel operator, who had stayed even after being told to go home. The one who dragged Kaji out of the smoke was a thirteen-year-old boy who came running from under the Ferris wheel. Sakaki pointed at the soot-covered boy and said, “He did it.”
    <h3>The Hidden Truth</h3>
    On his six-year-old sibling’s birthday, the boy had wanted to show the kid the Ferris wheel lights after closing. Even in custody, he talked less about himself than about the little one waiting in the rain.<br>
    The only one who believed him was Miyoshi of the Juvenile Division. Miyoshi found the child with the red umbrella under the Ferris wheel and stayed close to that child for years, without ever giving a name. Miyoshi engraved the regret of not being able to prove it onto a fountain pen, and guarded the evidence box for twenty years.<br>
    The curious evidence left at nine crime scenes had been gathered by Miyoshi and left there by Takizawa — so that the child from that night could reach the truth with their own hands.
    <h3>After the Rain</h3>
    A week later, a petition was filed with the family court to overturn the ruling of twenty years ago.<br>
    On a morning after the rain, one small red umbrella left the umbrella box in Sakuragaoka and went home to its owner. On the last line of the tag, you wrote: “Collected.” When Miyoshi saw the tag in the hospital room, Miyoshi smiled. “Took your time coming for it.”<br>
    That night, at Shiomi Land after closing, Kaji was in the control booth. Under the Ferris wheel, your brother looked up at the lights. “...Twenty years late, huh.”<br>
    Nine o’clock came. The lights didn’t go out. Kaji had switched off the timer.`,
});
