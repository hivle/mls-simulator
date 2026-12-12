'use strict';
// Puzzle attempts are temporary. Only completed discoveries persist.
const challenges = {
  film: [
    'Double exposure',
    'Compare the scratch and cell positions. Which image exactly repeats the reference?',
  ],
  receipt: [
    'Two paydays',
    'Reassemble the receipt from top to bottom. Start at the store name. Match the torn edges.',
  ],
  tape: [
    'Side B',
    'The tape jumps. Repeat the five beats from memory. Watch the lamps or use Replay.',
  ],
  audit: [
    'Version history',
    'Find the change that misrepresents the signed hold. Two entries have the same study ID.',
  ],
  register: [
    'Library stacks',
    'Set the three shelf digits from the loan card. Left is the shelf. The last two are the volume.',
  ],
  dispatch: [
    'Follow the freight',
    'Trace the seven boxes by matching the outgoing seal to the next incoming seal. Start at R7.',
  ],
  ledger: [
    'Missing pages',
    'Put the study pages in time order. Midnight falls between the second and third events.',
  ],
  witness: [
    'A voice inside',
    'Responders are here. Follow the sound to locate Mira. Move the receiver until the signal peaks.',
  ],
  review: [
    'Review hearing',
    'Counter Vale with evidence. Three mistakes restart the hearing. Your notes are safe.',
  ],
  escape: [
    'Last train',
    'Guide both leads to the public exit. Collect the originals marked O. Avoid closed aisles.',
  ],
};
const sequences = {
  receipt: [
    ['Riverside Market  /  71', '71  /  Apples  /  48', '48  /  Refund  /  36', '36  /  Total'],
    [2, 0, 3, 1],
  ],
  dispatch: [
    ['R7  /  Print  /  K3', 'K3  /  Archive  /  J4', 'J4  /  Dock  /  L8', 'L8  /  Rail depot'],
    [1, 3, 2, 0],
  ],
  ledger: [
    [
      '22:18   Review opened',
      '23:41   Hold signed',
      '00:06   Original sealed',
      '00:19   Recall ordered',
    ],
    [3, 1, 0, 2],
  ],
};
const hearing = [
  [
    '"Dana released it herself."',
    'The log preserves the editor and the original signer.',
    ['Slide index', 'Version history', 'Till receipt'],
    1,
  ],
  [
    '"All volunteers agreed to ten years."',
    'Use the terms Jo actually signed.',
    ['Consent copy', 'Brass token', 'Dispatch book'],
    0,
  ],
  [
    '"No one reported harm."',
    'Find the record that lists removed reports.',
    ['Cassette', 'Library card', 'Original register'],
    2,
  ],
  [
    '"You know the trial caused every illness."',
    'A concealed report is evidence of concealment. Causation needs independent review.',
    ['Confirm every cause', 'Request independent review'],
    1,
  ],
];
function startPuzzle(key) {
  const random = seed(save.clues.length * 251 + 7);
  inquiry.card = {
    type: 'puzzle',
    key,
    body: challenges[key][1],
    n: 0,
    errors: 0,
    feedback: '',
    digits: [0, 0, 0],
    pattern: Array.from({ length: 5 }, () => Math.floor(random() * 3)),
    start: t,
    signal: 1,
    position: [0, 0],
    carrying: false,
  };
}
function mistake(p, message) {
  p.errors++;
  p.feedback = message;
  chime('bad');
}
function drawPuzzle(p) {
  const { x, y, w, cx } = sheet(Math.min(W - 12, 392), 284, challenges[p.key][0]);
  const button = (id, dx, dy, bw, fn, kind = '', title = id) =>
    btn(id, cx + dx, y + dy, bw, 28, fn, kind, 1, title);
  const finish = () => collect(p.key);
  paragraph(p.body, cx, y + 44, w - 26, ink, 1, 'center', 2);
  button('Close', -w / 2 + 12, 244, 62, () => {
    inquiry.card = null;
  });
  if (p.feedback) paragraph(p.feedback, x + 84, y + 242, w - 95, jade, 1, 'left', 2);
  if (sequences[p.key]) {
    const [labels, order] = sequences[p.key];
    order.forEach((value, i) => {
      if (value < p.n) center('OK   ' + labels[value], cx, y + 95 + i * 36, sea);
      else
        button(labels[value], -125, 85 + i * 36, 250, () => {
          if (value !== p.n) return mistake(p, 'That piece does not fit yet.');
          p.feedback = '';
          if (++p.n === labels.length) finish();
          else chime('good');
        });
    });
  } else if (p.key === 'film') {
    function fieldAt(u, v, index) {
      oval(u, v, 26, 26, '#f0b7a5');
      for (const [dx, dy] of [
        [-12, -9],
        [10, -9],
        [1, 12],
      ]) {
        const offset = index === 0 && dy > 0 ? 11 : 0;
        oval(u + dx + offset, v + dy, 7, 7, '#be6c70');
        oval(u + dx + offset, v + dy, 4, 4, '#f5c8ba');
      }
      line(u - 19, v + 8, u + 18, v + (index === 2 ? 9 : -3), dark);
    }
    fieldAt(cx, y + 104, 1);
    for (let i = 0; i < 3; i++) {
      const dx = (i - 1) * 86;
      fieldAt(cx + dx, y + 165, i);
      button('Slide ' + (i + 1), dx - 35, 197, 70, () =>
        i === 1 ? finish() : mistake(p, 'Check both the lower cell and the scratch.'),
      );
    }
  } else if (p.key === 'audit') {
    const rows = [
      'M7   23:41   HOLD   Dana',
      'N7   23:51   FILED   Sam',
      'M7   23:58   NORMAL   Vale',
    ];
    center('Signed record   M7 / HOLD', cx, y + 90, jade);
    rows.forEach((row, i) =>
      button(row, -126, 111 + i * 39, 252, () =>
        i === 2 ? finish() : mistake(p, 'Compare the ID and status together.'),
      ),
    );
  } else if (p.key === 'tape') {
    const elapsed = t - p.start,
      index = Math.floor(elapsed / 720),
      playing = index < 5;
    center(playing ? 'Beat ' + (index + 1) : 'Your turn   ' + p.n + '/5', cx, y + 88, jade);
    ['Low', 'Mid', 'High'].forEach((label, i) => {
      const dx = (i - 1) * 88;
      rect(
        cx + dx - 35,
        y + 109,
        70,
        42,
        playing && p.pattern[index] === i && elapsed % 720 < 560 ? gold : ink,
      );
      button(label, dx - 36, 157, 72, () => {
        if (playing) return;
        if (i !== p.pattern[p.n]) {
          p.n = 0;
          return mistake(p, 'Sequence reset. Replay the lamps or show the pattern.');
        }
        p.feedback = '';
        if (++p.n === 5) finish();
        else chime('good');
      });
    });
    button('Replay', -106, 200, 86, () => {
      p.start = t;
      p.n = 0;
      p.feedback = '';
    });
    button('Show pattern', -12, 200, 120, () => {
      p.feedback = p.pattern.map((i) => ['Low', 'Mid', 'High'][i]).join(' ');
    });
  } else if (p.key === 'register') {
    center('Loan card   /   Shelf 7   Vol. 14', cx, y + 90, jade);
    p.digits.forEach((digit, i) => {
      const dx = (i - 1) * 64;
      button('Up ' + i, dx - 25, 111, 50, () => (p.digits[i] = (digit + 1) % 10), '', '+');
      center(digit, cx + dx, y + 147, ink, 2);
      button('Down ' + i, dx - 25, 169, 50, () => (p.digits[i] = (digit + 9) % 10), '', '-');
    });
    button(
      'Look up',
      -68,
      207,
      136,
      () => (p.digits.join('') === '714' ? finish() : mistake(p, 'That volume is empty.')),
      'mint',
    );
  } else if (p.key === 'witness') {
    const level = 10 - Math.abs(p.signal - 8);
    for (let i = 0; i < 10; i++)
      rect(cx - 117 + 24 * i, y + 135 - i * 5, 18, 15 + i * 5, i < level ? sea : steel);
    center('Signal   ' + level + '/10', cx, y + 162, ink);
    button('West', -135, 191, 70, () => (p.signal = Math.max(0, p.signal - 1)));
    button('East', 65, 191, 70, () => (p.signal = Math.min(12, p.signal + 1)));
    button(
      'Call out',
      -57,
      191,
      114,
      () => (level === 10 ? finish() : mistake(p, 'Only an echo. Find the strongest signal.')),
      'mint',
    );
  } else if (p.key === 'review') {
    const [claim, hint, answers, correct] = hearing[p.n];
    speakerPortrait(11, cx - 139, y + 82, 32, 39, true);
    center('VALE   ' + (p.n + 1) + '/4      Focus  ' + (3 - p.errors), cx, y + 86, rust);
    paragraph(claim, cx + 15, y + 104, w - 82, ink, 1, 'center', 2);
    answers.forEach((answer, i) =>
      button(answer, -125, 133 + i * 34, 250, () => {
        if (i !== correct) {
          mistake(p, hint);
          if (p.errors >= 3) {
            p.n = p.errors = 0;
            p.feedback = 'Take a breath. The hearing restarts.';
          }
          return;
        }
        p.feedback = '';
        if (++p.n === hearing.length) finish();
        else chime('good');
      }),
    );
  } else if (p.key === 'escape') {
    const maze = ['..#..O.', '.#..##.', '...#...', '#....#.', '..##..E'];
    const [a, b] = p.position;
    for (let j = 0; j < 5; j++)
      for (let i = 0; i < 7; i++) {
        const u = cx - 131 + i * 20,
          v = y + 97 + j * 20,
          c = maze[j][i];
        rect(u, v, 19, 19, c === '#' ? ink : steel);
        if (i === a && j === b) rect(u + 3, v + 3, 13, 13, jade);
        else if (c === 'E' || (c === 'O' && !p.carrying)) center(c, u + 9, v + 6, dark);
      }
    for (const [name, dx, dy] of [
      ['Up', 0, -1],
      ['Down', 0, 1],
      ['Left', -1, 0],
      ['Right', 1, 0],
    ]) {
      button(
        name,
        53 + dx * 46,
        130 + dy * 35,
        42,
        () => {
          const c = maze[b + dy]?.[a + dx];
          if (!c || c === '#') return;
          p.position = [a + dx, b + dy];
          if (c === 'O') p.carrying = true;
          if (c === 'E') {
            if (p.carrying) finish();
            else mistake(p, 'Collect the originals first.');
          }
        },
        '',
        { Up: 'N', Down: 'S', Left: 'W', Right: 'E' }[name],
      );
    }
    center(p.carrying ? 'File secured. Find E.' : 'Pick up O, then reach E.', cx, y + 212, mid);
  }
}
