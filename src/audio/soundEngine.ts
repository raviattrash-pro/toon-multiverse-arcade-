/**
 * Web Audio API Synthesized Sound Engine
 * Features the REAL Hindi Cartoon Theme Song Melodies:
 * 1. Shinchan ("Pagal yeh pagal kar de... Mera naam bhi Shinchan hai!")
 * 2. Doraemon ("Zindagi sawar doon... Main hoon ek udta robo Doraemon!")
 * 3. Kochikame ("Dekhta hai kya, Ryotsu aa gaya! Dham dham dhamaka!")
 * 4. Kiteretsu ("Kiteretsu ki duniya... Garam garam croquette!")
 */

interface NoteItem {
  freq: number;
  dur: number; // in seconds
  lyric?: string;
}

// Frequencies for standard notes
const NOTE: Record<string, number> = {
  'C3': 130.81, 'D3': 146.83, 'E3': 164.81, 'F3': 174.61, 'G3': 196.00, 'A3': 220.00, 'B3': 246.94,
  'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F4': 349.23, 'G4': 392.00, 'A4': 440.00, 'B4': 493.88,
  'C5': 523.25, 'D5': 587.33, 'E5': 659.25, 'F5': 698.46, 'G5': 783.99, 'A5': 880.00, 'B5': 987.77,
  'C6': 1046.50, 'REST': 0
};

export const HINDI_THEME_SONGS: Record<string, { title: string; hindiLyric: string; notes: NoteItem[] }> = {
  'shinchan': {
    title: 'Shinchan Hindi Theme',
    hindiLyric: '“Pagal yeh pagal kar de jahan bhi yeh jaaye... Mera naam bhi Shinchan hai!”',
    notes: [
      { freq: NOTE['G4'], dur: 0.18, lyric: 'Pagal' },
      { freq: NOTE['G4'], dur: 0.18, lyric: 'yeh' },
      { freq: NOTE['A4'], dur: 0.22, lyric: 'pagal' },
      { freq: NOTE['B4'], dur: 0.28, lyric: 'kare' },
      { freq: NOTE['G4'], dur: 0.18, lyric: 'jahan' },
      { freq: NOTE['A4'], dur: 0.18, lyric: 'bhi' },
      { freq: NOTE['B4'], dur: 0.35, lyric: 'ye' },
      { freq: NOTE['C5'], dur: 0.35, lyric: 'jaaye!' },
      { freq: NOTE['D5'], dur: 0.25, lyric: 'Dekho' },
      { freq: NOTE['D5'], dur: 0.25, lyric: 'karta' },
      { freq: NOTE['C5'], dur: 0.22, lyric: 'hai' },
      { freq: NOTE['B4'], dur: 0.22, lyric: 'kaisa' },
      { freq: NOTE['A4'], dur: 0.35, lyric: 'deewana' },
      { freq: NOTE['G4'], dur: 0.45, lyric: 'sabko!' },
      { freq: NOTE['E5'], dur: 0.30, lyric: 'Mera' },
      { freq: NOTE['D5'], dur: 0.25, lyric: 'naam' },
      { freq: NOTE['B4'], dur: 0.25, lyric: 'bhi' },
      { freq: NOTE['G4'], dur: 0.35, lyric: 'Shinchan' },
      { freq: NOTE['A4'], dur: 0.25, lyric: 'hai...' },
      { freq: NOTE['G4'], dur: 0.60, lyric: 'Buri Buri!' },
    ]
  },
  'doraemon': {
    title: 'Doraemon Hindi Title Song',
    hindiLyric: '“Zindagi sawar doon, ik nayi bahaar doon... Main hoon ek udta robo, Doraemon!”',
    notes: [
      { freq: NOTE['C4'], dur: 0.25, lyric: 'Zindagi' },
      { freq: NOTE['E4'], dur: 0.25, lyric: 'sawar' },
      { freq: NOTE['G4'], dur: 0.35, lyric: 'doon,' },
      { freq: NOTE['A4'], dur: 0.25, lyric: 'ik' },
      { freq: NOTE['G4'], dur: 0.25, lyric: 'nayi' },
      { freq: NOTE['E4'], dur: 0.35, lyric: 'bahaar doon!' },
      { freq: NOTE['D4'], dur: 0.25, lyric: 'Duniya' },
      { freq: NOTE['F4'], dur: 0.25, lyric: 'hi' },
      { freq: NOTE['A4'], dur: 0.35, lyric: 'badal' },
      { freq: NOTE['B4'], dur: 0.25, lyric: 'doon' },
      { freq: NOTE['A4'], dur: 0.25, lyric: 'main' },
      { freq: NOTE['F4'], dur: 0.35, lyric: 'toh...' },
      { freq: NOTE['G4'], dur: 0.22, lyric: 'Aasman' },
      { freq: NOTE['A4'], dur: 0.22, lyric: 'ko' },
      { freq: NOTE['B4'], dur: 0.22, lyric: 'chhoo' },
      { freq: NOTE['C5'], dur: 0.30, lyric: 'loon' },
      { freq: NOTE['D5'], dur: 0.25, lyric: 'titli' },
      { freq: NOTE['E5'], dur: 0.40, lyric: 'ban udoon!' },
      { freq: NOTE['G5'], dur: 0.35, lyric: 'Haan' },
      { freq: NOTE['E5'], dur: 0.35, lyric: 'hellicopter!' },
      { freq: NOTE['C5'], dur: 0.35, lyric: 'Main' },
      { freq: NOTE['D5'], dur: 0.25, lyric: 'hoon' },
      { freq: NOTE['E5'], dur: 0.25, lyric: 'ek' },
      { freq: NOTE['F5'], dur: 0.25, lyric: 'udta' },
      { freq: NOTE['E5'], dur: 0.25, lyric: 'robo...' },
      { freq: NOTE['C5'], dur: 0.60, lyric: 'DORAEMON!' },
    ]
  },
  'kochikame': {
    title: 'Kochikame Hindi Theme',
    hindiLyric: '“Dekhta hai kya, Ryotsu aa gaya! Aa gaya aa gaya Ryotsu aa gaya!”',
    notes: [
      { freq: NOTE['D4'], dur: 0.16, lyric: 'Dekhta' },
      { freq: NOTE['D4'], dur: 0.16, lyric: 'hai' },
      { freq: NOTE['F4'], dur: 0.18, lyric: 'kya,' },
      { freq: NOTE['G4'], dur: 0.22, lyric: 'Ryotsu' },
      { freq: NOTE['G4'], dur: 0.30, lyric: 'aa gaya!' },
      { freq: NOTE['A4'], dur: 0.18, lyric: 'Aa' },
      { freq: NOTE['G4'], dur: 0.18, lyric: 'gaya' },
      { freq: NOTE['F4'], dur: 0.18, lyric: 'aa' },
      { freq: NOTE['D4'], dur: 0.18, lyric: 'gaya' },
      { freq: NOTE['F4'], dur: 0.25, lyric: 'Ryotsu' },
      { freq: NOTE['G4'], dur: 0.35, lyric: 'aa gaya!' },
      { freq: NOTE['D5'], dur: 0.20, lyric: 'Chori' },
      { freq: NOTE['D5'], dur: 0.20, lyric: 'ho' },
      { freq: NOTE['C5'], dur: 0.20, lyric: 'ya' },
      { freq: NOTE['A4'], dur: 0.20, lyric: 'daaka,' },
      { freq: NOTE['G4'], dur: 0.30, lyric: 'Ryotsu' },
      { freq: NOTE['F4'], dur: 0.25, lyric: 'kare' },
      { freq: NOTE['D4'], dur: 0.50, lyric: 'DHAMAKA!' },
    ]
  },
  'kiteretsu': {
    title: 'Kiteretsu Hindi Theme',
    hindiLyric: '“Kiteretsu ki nayi invention... Korosuke aur Garam Croquette!”',
    notes: [
      { freq: NOTE['E4'], dur: 0.25, lyric: 'Aagosh' },
      { freq: NOTE['G4'], dur: 0.25, lyric: 'mein' },
      { freq: NOTE['A4'], dur: 0.30, lyric: 'chaand' },
      { freq: NOTE['B4'], dur: 0.35, lyric: 'tare,' },
      { freq: NOTE['A4'], dur: 0.25, lyric: 'Kiteretsu' },
      { freq: NOTE['G4'], dur: 0.25, lyric: 'ki' },
      { freq: NOTE['E4'], dur: 0.40, lyric: 'duniya!' },
      { freq: NOTE['G4'], dur: 0.25, lyric: 'Korosuke' },
      { freq: NOTE['A4'], dur: 0.25, lyric: 'hai' },
      { freq: NOTE['C5'], dur: 0.30, lyric: 'pyara' },
      { freq: NOTE['B4'], dur: 0.25, lyric: 'dost,' },
      { freq: NOTE['E5'], dur: 0.30, lyric: 'Garam' },
      { freq: NOTE['D5'], dur: 0.30, lyric: 'Garam' },
      { freq: NOTE['C5'], dur: 0.50, lyric: 'CROQUETTE!' },
    ]
  },
  'nexus': {
    title: 'Dimensional Clash Theme',
    hindiLyric: '“Charon cartoons ka maha-muqabla! Toon Nexus Clash!”',
    notes: [
      { freq: NOTE['C4'], dur: 0.18, lyric: 'Toon' },
      { freq: NOTE['E4'], dur: 0.18, lyric: 'Nexus' },
      { freq: NOTE['G4'], dur: 0.22, lyric: 'Multiverse' },
      { freq: NOTE['C5'], dur: 0.30, lyric: 'Clash!' },
      { freq: NOTE['B4'], dur: 0.22, lyric: 'Shinchan' },
      { freq: NOTE['A4'], dur: 0.22, lyric: 'Doraemon' },
      { freq: NOTE['G4'], dur: 0.25, lyric: 'Ryotsu' },
      { freq: NOTE['E4'], dur: 0.25, lyric: 'Korosuke' },
      { freq: NOTE['D4'], dur: 0.35, lyric: 'Sabse' },
      { freq: NOTE['C4'], dur: 0.50, lyric: 'Maha-Yoddha!' },
    ]
  }
};

class SoundEngine {
  private ctx: AudioContext | null = null;
  public isMuted: boolean = false;
  public isMusicMuted: boolean = false;
  private currentBgmTrack: string | null = null;
  private bgmTimeoutId: number | null = null;
  private onLyricCallback: ((lyric: string) => void) | null = null;

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setLyricListener(cb: ((lyric: string) => void) | null) {
    this.onLyricCallback = cb;
  }

  // --- Sound Effects ---

  public playJump() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    const now = this.ctx.currentTime;

    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(650, now + 0.15);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.15);
  }

  public playCoin() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';

    osc.frequency.setValueAtTime(987.77, now);
    osc.frequency.setValueAtTime(1318.51, now + 0.08);

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.25);
  }

  public playSelect() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, now); // D5
    osc.frequency.setValueAtTime(880.00, now + 0.06); // A5

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  public playPowerup() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [329.63, 392.00, 523.25, 659.25, 783.99]; // E4, G4, C5, E5, G5
    notes.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.05);

      gain.gain.setValueAtTime(0.15, now + idx * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.12);

      osc.connect(gain);
      gain.connect(this.ctx!.destination);
      osc.start(now + idx * 0.05);
      osc.stop(now + idx * 0.05 + 0.12);
    });
  }

  public playLaser() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';

    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.2);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.2);
  }

  public playSlice() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 0.15;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1200, now);
    filter.Q.setValueAtTime(3, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start(now);
  }

  public playBuriBuri() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';

    for (let i = 0; i < 6; i++) {
      const t = now + i * 0.05;
      osc.frequency.setValueAtTime(i % 2 === 0 ? 300 : 450, t);
    }

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.35);
  }

  public playGadgetSwoosh() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';

    osc.frequency.setValueAtTime(200, now);
    osc.frequency.exponentialRampToValueAtTime(1200, now + 0.15);
    osc.frequency.exponentialRampToValueAtTime(400, now + 0.3);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.3);
  }

  public playAirCannon() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';

    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.25);

    gain.gain.setValueAtTime(0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.25);
  }

  public playBikeBell() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    [0, 0.08].forEach((delay) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(2093, now + delay);
      gain.gain.setValueAtTime(0.2, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.01, now + delay + 0.15);
      osc.connect(gain);
      gain.connect(this.ctx!.destination);
      osc.start(now + delay);
      osc.stop(now + delay + 0.15);
    });
  }

  public playCroquetteChomp() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';

    osc.frequency.setValueAtTime(400, now);
    osc.frequency.setValueAtTime(220, now + 0.06);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.18);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.18);
  }

  public playHit() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';

    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.15);

    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.15);
  }

  public playExplosion() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 0.4;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(400, now);
    filter.frequency.exponentialRampToValueAtTime(50, now + 0.4);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.4, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start(now);
  }

  public playVictory() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.12);
      gain.gain.setValueAtTime(0.2, now + idx * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.12 + 0.25);
      osc.connect(gain);
      gain.connect(this.ctx!.destination);
      osc.start(now + idx * 0.12);
      osc.stop(now + idx * 0.12 + 0.25);
    });
  }

  public playGameOver() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [440, 415.3, 392, 349.23];
    notes.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + idx * 0.18);
      gain.gain.setValueAtTime(0.18, now + idx * 0.18);
      gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.18 + 0.3);
      osc.connect(gain);
      gain.connect(this.ctx!.destination);
      osc.start(now + idx * 0.18);
      osc.stop(now + idx * 0.18 + 0.3);
    });
  }

  // --- Real Hindi Cartoon Theme Song Polyphonic Synthesizer ---
  public startBgm(theme: 'hub' | 'shinchan' | 'doraemon' | 'kochikame' | 'kiteretsu' | 'nexus') {
    if (this.currentBgmTrack === theme) return;
    this.stopBgm();
    this.currentBgmTrack = theme;
    if (this.isMusicMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const trackKey = (theme === 'hub' ? 'doraemon' : theme);
    const songData = HINDI_THEME_SONGS[trackKey] || HINDI_THEME_SONGS['shinchan'];
    const notes = songData.notes;

    let noteIndex = 0;

    const playNextNote = () => {
      if (this.isMusicMuted || !this.ctx || this.currentBgmTrack !== theme) return;

      const currentNote = notes[noteIndex % notes.length];
      noteIndex++;

      // Dispatch lyric event
      if (currentNote.lyric && this.onLyricCallback) {
        this.onLyricCallback(currentNote.lyric);
      }

      if (currentNote.freq > 0) {
        const now = this.ctx.currentTime;

        // Lead Melody Oscillator
        const oscLead = this.ctx.createOscillator();
        const gainLead = this.ctx.createGain();
        oscLead.type = (theme === 'kochikame' || theme === 'nexus') ? 'sawtooth' : 'triangle';
        oscLead.frequency.setValueAtTime(currentNote.freq, now);

        gainLead.gain.setValueAtTime(0.09, now);
        gainLead.gain.exponentialRampToValueAtTime(0.001, now + currentNote.dur * 0.95);

        oscLead.connect(gainLead);
        gainLead.connect(this.ctx.destination);

        oscLead.start(now);
        oscLead.stop(now + currentNote.dur * 0.95);

        // Bouncy Bass Accompaniment (one octave down)
        const oscBass = this.ctx.createOscillator();
        const gainBass = this.ctx.createGain();
        oscBass.type = 'sine';
        oscBass.frequency.setValueAtTime(currentNote.freq * 0.5, now);

        gainBass.gain.setValueAtTime(0.07, now);
        gainBass.gain.exponentialRampToValueAtTime(0.001, now + currentNote.dur * 0.9);

        oscBass.connect(gainBass);
        gainBass.connect(this.ctx.destination);

        oscBass.start(now);
        oscBass.stop(now + currentNote.dur * 0.9);
      }

      // Schedule next note with exact duration
      this.bgmTimeoutId = window.setTimeout(playNextNote, currentNote.dur * 1000);
    };

    playNextNote();
  }

  public stopBgm() {
    if (this.bgmTimeoutId !== null) {
      clearTimeout(this.bgmTimeoutId);
      this.bgmTimeoutId = null;
    }
    this.currentBgmTrack = null;
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    return this.isMuted;
  }

  public toggleMusic(): boolean {
    this.isMusicMuted = !this.isMusicMuted;
    if (this.isMusicMuted) {
      this.stopBgm();
    } else if (this.currentBgmTrack) {
      const track = this.currentBgmTrack;
      this.currentBgmTrack = null;
      this.startBgm(track as unknown as 'hub');
    }
    return this.isMusicMuted;
  }
}

export const sound = new SoundEngine();
