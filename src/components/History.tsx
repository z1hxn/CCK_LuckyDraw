interface Props {
  history: number[];
}

function History({ history }: Props) {
  if (history.length === 0) return null;

  return (
    <div className="history">
      <strong>추첨 결과:</strong><br />
      {history.join(', ')}
    </div>
  );
}

export default History;