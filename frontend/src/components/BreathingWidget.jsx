import { useEffect, useState } from 'react';

const PHASES = [
  { key: 'inhale', label: 'Inhale Slowly', seconds: 4 },
  { key: 'hold', label: 'Hold Gently', seconds: 4 },
  { key: 'exhale', label: 'Exhale Softly', seconds: 6 },
];

export default function BreathingWidget() {
  const [running, setRunning] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(PHASES[0].seconds);
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        const nextIdx = (phaseIdx + 1) % PHASES.length;
        setPhaseIdx(nextIdx);
        if (nextIdx === 0) setCycles((c) => c + 1);
        return PHASES[nextIdx].seconds;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running, phaseIdx]);

  function handleToggle() {
    if (running) {
      setRunning(false);
    } else {
      setRunning(true);
    }
  }

  function handleReset() {
    setRunning(false);
    setPhaseIdx(0);
    setSecondsLeft(PHASES[0].seconds);
    setCycles(0);
  }

  const currentPhase = PHASES[phaseIdx];

  return (
    <div className="ss-breathing-card">
      <span className="ss-eyebrow">Mindful Practice &bull; 4–4–6 Pranayama</span>
      <h3 style={{ marginBottom: 6 }}>Pause for Guided Stillness</h3>
      <p style={{ color: 'var(--ss-muted)', maxWidth: 520, margin: '0 auto' }}>
        Center your breath before exploring our sacred journeys and retreats.
      </p>

      <div className="ss-breath-stage">
        <div className="ss-breath-ring" aria-hidden="true" />
        <div className={`ss-breath-orb ${running ? `phase-${currentPhase.key}` : ''}`} aria-live="polite">
          <strong style={{ fontSize: '0.92rem' }}>{running ? currentPhase.label : 'Ready'}</strong>
          <span style={{ fontSize: '1.5rem', fontFamily: 'var(--ss-font-serif)', fontWeight: 700 }}>
            {running ? `${secondsLeft}s` : 'Om'}
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <button type="button" className="ss-btn ss-btn-primary ss-btn-sm" onClick={handleToggle}>
          {running ? 'Pause Practice' : 'Begin Breathing'}
        </button>
        <button type="button" className="ss-btn ss-btn-outline ss-btn-sm" onClick={handleReset}>
          Reset
        </button>
        <span style={{ fontSize: '0.84rem', color: 'var(--ss-muted)' }}>
          Completed Cycles: <strong>{cycles}</strong>
        </span>
      </div>
    </div>
  );
}
