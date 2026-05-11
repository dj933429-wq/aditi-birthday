export function playTudumIntro() {
  const browserWindow = window as Window &
    typeof globalThis & {
      webkitAudioContext?: typeof AudioContext;
    };
  const AudioContextClass = browserWindow.AudioContext || browserWindow.webkitAudioContext;

  if (!AudioContextClass) {
    return;
  }

  const context = new AudioContextClass();
  const master = context.createGain();
  const compressor = context.createDynamicsCompressor();
  const filter = context.createBiquadFilter();
  const now = context.currentTime;

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(920, now);
  compressor.threshold.setValueAtTime(-18, now);
  compressor.knee.setValueAtTime(18, now);
  compressor.ratio.setValueAtTime(5, now);
  compressor.attack.setValueAtTime(0.006, now);
  compressor.release.setValueAtTime(0.22, now);
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(0.68, now + 0.045);
  master.gain.exponentialRampToValueAtTime(0.0001, now + 1.72);

  filter.connect(compressor);
  compressor.connect(master);
  master.connect(context.destination);

  const hit = (time: number, frequency: number, duration: number, gainValue: number, type: OscillatorType = "sine") => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, time);
    oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.54, time + duration);
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(gainValue, time + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    oscillator.connect(gain);
    gain.connect(filter);
    oscillator.start(time);
    oscillator.stop(time + duration + 0.04);
  };

  const noiseBuffer = context.createBuffer(1, Math.floor(context.sampleRate * 0.18), context.sampleRate);
  const noiseData = noiseBuffer.getChannelData(0);
  for (let index = 0; index < noiseData.length; index += 1) {
    noiseData[index] = (Math.random() * 2 - 1) * (1 - index / noiseData.length);
  }
  const noise = context.createBufferSource();
  const noiseGain = context.createGain();
  noise.buffer = noiseBuffer;
  noiseGain.gain.setValueAtTime(0.1, now + 0.02);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
  noise.connect(noiseGain);
  noiseGain.connect(filter);
  noise.start(now + 0.02);

  hit(now + 0.02, 86, 0.38, 0.95, "triangle");
  hit(now + 0.31, 63, 0.5, 1, "sine");
  hit(now + 0.74, 46, 0.78, 0.92, "sine");
  hit(now + 0.77, 92, 0.42, 0.22, "triangle");

  window.setTimeout(() => {
    void context.close();
  }, 2100);
}
