'use strict';
function callGame(a, { x, y, w, cx }, hint, c) {
  hint(
    a.n === 0
      ? 'Select both updates: ' + c.clues.join(' and ') + '.'
      : a.n === 1
        ? 'Dr. Okoye repeats your message. Tap the line that changed.'
        : 'The corrected message matches the record.',
  );
  if (!a.n) {
    const options = [cases[0].clues[0], cases[1].clues[1], cases[1].clues[0], cases[0].clues[1]];
    options.forEach((msg, i) => {
      const on = a.chosen.includes(msg);
      btn(
        msg,
        x + 16,
        y + 68 + i * 31,
        w - 32,
        28,
        () => {
          if (on) return;
          if (!c.clues.includes(msg))
            return feedback('Check your notes. This came from another department.', true);
          a.chosen.push(msg);
          if (a.chosen.length === 2) {
            a.n++;
            feedback('Connected. Compare both sides of the call.');
          }
        },
        on ? 'mint' : '',
        1,
        on ? msg + '   OK' : msg,
      );
    });
    center(
      'From ' + (S.caseId ? 'Chemistry and Blood bank' : 'Hematology and Microbiology'),
      cx,
      y + 200,
      jade,
    );
  } else {
    const lines = [c.patient, c.mrn, c.result],
      labels = ['Name', 'ID', 'Message'];
    center('Your report', x + w * 0.34, y + 74, jade);
    speakerPortrait(5, x + w - 39, y + 62, 26, 26, 1);
    center('Read-back', x + w * 0.755, y + 74, mid);
    lines.forEach((v, i) => {
      const b = y + 89 + i * 36,
        bad = a.n === 1 && i === a.error;
      const h = hit('Line ' + (i + 1), x + 11, b, w - 22, 32, () => {
        if (!bad) return feedback('Those two entries are identical. Read the other lines.', true);
        a.n++;
        solved();
      });
      depth(x + 11, b, w - 22, 32, h ? '#bedecb' : '#cee0e2', 2);
      text(labels[i], x + 17, b + 12, mid);
      center(v, x + w * 0.36, b + 12, ink);
      center(
        bad ? (i === 1 ? c.mrn.slice(0, 4) + '0' : 'Update pending') : v,
        x + w * 0.76,
        b + 12,
        ink,
      );
    });
  }
}
// This fictional lab uses the UMass EHS order for the three items in this shift.
const exitOrder = ['Gloves', 'Goggles', 'Coat'];
function exitGame(a, { x, y, w, cx }, hint) {
  const remaining = exitOrder.length - a.n;
  hint(
    remaining
      ? 'Follow the exit checklist. Choose the next item to remove.'
      : 'Final step: hand hygiene. Tap all six bubbles.',
  );
  const u = cx - 81;
  depth(u - 45, y + 70, 90, 132, '#d0e1e3', 4);
  equipmentView(S.hero, u, y + 187, remaining);
  if (remaining) {
    const left = cx - 20;
    badgeText(a.n + 1 + '/4   Remove ' + exitOrder[a.n].toLowerCase(), left, y + 70);
    ['Coat', 'Gloves', 'Goggles'].forEach((item, i) => {
      const top = y + 90 + i * 39;
      if (exitOrder.indexOf(item) < a.n) {
        depth(left, top, 148, 32, '#c2dbc9');
        center(item + ' removed', left + 74, top + 12, jade);
        return;
      }
      btn('Remove ' + item, left, top, 148, 33, () => {
        if (item !== exitOrder[a.n])
          return feedback(
            'For this shift, remove ' +
              exitOrder[a.n].toLowerCase() +
              ' before the ' +
              item.toLowerCase() +
              '.',
            true,
          );
        a.n++;
        feedback(
          a.n === 3
            ? 'All PPE removed. Finish hand hygiene.'
            : item + ' removed. Next up: ' + exitOrder[a.n].toLowerCase() + '.',
        );
      });
    });
  } else {
    for (let i = 0; i < 6; i++) {
      const x0 = cx + 9 + (i % 3) * 43,
        v = y + 100 + Math.floor(i / 3) * 47;
      if (a.chosen.includes(i)) {
        sparkle(x0, v, sea, 3);
        continue;
      }
      const hi = hit('Bubble ' + (i + 1), x0 - 20, v - 20, 40, 40, () => {
        a.chosen.push(i);
        if (a.chosen.length === 6) solved();
        else feedback(6 - a.chosen.length + ' left!');
      });
      oval(x0, v, 17, 17, sea);
      oval(x0, v, 15, 15, hi ? teal : '#98d6dd');
      oval(x0 - 5, v - 6, 4, 3, white);
    }
    center(a.chosen.length + '/6 bubbles', cx + 54, y + 182, mid);
  }
}
