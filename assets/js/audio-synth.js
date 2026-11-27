/**
 * AudioSynth - Générateur d'ambiance sonore douce et interactive via Web Audio API.
 * Fonctionne à 100% sans fichier MP3 externe, évitant tout problème de lien brisé ou de latence.
 */
class AmbientMusicPlayer {
  constructor(theme = 'romantic') {
    this.theme = theme;
    this.ctx = null;
    this.isPlaying = false;
    this.timer = null;
    this.masterGain = null;
    
    // Accords harmonieux selon le thème
    this.themes = {
      romantic: [
        [261.63, 329.63, 392.00, 493.88], // Cmaj7
        [220.00, 261.63, 329.63, 392.00], // Am7
        [174.61, 220.00, 261.63, 329.63], // Fmaj7
        [196.00, 246.94, 293.66, 392.00]  // G6
      ],
      party: [
        [220.00, 261.63, 329.63, 392.00], // Am
        [174.61, 220.00, 261.63, 349.23], // F
        [261.63, 329.63, 392.00, 523.25], // C
        [196.00, 246.94, 293.66, 392.00]  // G
      ],
      lullaby: [
        [261.63, 329.63, 392.00, 523.25], // C
        [174.61, 220.00, 261.63, 349.23], // F
        [196.00, 246.94, 293.66, 392.00], // G
        [220.00, 261.63, 329.63, 440.00]  // Am
      ],
      corporate: [
        [146.83, 220.00, 293.66, 369.99], // D
        [164.81, 246.94, 329.63, 392.00], // Em
        [196.00, 246.94, 293.66, 392.00], // G
        [220.00, 277.18, 329.63, 440.00]  // A
      ]
    };
    
    this.currentChord = 0;
  }

  initContext() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.2, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
  }

  playNote(freq, delay = 0, duration = 3.5) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    // Type d'onde douce (flûte / célesta / harpe douce)
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    
    // Légère modulation pour effet de harpe
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    
    osc.connect(gain);
    gain.connect(this.masterGain);
    
    osc.start(now);
    osc.stop(now + duration + 0.1);
  }

  playArpeggio() {
    const chordList = this.themes[this.theme] || this.themes.romantic;
    const chord = chordList[this.currentChord];
    
    chord.forEach((freq, i) => {
      // Arpège subtil échelonné
      this.playNote(freq, i * 0.45, 4.0);
      // Douce octave supérieure
      if (i % 2 === 0) {
        this.playNote(freq * 2, (i * 0.45) + 0.2, 3.0);
      }
    });

    this.currentChord = (this.currentChord + 1) % chordList.length;
  }

  start() {
    this.initContext();
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.isPlaying = true;
    this.playArpeggio();
    this.timer = setInterval(() => {
      if (this.isPlaying) this.playArpeggio();
    }, 3800);
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }
}

window.AmbientMusicPlayer = AmbientMusicPlayer;
