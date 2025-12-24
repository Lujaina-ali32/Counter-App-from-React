import { useState } from "react";
import "./App.css";

export default function Counter() {
  const [count, setCount] = useState(0);

  const increase = () => setCount((prev) => prev + 1);
  const decrease = () => setCount((prev) => Math.max(0, prev - 1));
  const reset = () => setCount(0);

  return (
    <main className="wrap">
      <section className="card">
        <header>
          <span className="signature">Made by Lujina Ali♥️</span>
          <h1>Counter App</h1>
        </header>

        <div className="display">
          <span>{count}</span>
        </div>

        <div className="actions">
          <button onClick={increase}>Increase</button>

          <button
            className="danger"
            onClick={decrease}
            disabled={count === 0}
          >
            Decrease
          </button>

          <button className="ghost" onClick={reset}>
            Reset
          </button>
        </div>
      </section>
    </main>
  );
}
