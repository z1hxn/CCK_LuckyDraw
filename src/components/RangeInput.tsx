interface Props {
  range: { min: number; max: number };
  setRange: (v: { min: number; max: number }) => void;
}

function RangeInput({ range, setRange }: Props) {
  return (
    <div className="input-group">
      <div className="input-wrapper">
        <span className="input-label">최소</span>
        <input
          type="number"
          className="input"
          value={range.min}
          onChange={e =>
            setRange({ ...range, min: Number(e.target.value) })
          }
        />
      </div>

      <div className="input-wrapper">
        <span className="input-label">최대</span>
        <input
          type="number"
          className="input"
          value={range.max}
          onChange={e =>
            setRange({ ...range, max: Number(e.target.value) })
          }
        />
      </div>
    </div>
  );
}

export default RangeInput;