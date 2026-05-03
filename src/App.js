import React, { useState } from "react";
import "./App.css";

function App() {
  const [number, setNumber] = useState(null);

  const generateNumber = () => {
    const random = Math.floor(Math.random() * 100) + 1;
    setNumber(random);
  };

  return (
    <div className="container">
      <h1 className="title">🎲 Random Number Generator</h1>

      {number === null ? (
        <p className="placeholder">No number generated yet</p>
      ) : (
        <h2 className="number">{number}</h2>
      )}

      <button className="btn" onClick={generateNumber}>
        Generate Random Number
      </button>
    </div>
  );
}

export default App;