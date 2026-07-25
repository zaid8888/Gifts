// Custom Song & Web Audio API Romantic Synthesizer
let audioCtx = null;
let isMusicPlaying = false;
let ambientOscillators = [];
let musicInterval = null;
let bgAudioElement = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function playChimeSound(freq = 523.25) {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.5, ctx.currentTime + 0.3);

    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.8);
  } catch (e) {
    console.warn('Audio play error:', e);
  }
}

export function playHeartBurstSound() {
  try {
    const ctx = getAudioContext();
    const notes = [329.63, 392.00, 523.25, 659.25];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 1.2);
      }, idx * 90);
    });
  } catch (e) {
    console.warn('Audio error:', e);
  }
}

export function playEnvelopeOpenSound() {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.6);

    gain.gain.setValueAtTime(0.01, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.2);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 1.5);
  } catch (e) {
    console.warn('Audio error:', e);
  }
}

// Gentle ambient harmonic chord loop generator (Fallback)
const chords = [
  [261.63, 329.63, 392.00, 523.25], // C Major 7
  [220.00, 261.63, 329.63, 440.00], // A Minor 7
  [174.61, 220.00, 261.63, 349.23], // F Major 7
  [196.00, 246.94, 293.66, 392.00]  // G Major
];
let currentChordIdx = 0;

export function toggleBackgroundMusic(onStateChange, customSongUrl = '/song.mp3') {
  const ctx = getAudioContext();

  if (isMusicPlaying) {
    // Stop music
    if (bgAudioElement) {
      bgAudioElement.pause();
      bgAudioElement.currentTime = 0;
    }
    if (musicInterval) clearInterval(musicInterval);
    ambientOscillators.forEach(({ osc, gain }) => {
      try {
        gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 1);
        setTimeout(() => osc.stop(), 1000);
      } catch (e) { }
    });
    ambientOscillators = [];
    isMusicPlaying = false;
    if (onStateChange) onStateChange(false);
    return false;
  } else {
    // Start music
    isMusicPlaying = true;
    if (onStateChange) onStateChange(true);

    // Try playing MP3 song first
    if (!bgAudioElement) {
      bgAudioElement = new Audio(customSongUrl);
      bgAudioElement.loop = true;
      bgAudioElement.volume = 0.6;
    }

    const playPromise = bgAudioElement.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        // Custom MP3 is playing successfully!
      }).catch(() => {
        // If MP3 file doesn't exist yet, fallback to procedural ambient chord synthesizer
        startProceduralSynth(ctx);
      });
    } else {
      startProceduralSynth(ctx);
    }

    return true;
  }
}

function startProceduralSynth(ctx) {
  const playChord = () => {
    if (!isMusicPlaying) return;
    const chord = chords[currentChordIdx];
    currentChordIdx = (currentChordIdx + 1) % chords.length;

    ambientOscillators.forEach(({ osc, gain }) => {
      try {
        gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 1.5);
        setTimeout(() => osc.stop(), 1500);
      } catch (e) { }
    });
    ambientOscillators = [];

    chord.forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 2);
      gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 5.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 6);

      ambientOscillators.push({ osc, gain });
    });
  };

  playChord();
  musicInterval = setInterval(playChord, 5000);
}
