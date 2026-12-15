import { useState, useEffect } from 'react';
import GatekeeperScreen from './components/GatekeeperScreen';
import QuizScreen from './components/QuizScreen';
import TransitionScreen from './components/TransitionScreen';
import RewardsBoard from './components/RewardsBoard';

const AMBIENT_MOTES = [
  { top: '12%', left: '14%', size: 3, duration: '7.5s', delay: '0s' },
  { top: '24%', left: '82%', size: 4, duration: '8.5s', delay: '1.2s' },
  { top: '68%', left: '18%', size: 3, duration: '6.8s', delay: '2.1s' },
  { top: '76%', left: '85%', size: 3.5, duration: '9s', delay: '0.7s' },
  { top: '42%', left: '8%', size: 2.5, duration: '7s', delay: '3.1s' },
  { top: '38%', left: '91%', size: 3, duration: '8s', delay: '1.8s' },
  { top: '86%', left: '48%', size: 3, duration: '7.2s', delay: '2.6s' },
  { top: '16%', left: '52%', size: 2.5, duration: '8.8s', delay: '0.4s' },
];

export default function App() {
  const [screen, setScreen] = useState('gate'); // 'gate' | 'quiz' | 'transition' | 'rewards'
  const [hasCompletedQuiz, setHasCompletedQuiz] = useState(() => {
    return localStorage.getItem('hp30_quiz_completed') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('hp30_quiz_completed', String(hasCompletedQuiz));
  }, [hasCompletedQuiz]);

  const handleCompleteQuiz = () => {
    setHasCompletedQuiz(true);
    setScreen('transition');
  };

  return (
    <main className="relative min-h-screen bg-[#060811] text-[#f3ead8] overflow-hidden">
      {/* Global Ancient Magic Floating Motes */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {AMBIENT_MOTES.map((mote, i) => (
          <span
            key={i}
            style={{
              top: mote.top,
              left: mote.left,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              '--mote-duration': mote.duration,
              '--mote-delay': mote.delay,
            }}
            className="animate-magic-mote absolute rounded-full bg-[#fae49c] shadow-[0_0_10px_rgba(243,212,121,0.85)]"
          />
        ))}
      </div>

      {screen === 'gate' && (
        <GatekeeperScreen
          onStartQuiz={() => setScreen('quiz')}
          onSkipToRewards={() => setScreen('rewards')}
          hasCompletedQuiz={hasCompletedQuiz}
        />
      )}

      {screen === 'quiz' && (
        <QuizScreen
          onCompleteQuiz={handleCompleteQuiz}
          onBackToGate={() => setScreen('gate')}
        />
      )}

      {screen === 'transition' && (
        <TransitionScreen onTransitionEnd={() => setScreen('rewards')} />
      )}

      {screen === 'rewards' && (
        <RewardsBoard
          onBackToGate={() => setScreen('gate')}
          onRetakeQuiz={() => setScreen('quiz')}
          onReplayTransition={() => setScreen('transition')}
        />
      )}
    </main>
  );
}