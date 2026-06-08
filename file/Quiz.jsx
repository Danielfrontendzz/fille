import { useState } from "react";
import "./Quiz.css";

function Quiz({ question, options, correct }) {
  const [selected, setSelected] = useState(null);

  return (
    <div className="card">
      <h2>{question}</h2>
      {selected === correct && <p className="ok">ПРАВИЛЬНО!</p>}
      <div className="opts">
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            className={selected === i ? (i === correct ? "correct" : "wrong") : ""}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Quiz;
