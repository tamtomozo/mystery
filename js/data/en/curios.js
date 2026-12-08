/* Data: curious evidence (English) */
'use strict';

/* =========================================================
   Curious evidence: each case hides one piece of evidence that has nothing to do with the case itself (js/game/curio.js)
   Find all nine, and they connect into one line — a rainy night twenty years ago — and FILE.10 is added.
   Same hiding places as the Japanese version (js/data/curios.js). find() starts with that spot's usual line.
   Written so they make sense in any order: none of them mentions another.
   hint: when replaying a solved case, Takizawa drops this hint about the hiding place (talkTakizawa in js/data/common.js).
   ========================================================= */
defCase('file01',{CURIO:{map:'study',x:2,y:1,
  hint:'By the way, rookie. There was some odd scrap of paper tucked in the business-book shelf here. ...Probably nothing to do with the case.',
  name:'Old Newspaper Clipping',
  desc:'Tucked between the business books: a local newspaper clipping from twenty years ago. “Lost child found on a rainy night — by an off-duty detective.” The child in the photo holds a red umbrella, but the face is lost in a crease.',
  find(){
    say(ME,'A bookcase crammed with business books.');
    say(ME,'...A yellowed scrap of paper is sticking out from between two of them.');
    sys('A local newspaper clipping from twenty years ago. “Lost child found on a rainy night — by an off-duty detective.”');
    say(ME,'The child in the photo is holding a red umbrella. The face is lost in a crease.');
    say(ME,'...It has nothing to do with the case. So why can’t I look away?');
  }}});

defCase('file02',{CURIO:{map:'gallery',x:18,y:12,
  hint:'By the way, there was an old notebook sitting under the shop register. ...Nothing to do with the case. Take a look if you feel like it.',
  name:'Old Guest Book',
  desc:'Under the shop register: a visitors’ book from twenty years ago. In a child’s big letters: “i hope i see the detective with the red umbrella again.” The name line is blank.',
  find(){
    say(ME,'The shop register. Nothing’s been sold yet — the exhibition hasn’t opened.');
    say(ME,'...On the shelf under the register, an old notebook. The cover says “To Our Visitors.”');
    sys('A visitors’ book from twenty years ago. On one page, in a child’s big letters: “i hope i see the detective with the red umbrella again.”');
    say(ME,'The name line is blank.');
    say(ME,'The detective with the red umbrella. ...When you were small, that was what you called someone.');
  }}});

defCase('file03',{CURIO:{map:'office',x:5,y:7,
  hint:'By the way, rookie. Have you opened your desk drawer yet today? ...Nothing to do with the case, mind you.',
  name:'Envelope With No Sender',
  desc:'An envelope that turned up in your desk drawer. Inside, one old photo: in front of a police box on a rainy night, a child with a red umbrella clutches the hem of someone’s coat. On the back, in neat handwriting: “Do you remember?”',
  find(){
    say(ME,'Your desk. The FILE.02 files are still piled high.');
    say(ME,'...There’s an envelope in the drawer I’ve never seen before. No address. No sender.');
    sys('Inside, one old photo. In front of a police box on a rainy night, a child with a red umbrella clutches the hem of someone’s coat.');
    say(ME,'The person in the coat is cut off at the edge of the photo.');
    sys('On the back, in neat handwriting: “Do you remember?”');
    say(ME,'...Who put this here? And when?');
  }}});

defCase('file04',{CURIO:{map:'dojo',x:18,y:1,
  hint:'By the way, there was one old sheet pinned underneath the children’s work. ...Strangely faded.',
  name:'Faded New Year Calligraphy',
  desc:'Pinned beneath the children’s works: one old, faded sheet. Dated New Year’s, twenty years ago, in an unsteady hand: “Promise.” Only the name has been cut away.',
  find(){
    say(ME,'The children’s works are pinned up: “dream,” “flower,” “friends.”');
    say(ME,'...At the very bottom, one sheet is pinned underneath the others. It’s badly faded.');
    sys('Dated New Year’s, twenty years ago. In an unsteady hand: “Promise.” Only the name has been cut away.');
    say(ME,'A promise... Between whom? About what?');
  }}});

defCase('file05',{CURIO:{map:'school',x:7,y:1,
  hint:'By the way, the staff-room copier. There was an original left under the lid. ...Not the closing-ceremony invitation, either.',
  name:'Copy of a Transfer Record',
  desc:'Left on the copier glass: a copy of a pupil transfer record from twenty years ago. The child’s name is blacked out, and the guardian line is blank. The only note: “Taken in by: a member of the prefectural police.”',
  find(){
    say(ME,'The copier. A run of ceremony invitations has stopped halfway through.');
    say(ME,'...Under the lid, someone left a copy of an old document on the glass.');
    sys('A pupil transfer record from twenty years ago. The child’s name is blacked out. The guardian line is blank.');
    sys('One note in the margin: “Taken in by: a member of the prefectural police.”');
    say(ME,'...Did it get mixed in with the papers they’re clearing out?');
  }}});

defCase('file06',{CURIO:{map:'theater',x:18,y:1,
  hint:'By the way, there was a scrap of paper wedged in the curtain cleat in the stage wing. ...Too dark to make out.',
  name:'Two Old Ticket Stubs',
  desc:'Wedged into the curtain cleat in the stage wing: two Ginseiza ticket stubs from twenty years ago. “Adult ×1,” “Child ×1,” for a children’s animated film. On the back, in pencil: “after the rain.”',
  find(){
    say(ME,'The wing of the stage. The rope for the old main curtain is wound around a cleat on the wall.');
    say(ME,'...Two small slips of paper are wedged into the gap behind the cleat.');
    sys('Ginseiza ticket stubs from twenty years ago. “Adult ×1,” “Child ×1.” A showing of a children’s animated film.');
    sys('On the back, in pencil: “after the rain.”');
    say(ME,'An adult and a child... Someone brought someone here.');
  }}});

defCase('file07',{CURIO:{map:'parkOffice',x:5,y:1,
  hint:'By the way, there was a very old binder mixed in on the office filing cabinet. Right next to “Lost Property.”',
  name:'Lost Child Record',
  desc:'Filed next to “Lost Property”: a lost-child record from twenty years ago. On a rainy night, after closing, a child with a red umbrella was found under the Ferris wheel. No guardian came, so an off-duty detective took the child. The detective’s signature has been torn out.',
  find(){
    say(ME,'A filing cabinet. “Inspections,” “Lost Property,” “Group Bookings.”');
    say(ME,'...Next to “Lost Property,” a binder with a faded spine: “Lost Child Records.”');
    sys('A rainy night, twenty years ago. After closing, one child found under the Ferris wheel. Belongings: one red umbrella.');
    sys('No guardian came. An off-duty detective who was there took the child. — Only the detective’s signature has been torn out.');
    say(ME,'...Under the Ferris wheel. A red umbrella.');
    say(ME,'Why does this make my chest tighten like this?');
  }}});

defCase('file08',{CURIO:{map:'honkan',x:1,y:10,
  hint:'By the way, a scrap of paper was sticking out of the “Board Meetings” binder in the main building’s filing cabinet.',
  name:'Old Repair Slip',
  desc:'Mixed into the “Board Meetings” binder: a fountain-pen repair slip from twenty years ago. The job was an engraving on the barrel: “Show it with evidence.” The customer’s name has blurred into the ink.',
  find(){
    say(ME,'A filing cabinet. “Board Meetings,” “Shareholders,” “Daito Stationery.”');
    say(ME,'...A small slip falls out from between the pages of “Board Meetings.”');
    sys('A repair slip from twenty years ago. The job: an engraving on the barrel of a fountain pen. The words: “Show it with evidence.”');
    sys('The customer’s name has blurred into the ink. It can’t be read.');
    say(ME,'Show it with evidence... That’s what Takizawa always says.');
  }}});

defCase('file09',{CURIO:{map:'sakura',x:11,y:10,
  hint:'By the way, that umbrella box next to the vending machine. ...There was one very old umbrella mixed in.',
  name:'Child’s Red Umbrella',
  desc:'In the neighborhood umbrella box beside the vending machine: an old child’s red umbrella. The tag on the handle, in neat handwriting: “Held for the owner — until they come for it.” The tag has been rewritten many times; the oldest date is twenty years ago.',
  find(){
    say(ME,'A vending machine. One “sold out” light is on.');
    say(ME,'...Beside it, the neighborhood “borrow an umbrella” box. Among the plastic umbrellas, one small red one.');
    sys('An old child’s umbrella. A tag is tied to the handle. In neat handwriting: “Held for the owner — until they come for it.”');
    sys('The tag has been rewritten many times. The oldest date is twenty years ago.');
    say(ME,'...I know this umbrella.');
  }}});
