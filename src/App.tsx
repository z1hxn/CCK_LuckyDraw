import './App.css';
import { usePrizeDraw } from './hooks/usePrizeDraw';

import RangeInput from './components/RangeInput';
import DrawDisplay from './components/DrawDisplay';
import History from './components/History';

function App() {
  const {
    range, setRange,
    numbers,
    currentNumber,
    history,
    isGameStarted,
    isDrawing,
    startGame,
    drawNumber,
    resetGame,
  } = usePrizeDraw();

  return (
    <div className="container">
      <div className="card">
        <img
          src={`${import.meta.env.BASE_URL}logo.png`}
          className="logo"
        />
        <h1 className="title">CCK 경품 추첨</h1>

        {!isGameStarted ? (
          <>
            <RangeInput range={range} setRange={setRange} />
            <button className="button" onClick={startGame}>
              추첨 시작
            </button>
          </>
        ) : (
          <>
            <DrawDisplay value={currentNumber} />

            <button
              className={`button draw ${
                numbers.length === 0 || isDrawing ? 'disabled' : ''
              }`}
              onClick={drawNumber}
              disabled={numbers.length === 0 || isDrawing}
            >
              {isDrawing
                ? '추첨 중...'
                : currentNumber === null
                  ? '첫 번째 숫자 뽑기'
                  : '다음 숫자 뽑기'}
            </button>

            <div className="info">
              남은 추첨 번호: {numbers.length}개
            </div>

            <History history={history} />

            <button className="reset-button" onClick={resetGame}>
              추첨 초기화
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default App;