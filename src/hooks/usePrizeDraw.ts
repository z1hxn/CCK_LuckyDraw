import { useState } from 'react';
import { shuffleArray } from '../utils/shuffleArray';

export function usePrizeDraw() {
  const [range, setRange] = useState({ min: 1, max: 100 });
  const [numbers, setNumbers] = useState<number[]>([]);
  const [currentNumber, setCurrentNumber] =
    useState<number | 'loading' | null>(null);
  const [history, setHistory] = useState<number[]>([]);
  const [isGameStarted, setIsGameStarted] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);

  const startGame = () => {
    const min = Number(range.min);
    const max = Number(range.max);

    if (min >= max) {
      alert('시작 숫자가 끝 숫자보다 작아야 합니다.');
      return;
    }

    const pool = Array.from(
      { length: max - min + 1 },
      (_, i) => i + min
    );

    setNumbers(shuffleArray(pool));
    setHistory([]);
    setCurrentNumber(null);
    setIsGameStarted(true);
  };

  const drawNumber = () => {
    if (numbers.length === 0 || isDrawing) return;

    setIsDrawing(true);
    setCurrentNumber('loading');

    setTimeout(() => {
      const next = [...numbers];
      const drawn = next.pop()!;

      setNumbers(next);
      setCurrentNumber(drawn);
      setHistory(prev => [drawn, ...prev]);
      setIsDrawing(false);
    }, 3000);
  };

  const resetGame = () => {
    setIsGameStarted(false);
    setNumbers([]);
    setCurrentNumber(null);
    setHistory([]);
  };

  return {
    range, setRange,
    numbers,
    currentNumber,
    history,
    isGameStarted,
    isDrawing,
    startGame,
    drawNumber,
    resetGame,
  };
}