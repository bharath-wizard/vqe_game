
import { useState } from 'react';
import StartScreen  from './components/StartScreen.jsx';
import IntroScreen  from './components/IntroScreen.jsx';
import AnsatzSelect from './components/AnsatzSelect.jsx';
import GameScreen   from './components/GameScreen.jsx';

type Screen = 'start' | 'intro' | 'ansatz' | 'game';

export default function App() {
  const [screen, setScreen]   = useState<Screen>('start');
  const [ansatz, setAnsatz]   = useState<string>('simple');

  const handleAnsatzSelect = (id: string) => {
    setAnsatz(id);
    setScreen('game');
  };

  const handleReset = () => {
    // Reset but stay in game
  };

  const handleAnsatz = () => {
    setScreen('ansatz');
  };

  return (
    <div className="w-screen h-screen overflow-auto flex flex-col">
      {screen === 'start'  && <StartScreen  onStart={() => setScreen('intro')} />}
      {screen === 'intro'  && <IntroScreen  onContinue={() => setScreen('ansatz')} />}
      {screen === 'ansatz' && <AnsatzSelect onSelect={handleAnsatzSelect} />}
      {screen === 'game'   && (
        <GameScreen
          ansatz={ansatz}
          onReset={handleReset}
          onAnsatz={handleAnsatz}
        />
      )}
    </div>
  );
}
