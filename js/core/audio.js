'use strict';
let audio = null;
function chime(sound = 'tap') {
  if (quiet || !window.AudioContext) return;
  try {
    if (!audio) audio = new AudioContext();
    if (audio.state === 'suspended') audio.resume().catch(() => {});
    const tones = { win: [392, 494, 587, 784], good: [523, 659], bad: [294, 220], tap: [440] }[
      sound
    ];
    tones.forEach((hz, i) => {
      const start = audio.currentTime + i * 0.085,
        osc = audio.createOscillator(),
        gain = audio.createGain();
      osc.type = 'triangle';
      osc.frequency.value = hz;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.075, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + (sound === 'tap' ? 0.065 : 0.2));
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(start);
      osc.stop(start + 0.21);
    });
  } catch {
    /* Silent play is always available. */
  }
}
function toggleSound() {
  quiet = !quiet;
  if (!quiet) chime('good');
  checkpoint();
}
