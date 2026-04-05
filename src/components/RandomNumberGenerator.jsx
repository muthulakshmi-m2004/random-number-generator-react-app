import React, { useState } from "react";
import "../styles/RandomNumber.css";

function RandomNumberGenerator() {
  const [number, setNumber] = useState(null);
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");

  const generateNumber = () => {
    if (Number(min) >= Number(max)) {
      setError("Minimum value must be less than Maximum value");
      return;
    }

    setError("");

    const random =
      Math.floor(Math.random() * (max - min + 1)) + Number(min);

    setNumber(random);

    // Update history
    setHistory((prev) => [random, ...prev]);
  };

  const resetAll = () => {
    setNumber(null);
    setHistory([]);
    setError("");
    setMin(1);
    setMax(100);
  };

  return (
    <div className="container">
      <h1> Random Number Generator</h1>

      <div className="input-section">
        <div>
          <label>Min:</label>
          <input
            type="number"
            value={min}
            onChange={(e) => setMin(e.target.value)}
          />
        </div>

        <div>
          <label>Max:</label>
          <input
            type="number"
            value={max}
            onChange={(e) => setMax(e.target.value)}
          />
        </div>
      </div>

      <div className="button-group">
        <button onClick={generateNumber}>Generate</button>
        <button className="reset-btn" onClick={resetAll}>
          Reset
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      <h2>
        {number === null
          ? "No number generated yet"
          : `Generated Number: ${number}`}
      </h2>

      {history.length > 0 && (
        <div className="history">
          <h3>History</h3>
          <ul>
            {history.map((num, index) => (
              <li key={index}>{num}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default RandomNumberGenerator;
