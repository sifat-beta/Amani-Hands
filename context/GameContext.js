import { createContext, useContext, useState, useEffect } from 'react';

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [stars, setStars] = useState(0);
  const [completed, setCompleted] = useState([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('tinyMindsData');
      if (saved) {
        const d = JSON.parse(saved);
        setStars(d.stars || 0);
        setCompleted(d.completed || []);
      }
    } catch {}
    setMounted(true);
  }, []);

  const persist = (s, c) => {
    try { localStorage.setItem('tinyMindsData', JSON.stringify({ stars: s, completed: c })); } catch {}
  };

  const addStars = (n = 1) => {
    setStars(prev => {
      const next = prev + n;
      persist(next, completed);
      return next;
    });
  };

  const markComplete = (id) => {
    setCompleted(prev => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      persist(stars, next);
      return next;
    });
  };

  return (
    <GameContext.Provider value={{ stars, completed, addStars, markComplete, mounted }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be inside GameProvider');
  return ctx;
}
