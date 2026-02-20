import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const countStyle = {
    color: count > 5 ? "red" : "black",
    fontSize: "48px",
    marginBottom: "20px",
  };

  const buttonStyle = {
    padding: "10px 20px",
    margin: "10px",
    fontSize: "16px",
    cursor: "pointer",
    borderRadius: "5px",
    border: "none",
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "80px",
        fontFamily: "Arial",
      }}
    >
      <h1 style={countStyle}>Count: {count}</h1>

      <button
        style={{ ...buttonStyle, backgroundColor: "#4CAF50", color: "white" }}
        onClick={() => setCount(count + 1)}
      >
        + Increment
      </button>

      <button
        style={{ ...buttonStyle, backgroundColor: "#f44336", color: "white" }}
        onClick={() => setCount(count - 1)}
      >
        - Decrement
      </button>

      <button
        style={{ ...buttonStyle, backgroundColor: "#2196F3", color: "white" }}
        onClick={() => setCount(0)}
      >
        0 Reset
      </button>
    </div>
  );
}

export default App;
