import { useState } from 'react'
import './App.css';

function startGame(){
  null
}
function App() {
  const [range, setRange] = useState({ min: 1, max: 100}); // 추첨 범위 (기본값)
  const [numbers, setNumbers] = useState([]); // 뽑을수 있는 숫자들
  const [currentNumber, setCurrentNumber] = useState(null) // 현재 추첨중인 숫자
  const [history, setHistory] = useState([]) // 이미 뽑은 숫자 리고
  const [isGameStarted, setIsGameStarted] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);

  return (
    <div className="container">
      <div className="card">
        <img src="logo.png" className="logo" />
        <h1 className="title">CCK 경품 추첨</h1>
        { !isGameStarted ? ( // 준비 화면
          <div>
            <div className="input-group">
              <div className="input-wrapper">
                <span className="input-label">최소</span>
                <input
                  type="number"
                  className="input"
                  value={range.min}
                  onChange={(e) => setRange({ ...range, min: Number(e.target.value) })} />
              </div> 
              <div className="input-wrapper">
                <span className="input-label">최대</span>
                <input
                  type="number"
                  className="input"
                  value={range.max}
                  onChange={(e) => setRange({ ...range, max: Number(e.target.value) })} />
              </div>
            </div>
            <button className="button" onClick={startGame}>
              추첨 시작
            </button>
          </div>
        ) : ( // 추첨 화면
          null
        )}
      </div>
    </div>
  )
}

export default App;