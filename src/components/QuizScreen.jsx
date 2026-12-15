import { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/quizData';
import HogwartsPanelFrame from './HogwartsPanelFrame';

export default function QuizScreen({ onCompleteQuiz, onBackToGate }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [questionStates, setQuestionStates] = useState({});

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const isLastQuestion = currentIndex === QUIZ_QUESTIONS.length - 1;

  const currentState = questionStates[currentIndex] || {
    wrongIndices: [],
    isSolved: false,
    feedback: null,
  };

  const handleSelectOption = (option, index) => {
    if (option.isCorrect) {
      setQuestionStates((prev) => ({
        ...prev,
        [currentIndex]: {
          ...currentState,
          isSolved: true,
          feedback: {
            type: 'success',
            text: currentQuestion.successFeedback,
          },
        },
      }));
    } else {
      const alreadyMarkedWrong = currentState.wrongIndices.includes(index);
      setQuestionStates((prev) => ({
        ...prev,
        [currentIndex]: {
          ...currentState,
          wrongIndices: alreadyMarkedWrong
            ? currentState.wrongIndices
            : [...currentState.wrongIndices, index],
          feedback: {
            type: 'error',
            text: option.wrongFeedback,
          },
        },
      }));
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      onCompleteQuiz();
      return;
    }
    setCurrentIndex((prev) => prev + 1);
  };

  const letters = ['A', 'B', 'C', 'D'];

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-10 text-[#f3ead8]">
      {/* Ambient magical glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(212,175,55,0.1),transparent_65%)]" />

      {/* Top navigation bar */}
      <div className="relative z-10 w-full max-w-2xl flex items-center justify-between mb-5 text-xs text-slate-400">
        <button
          onClick={onBackToGate}
          className="font-magic tracking-wider hover:text-[#f3d479] transition cursor-pointer"
        >
          ← Back to Streetlamp
        </button>
        <span className="font-magic tracking-[0.2em] uppercase text-[#f3d479]/90">
          O.W.L. Examination
        </span>
      </div>

      {/* Constellation Diamond Progress Tracker */}
      <div className="relative z-10 w-full max-w-md flex items-center justify-between mb-7 px-4">
        <div className="pointer-events-none absolute left-8 right-8 top-1/2 -translate-y-1/2 h-px bg-[#c99e32]/30" />
        {QUIZ_QUESTIONS.map((q, idx) => {
          const isDone = questionStates[idx]?.isSolved;
          const isCurrent = idx === currentIndex;

          return (
            <div key={q.id} className="relative z-10 flex items-center justify-center">
              <div
                className={`h-3.5 w-3.5 rotate-45 border transition-all duration-500 ${
                  isDone
                    ? 'border-[#fae49c] bg-[#d4af37] shadow-[0_0_12px_rgba(243,212,121,0.75)] scale-110'
                    : isCurrent
                    ? 'border-[#f3d479] bg-[#161c2e] scale-125 shadow-[0_0_10px_rgba(243,212,121,0.4)]'
                    : 'border-[#c99e32]/45 bg-[#090c15]'
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Main Field Guide Question Card */}
      <div className="relative z-10 w-full max-w-2xl">
        <HogwartsPanelFrame
          archLabel={`Trial ${currentIndex + 1} of ${QUIZ_QUESTIONS.length}`}
        >
          {currentState.isSolved && (
            <p className="text-center text-xs italic text-amber-200/70 mb-2">
              (Tip: select even the wrong ones!)
            </p>
          )}

          {/* Question Statement */}
          <h2 className="text-center font-magic text-xl sm:text-2xl font-bold text-amber-50 leading-snug mb-6">
            {currentQuestion.question}
          </h2>

          {/* 4 Spell-Slot Answer Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, idx) => {
              const isWrong = currentState.wrongIndices.includes(idx);
              const isRightSelected = currentState.isSolved && option.isCorrect;

              let slotStyle =
                'border-[#c99e32]/35 bg-[#080b14]/85 text-slate-200 hover:border-[#f3d479]/80 hover:bg-[#13192b]/90 cursor-pointer active:scale-[0.99]';
              let diamondStyle =
                'border-[#d4af37]/60 bg-[#0d1220] text-[#f3d479]';

              if (isWrong) {
                slotStyle =
                  'border-red-800/75 bg-[#270d10]/70 text-red-300/80 line-through hover:border-red-500/70 cursor-pointer active:scale-[0.99]';
                diamondStyle =
                  'border-red-600/70 bg-red-950 text-red-300';
              } else if (isRightSelected) {
                slotStyle =
                  'border-[#d4af37] bg-gradient-to-r from-[#143326]/90 via-[#0e261c]/95 to-[#143326]/90 text-emerald-100 shadow-[0_0_22px_rgba(212,175,55,0.25)] cursor-pointer active:scale-[0.99]';
                diamondStyle =
                  'border-[#fae49c] bg-[#d4af37] text-[#090c15]';
              }

              return (
                <div key={idx} className="w-full">
                  <button
                    onClick={() => handleSelectOption(option, idx)}
                    className={`flex items-center gap-4 rounded-lg border px-4 py-3.5 text-left text-sm sm:text-base transition-all duration-200 ${slotStyle}`}
                    style={{ width: '100%' }}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 rotate-45 items-center justify-center border font-magic text-xs font-bold transition-colors ${diamondStyle}`}
                    >
                      <span className="-rotate-45">{letters[idx]}</span>
                    </span>
                    <span className="leading-snug">{option.text}</span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Custom Feedback Box */}
          {currentState.feedback && (
            <div
              className={`mt-6 rounded-lg border px-4 py-3.5 text-sm leading-relaxed transition-all ${
                currentState.feedback.type === 'error'
                  ? 'border-red-800/75 bg-[#2b0f13]/85 text-red-200'
                  : 'border-[#d4af37]/65 bg-[#122e22]/85 text-emerald-100'
              }`}
            >
              <span className="font-magic font-bold uppercase tracking-wider text-xs block mb-1 text-[#f3d479]">
                {currentState.feedback.type === 'error' ? '⚡ MEEEEC!' : '✨ CORRECT!'}
              </span>
              {currentState.feedback.text}
            </div>
          )}

          {/* Footer Navigation */}
          <div className="mt-7 flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
            {currentIndex > 0 ? (
              <button
                onClick={handlePrev}
                className="rounded-lg border border-[#c99e32]/40 bg-[#080b14]/80 px-5 py-2.5 font-magic text-xs font-bold tracking-wider text-slate-300 transition hover:border-[#f3d479] hover:text-[#f3d479] cursor-pointer"
              >
                ← Previous Question
              </button>
            ) : (
              <div />
            )}

            {currentState.isSolved && (
              <button
                onClick={handleNext}
                className="rounded-lg border border-[#f7e094]/80 bg-gradient-to-b from-[#d4af37] via-[#b88f28] to-[#8c691e] px-7 py-2.5 font-magic text-xs sm:text-sm font-bold uppercase tracking-wider text-[#090c15] shadow-[0_0_20px_rgba(212,175,55,0.3)] transition hover:scale-[1.03] hover:brightness-110 cursor-pointer"
              >
                {isLastQuestion ? 'What lies ahead? →' : 'Next Question →'}
              </button>
            )}
          </div>
        </HogwartsPanelFrame>
      </div>
    </div>
  );
}