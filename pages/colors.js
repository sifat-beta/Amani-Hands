import Head from 'next/head';
import { useMemo } from 'react';
import QuizGame from '../components/QuizGame';
import { COLORS, shuffle } from '../lib/gameData';

export default function ColorsPage() {
  const rounds = useMemo(() => {
    const allRounds = [];
    COLORS.forEach(color => {
      // 3 objects per color = 30 rounds total
      color.objects.slice(0, 3).forEach(obj => {
        const wrongs = shuffle(COLORS.filter(c => c.id !== color.id))
          .slice(0, 3)
          .map(c => ({
            id: c.id, label: c.name, correct: false,
            color: c.hex,
          }));
        allRounds.push({
          question: `What color is the ${obj.label}?`,
          content: (
            <div style={{ textAlign:'center' }}>
              <div style={{ fontSize: 96, lineHeight:1, marginBottom: 6 }}>{obj.emoji}</div>
              <div style={{ fontFamily:'Nunito,sans-serif', fontWeight:900, fontSize:20, color:'#1B3A2A' }}>
                {obj.label}
              </div>
            </div>
          ),
          answers: shuffle([
            { id: color.id, label: color.name, correct: true, color: color.hex },
            ...wrongs,
          ]),
          columns: 2,
        });
      });
    });
    return shuffle(allRounds);
  }, []);

  // Patch answers to show color swatches
  const patchedRounds = useMemo(() => rounds.map(r => ({
    ...r,
    answers: r.answers.map(a => ({
      ...a,
      emoji: <span style={{
        display:'inline-block', width:28, height:28, borderRadius:'50%',
        background: a.color || '#ccc', border:'3px solid rgba(0,0,0,0.1)',
        flexShrink:0,
      }}/>,
    })),
  })), [rounds]);

  return (
    <>
      <Head><title>Color World 🎨</title></Head>
      <QuizGame
        rounds={patchedRounds}
        title="Color World"
        emoji="🎨"
        themeColor="#2E7D32"
        gameId="colors"
      />
    </>
  );
}
