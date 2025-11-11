import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  increment,
  decrement,
  reset,
  incrementBy,
  clearHistory,
} from './counterSlice';
import { selectValue, selectHistory } from './counterSelectors';

const Counter = () => {
  const value = useSelector(selectValue);
  const history = useSelector(selectHistory);
  const dispatch = useDispatch();
  const [step, setStep] = useState(5);

  const handleCustom = (e) => {
    e.preventDefault();
    dispatch(incrementBy(Number(step)));
    setStep('');
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Counter: {value}</h1>
      <div>
        <button onClick={() => dispatch(increment())}>+1</button>
        <button onClick={() => dispatch(decrement())}>-1</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
      </div>

      <form onSubmit={handleCustom} style={{ marginTop: '1rem' }}>
        <input
          type="number"
          value={step}
          onChange={(e) => setStep(e.target.value)}
          placeholder="Custom step"
          required
        />
        <button type="submit">Add</button>
      </form>

      <h3>History</h3>
      <ul>
        {history.length > 0
          ? history.map((val, i) => <li key={i}>{val}</li>)
          : <li>No history</li>}
      </ul>
      <button onClick={() => dispatch(clearHistory())}>Clear History</button>
    </div>
  );
};

export default Counter;
