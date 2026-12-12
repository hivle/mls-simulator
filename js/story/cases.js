'use strict';
// Two fictional cases. The player reviews prepared illustrations and simulated screens.
// Clinical interpretation and treatment stay with the care team.
const cases = [
  {
    title: 'Behind the Door',
    patient: 'Jordan Reed',
    mrn: '48261',
    summary: 'Jordan has a fever. Two departments have clues for the ER.',
    route: [
      'dana',
      'doctor',
      'gear',
      'receive',
      'rotor',
      'heme',
      'micro',
      'report',
      'wash',
      'bed',
    ],
    doctor: [
      'Jordan came in with a fever and a pounding headache. Our team has already started care.',
      'I sent the orders to receiving. Please review the blood count and the message from microbiology. Call me with the findings.',
    ],
    patientLines: [
      'I remember a lot of people helping last night. The doctor told me it was bacterial meningitis.',
      'I never got to see the lab. Did you really find clues in those tiny dots? Thanks for looking out for me.',
    ],
    ending:
      'Jordan is stable. Ren calls. A missing trial volunteer left a note with your old student number.',
    clues: ['Blood count flagged', 'Urgent message from Microbiology'],
    result: 'Lab alert',
  },
  {
    title: 'Before Sunrise',
    patient: 'Robin Lee',
    mrn: '70583',
    summary: 'Robin needs surgery. Find a missing result before handoff.',
    route: ['dana', 'doctor', 'gear', 'receive', 'chem', 'blood', 'report', 'wash', 'bed'],
    doctor: [
      'Robin came in after a fall and needs surgery this morning. We are missing an update from the lab.',
      'Chemistry has a result on hold. The blood bank also has a tracking request. Call when you have heard from both teams.',
    ],
    patientLines: [
      'They found a spot for me on the morning schedule! I even got to call my family.',
      'The nurse said a whole team worked through the night for me. Tell everyone I said thanks.',
    ],
    ending:
      'The ER knows the hold stands. Sam calls. Someone just signed off on a release as Dana.',
    clues: ['Chemistry on hold', 'Unit tracking verified'],
    result: 'QC hold',
  },
];
const goalText = {
  dana: 'Talk to Dana in the hall',
  doctor: 'Meet Dr. Okoye in the ER',
  gear: 'Clean hands and gear up',
  receive: 'Check the delivery labels',
  rotor: 'Solve the balance challenge',
  heme: 'Review the blood film',
  micro: 'Read the Microbiology alert',
  chem: 'Investigate the analyzer',
  blood: 'Match blood bank records',
  report: 'Call the ER from Reporting',
  wash: 'Stop at the exit sink',
  bed: 'Visit your patient in the ER',
};
const notes = {
  gear: 'This is a fictional checklist. Protective gear depends on the task.',
  receive: 'Names can look alike. Two identifiers help catch a mix-up.',
  rotor: 'This puzzle assumes identical weights at equal distances.',
  heme: 'The count flag comes from a separate report, not the gallery.',
  micro: 'The alert came from the lab. Matching icons cannot identify an organism.',
  chem: 'QC flagged. Affected results stay on hold pending review.',
  blood: 'Tracking IDs match. Compatibility is a separate check.',
  report: 'The person taking an urgent call repeats the message back.',
  wash: 'Clean hands after removing PPE. Bubbles do not measure wash time.',
};
const steps = () => cases[S.caseId].route,
  objective = () => steps()[S.stage];
const equipped = () => S.stage > steps().indexOf('gear') && S.stage <= steps().indexOf('wash');
const clock = () =>
  S.stage === steps().length - 1
    ? '07:00'
    : S.caseId
      ? ['23:10', '23:15', '23:20', '23:35', '23:42', '23:50', '00:02', '00:10'][S.stage] ||
        '07:00'
      : ['22:40', '22:45', '22:50', '22:54', '23:01', '23:08', '23:14', '23:18', '23:22'][
          S.stage
        ] || '07:00';
