import Head from 'next/head';
import { useMemo } from 'react';
import QuizGame from '../components/QuizGame';
import { SHAPES, shuffle } from '../lib/gameData';

function ShapeDisplay({ shape }) {
  const paths = {
    circle:    <circle cx="60" cy="60" r="52" />,
    square:    <rect x="8" y="8" width="104" height="104" rx="10"/>,
    triangle:  <polygon points="60,8 112,112 8,112"/>,
    star:      <polygon points="60,6 73,42 112,42 80,65 92,103 60,80 28,103 40,65 8,42 47,42"/>,
    heart:     <path d="M60,95 C60,95 8,60 8,34 C8,18 20,7 36,7 C46,7 56,14 60,22 C64,14 74,7 84,7 C100,7 112,18 112,34 C112,60 60,95 60,95 Z"/>,
    diamond:   <polygon points="60,6 112,60 60,114 8,60"/>,
    rectangle: <rect x="6" y="24" width="108" height="72" rx="10"/>,
    oval:      <ellipse cx="60" cy="60" rx="54" ry="36"/>,
    pentagon:  <polygon points="60,7 111,44 91,104 29,104 9,44"/>,
    hexagon:   <polygon points="60,6 106,32 106,86 60,112 14,86 14,32"/>,
    crescent:  <path d="M60,8 C32,8 10,32 10,60 C10,88 32,112 60,112 C46,96 38,79 38,60 C38,41 46,24 60,8 Z"/>,
    cross:     <path d="M42,6 L78,6 L78,42 L114,42 L114,78 L78,78 L78,114 L42,114 L42,78 L6,78 L6,42 L42,42 Z"/>,
  };
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:8 }}>
      <svg viewBox="0 0 120 120" width="130" height="130">
        <g fill={shape.color} opacity={0.15}>{paths[shape.id]}</g>
        <g fill="none" stroke={shape.color} strokeWidth="7" strokeDasharray="14 8"
           strokeLinecap="round" strokeLinejoin="round">
          {paths[shape.id]}
        </g>
      </svg>
    </div>
  );
}

export default function ShapesPage() {
  const rounds = useMemo(() => {
    const allRounds = [];
    // 2 rounds per shape = 24 rounds total
    for (let pass = 0; pass < 2; pass++) {
      shuffle(SHAPES).forEach(shape => {
        const wrongs = shuffle(SHAPES.filter(s => s.id !== shape.id))
          .slice(0, 3)
          .map(s => ({ id: s.id, label: s.name, correct: false }));
        allRounds.push({
          question: 'What shape is this?',
          content: <ShapeDisplay shape={shape} />,
          answers: shuffle([{ id: shape.id, label: shape.name, correct: true }, ...wrongs]),
          columns: 2,
        });
      });
    }
    return shuffle(allRounds);
  }, []);

  return (
    <>
      <Head><title>Shape Quest 🔷</title></Head>
      <QuizGame
        rounds={rounds}
        title="Shape Quest"
        emoji="🔷"
        themeColor="#6A1B9A"
        gameId="shapes"
      />
    </>
  );
}
