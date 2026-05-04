import { useState } from 'react';

export default function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  // Function to flip the boolean value
  const toggle = () => {
    setValue((prevValue) => !prevValue);
  };

  // Return the value and the toggle function as an array (just like useState)
  return [value, toggle];
}
