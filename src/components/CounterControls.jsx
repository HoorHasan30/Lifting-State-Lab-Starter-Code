import "./counter.css";
import { useState } from "react";
import App from "../App";

function CounterControls({count, countInc, countDec}) {
    
  return (
    <div className="counter-controls">
      <button
        className="btn secondary"
        onClick={countDec}
      >
      -
      </button>

      <button
        className="btn primary"
        onClick={countInc}
      >
        +
      </button>
    </div>
  );
}

export default CounterControls;
