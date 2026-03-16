import { useState, useCallback } from 'react';
import { useRouter } from 'next/router';
import { useGame } from '../context/GameContext';
import { playSuccess, playWrong, playCelebration } from '../lib/sounds';
import Celebration from './Celebration';

export default function QuizGame({
  rounds,
  title,
  emoji,
  themeColor = '#3AA066',
  gameId,
  onComplete,
}) {
  const router = useRouter();
  const { addStars, markComplete, stars } = useGame();
  const [round, setRound] = useState(0);
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState('idle');
  const [celebrate, setCelebrate] = useState(false);

  const r = rounds[round];
  const progress = (round / rounds.length) * 100;

  const handleAnswer = useCallback((ans) => {
    if (status !== 'idle' || selected !== null) return;
    setSelected(ans.id);

    if (ans.correct) {
      playSuccess();
      setStatus('correct');
      setTimeout(() => {
        setStatus('idle');
        setSelected(null);
        if (round >= rounds.length - 1) {
          addStars(3);
          markComplete(gameId);
          playCelebration();
          setCelebrate(true);
        } else {
          setRound(p => p + 1);
        }
      }, 900);
    } else {
      playWrong();
      setStatus('wrong');
      setTimeout(() => {
        setStatus('idle');
        setSelected(null);
      }, 700);
    }
  }, [status, selected, round, rounds.length, gameId, addStars, markComplete]);

  const cols = r.columns || 2;

  return (
    <div style={{
      minHeight: '100vh',
      maxWidth: 480,
      margin: '0 auto',
      background: 'linear-gradient(180deg, #87D4F5 0%, #52CC8A 42%, #3A9E6A 100%)',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: 'Nunito, sans-serif',
    }}>
      {/* Clouds */}
      <Cloud style={{ top: 30, left: '5%', width: 100, height: 38 }} />
      <Cloud style={{ top: 18, right: '8%', width: 130, height: 46 }} />
      <Cloud style={{ top: 70, left: '38%', width: 80, height: 30 }} />

      {/* Grass strip at bottom */}
      <div style={{
        position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
        width: '100%', maxWidth: 480, height: 56,
        background: 'linear-gradient(0deg, #2A7A48 0%, #3CB86A 100%)',
        zIndex: 1,
        borderTop: '4px solid #1E5E38',
      }}>
        <GrassDecor />
      </div>

      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 18px 8px',
        position: 'relative', zIndex: 10,
      }}>
        <button onClick={() => router.push('/')} style={{
          background: 'rgba(255,255,255,0.92)', border: 'none',
          borderRadius: '50%', width: 46, height: 46,
          fontSize: 20, cursor: 'pointer',
          boxShadow: '0 3px 10px rgba(0,0,0,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>←</button>

        <div style={{
          background: 'rgba(255,255,255,0.92)', borderRadius: 24,
          padding: '8px 18px', fontWeight: 900, fontSize: 17, color: '#1B3A2A',
          boxShadow: '0 3px 10px rgba(0,0,0,0.12)',
        }}>
          {emoji} {title}
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.92)', borderRadius: 24,
          padding: '8px 14px', fontWeight: 900, fontSize: 17, color: '#1B3A2A',
          boxShadow: '0 3px 10px rgba(0,0,0,0.12)',
        }}>⭐ {stars}</div>
      </div>

      {/* Progress bar */}
      <div style={{ padding: '0 20px 4px', position: 'relative', zIndex: 10 }}>
        <div style={{
          height: 10, background: 'rgba(255,255,255,0.35)',
          borderRadius: 10, overflow: 'hidden',
        }}>
          <div style={{
            height: '100%', background: 'white',
            borderRadius: 10, width: `${progress}%`,
            transition: 'width 0.4s ease',
          }} />
        </div>
        <div style={{
          textAlign: 'right', fontSize: 13, fontWeight: 700,
          color: 'rgba(255,255,255,0.9)', marginTop: 3,
        }}>{round + 1} / {rounds.length}</div>
      </div>

      {/* Question card */}
      <div style={{
        margin: '0 18px',
        background: 'white',
        borderRadius: 24,
        padding: '18px 20px',
        boxShadow: '0 6px 24px rgba(0,0,0,0.14)',
        position: 'relative', zIndex: 10,
      }}>
        <div style={{
          fontWeight: 900, fontSize: 20, color: '#1B3A2A',
          textAlign: 'center', lineHeight: 1.3, marginBottom: 16,
        }}>{r.question}</div>

        {/* Content area */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          minHeight: 140,
          animation: 'float 3s ease-in-out infinite',
        }}>
          {r.content}
        </div>
      </div>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Answer buttons */}
      <div style={{
        padding: '12px 18px 72px',
        position: 'relative', zIndex: 10,
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: 12,
        }}>
          {r.answers.map(ans => {
            const isSelected = selected === ans.id;
            const isCorrect = isSelected && status === 'correct';
            const isWrong = isSelected && status === 'wrong';
            const bgColor = isCorrect ? '#4B9EFF' : isWrong ? '#FF5252' : 'white';
            const textColor = isCorrect || isWrong ? 'white' : '#1B3A2A';

            return (
              <button
                key={ans.id}
                onClick={() => handleAnswer(ans)}
                style={{
                  background: bgColor,
                  border: `3px solid ${isCorrect ? '#2979FF' : isWrong ? '#D32F2F' : 'rgba(0,0,0,0.06)'}`,
                  borderRadius: 20,
                  padding: '14px 10px',
                  cursor: 'pointer',
                  boxShadow: isSelected
                    ? `0 4px 0 ${isCorrect ? '#1A5FCC' : '#B71C1C'}`
                    : '0 5px 0 rgba(0,0,0,0.1), 0 6px 16px rgba(0,0,0,0.08)',
                  transition: 'all 0.15s',
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center', gap: 4,
                  animation: isWrong ? 'wiggle 0.4s ease' : 'none',
                  transform: isSelected ? 'translateY(3px)' : 'translateY(0)',
                  touchAction: 'manipulation',
                  minHeight: 70,
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {ans.emoji && (
                  <span style={{ fontSize: 32, lineHeight: 1 }}>{ans.emoji}</span>
                )}
                <span style={{
                  fontFamily: 'Nunito, sans-serif',
                  fontWeight: 900,
                  fontSize: ans.emoji ? 15 : 28,
                  color: textColor,
                  lineHeight: 1,
                }}>{ans.label}</span>
                {ans.sublabel && (
                  <span style={{ fontSize: 12, color: textColor, opacity: 0.8, fontWeight: 700 }}>
                    {ans.sublabel}
                  </span>
                )}
                {isCorrect && (
                  <div style={{
                    position: 'absolute', top: 6, right: 8,
                    fontSize: 18, animation: 'pop 0.3s ease',
                  }}>✓</div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <Celebration
        show={celebrate}
        message={`🌟 ${title} complete!\n+3 Stars!`}
        onDone={() => { setCelebrate(false); onComplete?.(); }}
      />
    </div>
  );
}

function Cloud({ style }) {
  return (
    <div style={{
      position: 'absolute',
      background: 'rgba(255,255,255,0.88)',
      borderRadius: 50,
      ...style,
      zIndex: 0,
    }}>
      <div style={{
        position: 'absolute', background: 'rgba(255,255,255,0.88)',
        borderRadius: '50%', width: '55%', height: '170%', top: '-38%', left: '12%',
      }} />
      <div style={{
        position: 'absolute', background: 'rgba(255,255,255,0.88)',
        borderRadius: '50%', width: '40%', height: '140%', top: '-22%', right: '12%',
      }} />
    </div>
  );
}

function GrassDecor() {
  return (
    <div style={{ display: 'flex', gap: 8, padding: '4px 14px', alignItems: 'flex-end' }}>
      {['🌸', '🌿', '🍀', '🌺', '🌿', '🌸', '🍀', '🌺', '🌿', '🌸'].map((e, i) => (
        <span key={i} style={{ fontSize: 18, opacity: 0.85 }}>{e}</span>
      ))}
    </div>
  );
}
