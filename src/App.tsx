import { useState } from 'react';
import { SceneBackdrop } from './components/SceneBackdrop';
import { Header } from './components/Header';
import { ScanlineOverlay } from './components/ScanlineOverlay';
import { DailyQuestion } from './components/DailyQuestion';
import { soundFX } from './utils/audio';
import { seasonForDay, useUtcDay } from './utils/calendar';

export function App() {
  const day = useUtcDay();
  const season = seasonForDay(day);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [scanlinesEnabled, setScanlinesEnabled] = useState(false);

  function toggleSound() {
    soundFX.enabled = !soundEnabled;
    setSoundEnabled(soundFX.enabled);
    if (soundFX.enabled) soundFX.playClick();
  }

  return (
    <div data-season={season} className="relative min-h-screen w-full overflow-hidden flex flex-col font-mono bg-navy-950 text-slate-100">
      <SceneBackdrop season={season} />
      <ScanlineOverlay enabled={scanlinesEnabled} />
      <Header season={season} soundEnabled={soundEnabled} onToggleSound={toggleSound}
        scanlinesEnabled={scanlinesEnabled} onToggleScanlines={() => setScanlinesEnabled(!scanlinesEnabled)} />
      <main className="w-full flex-1 flex flex-col items-center justify-center px-4 pt-3 pb-10 relative z-10">
        <DailyQuestion key={day} day={day} />
      </main>
    </div>
  );
}
