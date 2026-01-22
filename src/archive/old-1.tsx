import React, { useState } from 'react';
import './App.css';

const PrizeDraw = () => {

  // 상태 관리
  const [range, setRange] = useState({ min: 1, max: 100 }); // 기본 경품 번호 범위
  const [numbers, setNumbers] = useState([]); // 뽑을 수 있는 숫자들 
  const [currentNumber, setCurrentNumber] = useState<number | "loading" | null>(null);
  const [history, setHistory] = useState([]); // 이미 뽑은 숫자 기록
  const [isGameStarted, setIsGameStarted] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);

  const shuffleArray = (array) => {
    let currentIndex = array.length, randomIndex;
    while (currentIndex !== 0) {
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;
      [array[currentIndex], array[randomIndex]] = [
        array[randomIndex], array[currentIndex]];
    }
    return array;
  };

  // 게임 시작
  const startGame = () => {
    const min = parseInt(range.min);
    const max = parseInt(range.max);

    if (min >= max) {
      alert("시작 숫자가 끝 숫자보다 작아야 합니다.");
      return;
    }

    // min부터 max까지의 배열 생성
    const newNumbers = Array.from({ length: max - min + 1 }, (_, i) => i + min);

    // 섞어서 상태 저장
    setNumbers(shuffleArray(newNumbers));
    setHistory([]);
    setCurrentNumber(null);
    setIsGameStarted(true);
  };

  // 숫자 하나 뽑기
  const drawNumber = () => {
    if (numbers.length === 0 || isDrawing) {
      return;
    }

    setIsDrawing(true);
    setCurrentNumber("loading");

    setTimeout(() => {
      const newNumbers = [...numbers];
      const drawn = newNumbers.pop();

      setCurrentNumber(drawn);
      setNumbers(newNumbers);
      setHistory(prev => [drawn, ...prev]);
      setIsDrawing(false);
    }, 3000);
  };

  // 리셋
  const resetGame = () => {
    setIsGameStarted(false);
    setNumbers([]);
    setCurrentNumber(null);
    setHistory([]);
  };

  const LoadingDots = () => (
    <div className="loading-dots">
      <div className="loading-dot delay-1" />
      <div className="loading-dot delay-2" />
      <div className="loading-dot delay-3" />
    </div>
  );

  return (
    <div className="container">
      <div className="card">
        <img
          src={`${import.meta.env.BASE_URL}logo.png`}
          alt="CCK Logo"
          className="logo"
        />
        <h1 className="title">CCK 경품 추첨</h1>

        {!isGameStarted ? (
          <div>
            <div className="input-group">
              <div className="input-wrapper">
                <span className="input-label">최소</span>
                <input
                  type="number"
                  value={range.min}
                  onChange={(e) => setRange({ ...range, min: e.target.value })}
                  className="input"
                />
              </div>
              <div className="input-wrapper">
                <span className="input-label">최대</span>
                <input
                  type="number"
                  value={range.max}
                  onChange={(e) => setRange({ ...range, max: e.target.value })}
                  className="input"
                />
              </div>
            </div>
            <button className="button" onClick={startGame}>
              추첨 시작
            </button>
          </div>
        ) : (
          <div>
            <div className="display-number">
              {currentNumber === "loading" ? <LoadingDots /> : currentNumber !== null ? currentNumber : "?"}
            </div>

            <button
              className={`button draw ${numbers.length === 0 || isDrawing ? 'disabled' : ''}`}
              onClick={drawNumber}
              disabled={numbers.length === 0 || isDrawing}
            >
              {isDrawing ? "추첨 중..." : currentNumber === null ? "첫 번째 숫자 뽑기" : "다음 숫자 뽑기"}
            </button>

            <div className="info">
              남은 추첨 번호: {numbers.length}개
            </div>

            {history.length > 0 && (
              <div className="history">
                <strong>추첨 결과:</strong><br />
                {history.join(', ')}
              </div>
            )}

            <button className="reset-button" onClick={resetGame}>
              추첨 초기화
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PrizeDraw;
