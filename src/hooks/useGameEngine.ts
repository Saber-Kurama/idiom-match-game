import { useState, useEffect, useCallback } from 'react';
import { getRandomIdioms, idiomsData } from '../data/idioms';
import type { Idiom } from '../data/idioms';
import confetti from 'canvas-confetti';

export interface TileData {
  id: string;
  char: string;
  isMatched: boolean;
  isError: boolean;
}

export const useGameEngine = () => {
  const [tiles, setTiles] = useState<TileData[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [level, setLevel] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [recentMatch, setRecentMatch] = useState<Idiom | null>(null);

  const IDIOMS_PER_LEVEL = 4; // 4x4 grid

  const initGame = useCallback(() => {
    const activeIdioms = getRandomIdioms(IDIOMS_PER_LEVEL);
    const chars = activeIdioms.flatMap(idiom => idiom.word.split(''));
    
    // Shuffle characters
    const shuffledChars = chars.sort(() => 0.5 - Math.random());
    
    const initialTiles = shuffledChars.map((char, index) => ({
      id: `tile-${index}-${char}`,
      char,
      isMatched: false,
      isError: false,
    }));

    setTiles(initialTiles);
    setSelectedIds([]);
    setIsGameOver(false);
    setIsProcessing(false);
    setRecentMatch(null);
  }, []);

  // Initialize on first mount
  useEffect(() => {
    initGame();
  }, [initGame]);

  const handleTileClick = useCallback((id: string) => {
    if (isProcessing || isGameOver) return;

    const tile = tiles.find(t => t.id === id);
    if (!tile || tile.isMatched) return;

    setSelectedIds(prev => {
      // Deselect logic
      if (prev.includes(id)) {
        return prev.filter(selectedId => selectedId !== id);
      }
      
      // Select logic
      if (prev.length < 4) {
        return [...prev, id];
      }
      return prev;
    });
  }, [tiles, isProcessing, isGameOver]);

  // Check for match when 4 tiles are selected
  useEffect(() => {
    if (selectedIds.length === 4) {
      setIsProcessing(true);
      
      const selectedChars = selectedIds.map(id => tiles.find(t => t.id === id)?.char).join('');
      const matchedIdiom = idiomsData.find(i => i.word === selectedChars);
      
      // Exact order match against any idiom in the full dictionary
      if (matchedIdiom) {
        // Success
        setRecentMatch(matchedIdiom);

        setTiles(prev => prev.map(t => 
          selectedIds.includes(t.id) ? { ...t, isMatched: true } : t
        ));
        setScore(s => s + 100);
        setSelectedIds([]);
        setIsProcessing(false);
        
        // Update tiles to matched
        setTiles(currentTiles => {
          return currentTiles.map(t => 
            selectedIds.includes(t.id) ? { ...t, isMatched: true } : t
          );
        });
      } else {
        // Error
        setTiles(prev => prev.map(t => 
          selectedIds.includes(t.id) ? { ...t, isError: true } : t
        ));
        
        setTimeout(() => {
          setTiles(prev => prev.map(t => ({ ...t, isError: false })));
          setSelectedIds([]);
          setIsProcessing(false);
        }, 600); // Wait for shake animation
      }
    }
  }, [selectedIds, tiles]);

  const nextLevel = useCallback(() => {
    setLevel(l => l + 1);
    initGame();
  }, [initGame]);

  const clearRecentMatch = useCallback(() => {
    setRecentMatch(null);
    if (tiles.length > 0 && tiles.every(t => t.isMatched)) {
      setTimeout(() => {
        setIsGameOver(true);
        triggerWinConfetti();
      }, 300); // Small delay for better UX after closing toast
    }
  }, [tiles]);

  const resetGame = useCallback(() => {
    setScore(0);
    setLevel(1);
    initGame();
  }, [initGame]);

  return {
    tiles,
    selectedIds,
    score,
    level,
    isGameOver,
    recentMatch,
    handleTileClick,
    nextLevel,
    resetGame,
    clearRecentMatch
  };
};

const triggerWinConfetti = () => {
  const duration = 3 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 2000 };

  const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

  const interval: any = setInterval(function() {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
    confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
  }, 250);
};
