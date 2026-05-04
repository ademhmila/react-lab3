import useToggle from '../hooks/useToggle';

export default function ToggleText() {
  const [isVisible, toggleIsVisible] = useToggle(false);

  return (
    <div style={{ margin: '10px 0', padding: '10px', border: '1px solid gray' }}>
      <button onClick={toggleIsVisible}>
        {isVisible ? 'Hide Text' : 'Show Text'}
      </button>
      {isVisible && <p>Tada! Here is the hidden text, powered by useToggle!</p>}
    </div>
  );
}
