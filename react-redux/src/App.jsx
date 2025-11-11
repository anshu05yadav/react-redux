import React from 'react';
import Counter from './Counter';
import ThemeToggle from './ThemeToggle';
import { useSelector } from 'react-redux';
import './styles.css';

const App = () => {
  const theme = useSelector((state) => state.theme.mode);

  return (
    <div className={`app ${theme}`}>
      <div className="container">
        <h1 className="app-title">Redux-Counter</h1>
        <ThemeToggle />
        <Counter />
      </div>

      <footer className="footer">
        Made by <strong>Anshu</strong>
      </footer>
    </div>
  );
};

export default App;
