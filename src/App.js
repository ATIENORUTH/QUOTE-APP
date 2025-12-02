import React, { useState } from "react";
import "./App.css";

function App() {
  const [quotes, setQuotes] = useState([
    "Believe you can and you're halfway there.",
    "You are stronger than you think.",
    "Small steps every day.",
    "Trust the process.",
    "Your only limit is you.",
    "Keep going. You’re doing great!",
    "Discipline beats motivation.",
  ]);

  const [quote, setQuote] = useState(quotes[0]);
  const [fade, setFade] = useState(true);
  const [newQuote, setNewQuote] = useState("");
  const [removingIndex, setRemovingIndex] = useState(null);

  const generateQuote = () => {
    setFade(false);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * quotes.length);
      setQuote(quotes[randomIndex]);
      setFade(true);
    }, 200);
  };

  const addQuote = () => {
    if (newQuote.trim() === "") return;
    setQuotes([...quotes, newQuote]);
    setNewQuote("");
    createConfetti(); // Trigger confetti
  };

  const deleteQuote = (index) => {
    setRemovingIndex(index);
    setTimeout(() => {
      const updatedQuotes = quotes.filter((_, i) => i !== index);
      setQuotes(updatedQuotes);
      setRemovingIndex(null);

      if (quotes[index] === quote) {
        if (updatedQuotes.length > 0) {
          setQuote(updatedQuotes[Math.floor(Math.random() * updatedQuotes.length)]);
        } else {
          setQuote("");
        }
      }
    }, 300);
  };

const createConfetti = () => {
  const shapes = ["♥", "★", "●"];
  const colors = ["#ff4c4c", "#ff7f50", "#4caf50", "#ffe0f0", "#ffeb3b"];
  const container = document.querySelector(".container");

  for (let i = 0; i < 30; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.innerText = shapes[Math.floor(Math.random() * shapes.length)];
    confetti.style.color = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * 100 + "%";
    confetti.style.fontSize = 12 + Math.random() * 16 + "px";
    confetti.style.animationDuration = 1 + Math.random() * 2 + "s";
    container.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 2500);
  }
};


  return (
    <div className="container">
      <h2>💬 Random Quote Generator 💬</h2>

      <div className={`quote-box ${fade ? "fade-in" : ""}`}>
        <span className="quote-icon">“</span>
        <p className="quote-text">{quote}</p>
        <span className="quote-icon">”</span>
      </div>

      <button className="new-quote-btn" onClick={generateQuote}>
        New Quote
      </button>

      <div className="add-quote">
        <input
          type="text"
          placeholder="Add your own quote..."
          value={newQuote}
          onChange={(e) => setNewQuote(e.target.value)}
        />
        <button onClick={addQuote}>Add Quote</button>
      </div>

      <div className="quote-list">
        {quotes.map((q, i) => (
          <div
            key={i}
            className={`quote-item ${removingIndex === i ? "fade-out" : "bounce-in"}`}
          >
            <span>{q}</span>
            <button className="delete-btn" onClick={() => deleteQuote(i)}>×</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
