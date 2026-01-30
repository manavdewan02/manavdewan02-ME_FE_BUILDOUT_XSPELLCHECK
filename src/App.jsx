import { useState } from "react";

const customDictionary = {
  teh: "the",
  wrok: "work",
  fot: "for",
  exampl: "example",
};

export default function App() {
  const [text, setText] = useState("");
  const [suggestion, setSuggestion] = useState("");

  const checkSpelling = (value) => {
    if (!value.trim()) {
      setSuggestion("");
      return;
    }

    const words = value.split(/\s+/);

    for (let word of words) {
      const lowerWord = word.toLowerCase();
      if (customDictionary[lowerWord]) {
        setSuggestion(`Did you mean: ${customDictionary[lowerWord]}?`);
        return;
      }
    }

    setSuggestion("");
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);
    checkSpelling(value);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>XSpellCheck</h2>

      <textarea
        rows="5"
        cols="40"
        value={text}
        onChange={handleChange}
      ></textarea>

      {suggestion && <p>{suggestion}</p>}
    </div>
  );
}
