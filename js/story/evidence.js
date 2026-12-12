'use strict';
// The order in which items are found is preserved in the notebook.
// Only redacted review notes and personal objects appear outside the hospital.
const evidence = {
  note: [
    'Carbon slip',
    'Ren was clearing the jam when a second copy slid out. A-17. Your student number. On the back, in Mira Bell\'s handwriting: "They paid us twice. Check the apples."',
  ],
  film: [
    'Slide index',
    'A teaching image is filed under two study visits. Same cells. Same scratches on the glass. Someone reused the picture. It cannot establish what happened to the volunteers.',
  ],
  receipt: [
    'Till receipt',
    'Behind the sticker Mira stapled two payment stubs. Each says $200. SLEEP STUDY and LONG FOLLOW-UP, six years apart. You never got the second payment. She circled pump 4.',
  ],
  token: [
    'Brass token',
    'The attendant hands you a brass token stamped 17. It opens a locker beside the pump. Inside, a cassette marked PLAY AT HOME. "She said you would remember the tune."',
  ],
  tape: [
    'Cassette',
    'Three chimes. Your own voice at nineteen: "We only agreed to one night." A woman answers, "Then why does the form say ten years?" A train rattles past.',
  ],
  hold: [
    'QC exception',
    "Sam shows you the review copy. The instrument check failed. Results were held. A sponsor summary instead says NORMAL and carries Dana's name. The ER was told about the hold.",
  ],
  audit: [
    'Version history',
    'Dana signed the hold at 23:41. At 23:58, administrator Vale issued a changed research summary, carrying her old signature forward. The clinical record still says HOLD.',
  ],
  form: [
    'Your consent copy',
    'Your own form is clear. One night. No further contact. The envelope also contains a library loan card you never used. Shelf 7, volume 14.',
  ],
  register: [
    'Trial register',
    'Meridian paid for a drug trial under the same project number as your sleep study. Mira filed the only objection. On the back of the loan card: "Meet A-17 at the cafe."',
  ],
  meet: [
    'Two voices',
    'Alex plays the cassette. Jo finishes the sentence before the recording does. It was her voice. You sat on opposite sides of a curtain six years ago. Neither of you ever saw the other.',
  ],
  dispatch: [
    'Dispatch book',
    'The teaching archive shipped seven boxes to the old rail depot. The driver logged one passenger, Mira Bell. She never signed out.',
  ],
  ledger: [
    'Original register',
    'The approved review team preserves the original. Both your numbers are here. Meridian concealed reports of serious illness by marking participants lost to follow-up. Vale ordered the originals destroyed at noon.',
  ],
  witness: [
    "Mira's statement",
    'Mira went to the depot to save the records. A guard locked the gate behind her. Responders get her out. She chooses to testify and hands over the original audio.',
  ],
  review: [
    'Independent review',
    "The hospital safety team and an outside regulator receive separate copies. Dana's hold is intact. Vale cannot erase it by changing a study summary.",
  ],
  escape: [
    'Departure',
    'You take the public exit with the review team. The night guard steps aside. At the curb an investigator named Hale holds out two coffees. He knows how you take them.',
  ],
  victory: [
    'Three months later',
    'Vale has been arrested. Meridian is under investigation. Dana has been cleared. The former volunteers have been offered independent assessments. Mira is home with her sister.',
  ],
  reunion: [
    'Two breakfasts',
    'Mira and her sister argue over who burned the toast. "I missed this," Mira says. They save you a seat.',
  ],
  dana: [
    'New nameplate',
    'Dana is teaching again. On her desk is the first incident report she ever filed. This time, beside her signature, are forty others.',
  ],
  letter: [
    'Two envelopes',
    'Your independent assessments show nothing concerning today. Follow-up is arranged. Jo folds hers into a paper plane and sends it across the kitchen.',
  ],
  photo: [
    'Founders dinner',
    'Inside Hale\'s package is a photo of the founders of Meridian, thirty years ago. In the middle stands a much younger Hale. The note on the back reads: "You did exceptionally well. The others never made it this far."',
  ],
  phase: [
    'Phase II',
    'Two candidates approved. The hospital computer reopens a menu you have never seen.',
  ],
  pin: [
    'Swallow pin',
    'A tiny silver bird. Ren used to give one to every volunteer who came back for a second visit. She kept a box of them. Almost all are still there.',
  ],
  song: [
    'Three notes',
    'A local radio jingle. Three notes, then a train whistle. A sponsor bought the same ten seconds every winter for six years.',
  ],
  coffee: [
    'Coffee sleeve',
    'Two orders in neat block letters. Black for Alex. Oat milk for Jo. Neither of you has been here before.',
  ],
  reel: [
    'Spare reel',
    'Mira marked this reel BACKUP. An extra copy goes to the independent review team.',
  ],
};
const found = (key) => save.clues.includes(key);
function collect(key) {
  if (!found(key)) {
    save.clues.push(key);
    checkpoint();
    chime('good');
  }
  const [title, body] = evidence[key];
  storyCard(
    title,
    body,
    [],
    { ledger: 0, note: 2, hold: 3, dana: 4, reunion: 10, token: 13, escape: 12 }[key],
  );
}
const leads = [
  [
    ['note', 'print', 'Ask Ren about the printer.'],
    ['film', 'print', 'Inspect the teaching slides.'],
    ['receipt', 'market', 'Look for the apples at the market.'],
    ['token', 'fuel', 'Check pump 4 at the gas station.'],
    ['tape', 'flat', 'Play the cassette at home.'],
  ],
  [
    ['hold', 'quality', 'Talk to Sam in Quality.'],
    ['audit', 'quality', 'Compare the two versions at the desk.'],
    ['form', 'flat', 'Check your desk at home.'],
    ['register', 'library', 'Trace the loan card at the library.'],
  ],
];
const jointLeads = [
  ['meet', 'cafe', 'Meet at the cafe. Bring both stories.'],
  ['dispatch', 'archive', 'Jo: trace the shipment on floor 4.'],
  ['ledger', 'archive', 'Alex: rebuild the register on floor 4.'],
  ['witness', 'depot', 'Jo: find Mira at the freight depot.'],
  ['review', 'quality', 'Alex: challenge Vale in Quality.'],
  ['escape', 'depot', 'Jo: lead the team to the street.'],
  ['victory', 'cafe', 'Meet Hale at the cafe.'],
  ['photo', 'flat', 'Visit friends, then open the parcel at home.'],
  ['phase', 'quality', 'Both: return to the Quality terminal.'],
];
function nextLead(id) {
  return leads[id].find(([key]) => !found(key));
}
function leadHint() {
  const own = nextLead(inquiry.hero);
  if (own) return own[2];
  if (nextLead(1 - inquiry.hero))
    return 'Switch leads to follow ' + cast[1 - inquiry.hero][0] + ' for the other side.';
  return (
    jointLeads.find(([key]) => !found(key))?.[2] ||
    'Visit friends or replay the final transmission.'
  );
}
