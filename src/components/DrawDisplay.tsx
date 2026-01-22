import LoadingDots from './LoadingDots';

interface Props {
  value: number | 'loading' | null;
}

function DrawDisplay({ value }: Props) {
  return (
    <div className="display-number">
      {value === 'loading'
        ? <LoadingDots />
        : value !== null
          ? value
          : '?'}
    </div>
  );
}

export default DrawDisplay;