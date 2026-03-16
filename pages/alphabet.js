import Head from 'next/head';
import { useMemo } from 'react';
import QuizGame from '../components/QuizGame';
import { ALPHABET, shuffle } from '../lib/gameData';

export default function AlphabetPage() {
  const rounds = useMemo(() => {
    return shuffle(ALPHABET).map(item => {
      const wrongs = shuffle(ALPHABET.filter(a => a.letter !== item.letter))
        .slice(0, 3)
        .map(a => ({ id: a.letter, label: a.letter, correct: false }));
      return {
        question: `"${item.word}" starts with which letter?`,
        content: (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 88, lineHeight: 1, marginBottom: 8 }}>{item.emoji}</div>
            <div style={{
              fontFamily: 'Nunito, sans-serif', fontWeight: 900,
              fontSize: 22, color: item.color,
            }}>{item.word}</div>
          </div>
        ),
        answers: shuffle([{ id: item.letter, label: item.letter, correct: true }, ...wrongs]),
        columns: 2,
      };
    });
  }, []);

  return (
    <>
      <Head><title>Letter Quiz 🔤</title></Head>
      <QuizGame
        rounds={rounds}
        title="Letter Quiz"
        emoji="🔤"
        themeColor="#1565C0"
        gameId="alphabet"
      />
    </>
  );
}
