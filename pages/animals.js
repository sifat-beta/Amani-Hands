import Head from 'next/head';
import { useMemo } from 'react';
import QuizGame from '../components/QuizGame';
import { ANIMALS, shuffle } from '../lib/gameData';

export default function AnimalsPage() {
  const rounds = useMemo(() => {
    const allRounds = [];

    // Mode 1: "What animal is this?" — see emoji, pick name
    shuffle(ANIMALS).forEach(animal => {
      const wrongs = shuffle(ANIMALS.filter(a => a.id !== animal.id))
        .slice(0, 3)
        .map(a => ({ id: a.id, label: a.name, correct: false }));
      allRounds.push({
        question: 'What animal is this?',
        content: (
          <div style={{ textAlign:'center' }}>
            <div style={{ fontSize:100, lineHeight:1, animation:'float 2.5s ease-in-out infinite' }}>
              {animal.emoji}
            </div>
          </div>
        ),
        answers: shuffle([{ id: animal.id, label: animal.name, correct: true }, ...wrongs]),
        columns: 2,
      });
    });

    // Mode 2: "What sound does this animal make?" — see emoji + name, pick sound
    shuffle(ANIMALS).filter(a => a.sound !== '...').forEach(animal => {
      const wrongs = shuffle(ANIMALS.filter(a => a.id !== animal.id && a.sound !== '...'))
        .slice(0, 3)
        .map(a => ({ id: a.id + '_s', label: a.sound, correct: false }));
      allRounds.push({
        question: `What sound does the ${animal.name} make?`,
        content: (
          <div style={{ textAlign:'center' }}>
            <div style={{ fontSize:88, lineHeight:1, marginBottom:8 }}>{animal.emoji}</div>
            <div style={{fontFamily:'Nunito,sans-serif',fontWeight:900,fontSize:20,color:'#1B3A2A'}}>{animal.name}</div>
          </div>
        ),
        answers: shuffle([{ id: animal.id + '_s', label: animal.sound, correct: true }, ...wrongs]),
        columns: 2,
      });
    });

    return shuffle(allRounds);
  }, []);

  return (
    <>
      <Head><title>Animal Kingdom 🐾</title></Head>
      <QuizGame
        rounds={rounds}
        title="Animal Kingdom"
        emoji="🐾"
        themeColor="#AD1457"
        gameId="animals"
      />
    </>
  );
}
