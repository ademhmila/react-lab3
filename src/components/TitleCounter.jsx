import { useState } from 'react';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function TitleCounter() {
  const [count, setCount] = useState(0);

  // Using our custom hook!
  useDocumentTitle(`Count: ${count}`);

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}
