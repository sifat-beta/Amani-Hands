import Head from 'next/head';
import { useMemo } from 'react';
import QuizGame from '../components/QuizGame';
import { shuffle } from '../lib/gameData';

const ANIMAL_EMOJIS = ['🐱','🐶','🐸','🦋','🐝','🐢','🦆','🐣','🦊','🐧',
                       '🦄','🐘','🦒','🦓','🐙','🦀','🐠','🦁','🐯','🐮'];

export default function NumbersPage() {
  const rounds = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => {
      const n = i + 1;
      const animal = ANIMAL_EMOJIS[i];
      const allNums = Array.from({ length: 20 }, (_, j) => j + 1);
      const wrongs = shuffle(allNums.filter(x => x !== n)).slice(0, 5)
        .map(w => ({ id: `${w}`, label: `${w}`, correct: false }));
      const answers = shuffle([{ id: `${n}`, label: `${n}`, correct: true }, ...wrongs]);
      const fontSize = n <= 6 ? 52 : n <= 12 ? 38 : 28;
      return {
        question: 'How many animals are there?',
        content: (
          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: 6,
            justifyContent: 'center', alignItems: 'center',
            maxWidth: 260, margin: '0 auto',
          }}>
            {Array.from({ length: n }, (_, k) => (
              <span key={k} style={{ fontSize, lineHeight: 1 }}>{animal}</span>
            ))}
          </div>
        ),
        answers,
        columns: 3,
      };
    });
  }, []);

  return (
    <>
      <Head><title>Count & Pick 🔢</title></Head>
      <QuizGame
        rounds={rounds}
        title="Count & Pick"
        emoji="🔢"
        themeColor="#E65100"
        gameId="numbers"
      />
    </>
  );
}
