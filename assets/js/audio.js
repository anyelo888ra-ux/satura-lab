// Shared, conservative audio helpers for Satura Lab.
window.SaturaAudio = (() => {
  function makeShaper(ctx, amount = 0) {
    const shaper = ctx.createWaveShaper();
    shaper.oversample = "4x";
    shaper.curve = makeCurve(amount);
    return shaper;
  }
  function makeCurve(amount = 0) {
    const n = 2048, curve = new Float32Array(n);
    const intensity = Math.max(0, Math.min(100, Number(amount)));
    if (intensity === 0) {
      for (let i = 0; i < n; i++) curve[i] = (i * 2) / (n - 1) - 1;
      return curve;
    }
    const drive = 1 + intensity / 18;
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / (n - 1) - 1;
      curve[i] = Math.tanh(x * drive) / Math.tanh(drive);
    }
    return curve;
  }
  function makeSafeOutput(ctx) {
    const gain = ctx.createGain();
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -18;
    limiter.knee.value = 6;
    limiter.ratio.value = 12;
    limiter.attack.value = 0.003;
    limiter.release.value = 0.18;
    gain.gain.value = 0.12;
    limiter.connect(gain);
    gain.connect(ctx.destination);
    return { limiter, gain };
  }
  function stopStream(stream) { if (stream) stream.getTracks().forEach(t => t.stop()); }
  return { makeShaper, makeCurve, makeSafeOutput, stopStream };
})();