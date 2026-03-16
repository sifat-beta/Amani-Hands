import { useEffect, useState } from 'react';

const COLORS = ['#FF6B6B','#4ECDC4','#FFD93D','#C084FC','#FF9F43','#54A0FF','#5F27CD','#48DBFB'];

export default function Celebration({ show, message = '🌟 Amazing!', onDone }) {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    if (!show) return;
    setPieces(Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: COLORS[i % COLORS.length],
      w: Math.random() * 14 + 6,
      h: Math.random() * 10 + 5,
      delay: Math.random() * 0.8,
      dur: Math.random() * 1.5 + 1.8,
      rot: Math.random() * 360,
      round: Math.random() > 0.5,
    })));
    const t = setTimeout(() => onDone?.(), 2800);
    return () => clearTimeout(t);
  }, [show]);

  if (!show) return null;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 2000,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(0,0,0,0.25)',
    }} onClick={() => onDone?.()}>
      {/* Confetti */}
      {pieces.map(p => (
        <div key={p.id} style={{
          position: 'absolute',
          left: `${p.x}%`,
          top: '-30px',
          width: p.w,
          height: p.h,
          background: p.color,
          borderRadius: p.round ? '50%' : '3px',
          animation: `confettiFall ${p.dur}s ${p.delay}s ease-in forwards`,
          transform: `rotate(${p.rot}deg)`,
          pointerEvents: 'none',
        }}/>
      ))}
      {/* Message card */}
      <div style={{
        background: 'white',
        borderRadius: 32,
        padding: '28px 52px',
        textAlign: 'center',
        boxShadow: '0 24px 80px rgba(0,0,0,0.25)',
        animation: 'starPop 0.5s cubic-bezier(0.34,1.56,0.64,1)',
        cursor: 'pointer',
      }}>
        <div style={{ fontSize: 52, marginBottom: 4 }}>🎉</div>
        <div style={{
          fontFamily: 'Nunito, sans-serif',
          fontWeight: 900,
          fontSize: 32,
          color: '#1a3a5c',
          lineHeight: 1.2,
        }}>{message}</div>
        <div style={{
          fontFamily: 'Nunito, sans-serif',
          fontSize: 16,
          color: '#888',
          marginTop: 10,
          fontWeight: 600,
        }}>Tap to continue</div>
      </div>
    </div>
  );
}
