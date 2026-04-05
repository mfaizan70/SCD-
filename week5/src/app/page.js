"use client";
import { useState } from "react";

export default function Counter() {
  // State
  const [count, setCount] = useState(0);

  // Functions
  const addOne = () => {
    if (count < 10) setCount(count + 1);
  };

  const subtractOne = () => {
    if (count > 0) setCount(count - 1);
  };

  // JSX Return
  return (
    <div
      style={{
        margin: 0,
        padding: 0,
        height: "100vh",
        width: "100%",
        backgroundColor: "#b8d6c3",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: "48px",
          fontWeight: "800",
          color: "black",
          marginBottom: "12px",
        }}
      >
        Counter Program
      </h1>

      <div
        style={{
          fontSize: "48px", // bold and big
          fontWeight: "800",
          color: "black",
          marginBottom: "26px",
        }}
      >
        {count}
      </div>

      <div
        style={{
          display: "flex",
          gap: "20px",
        }}
      >
        <button
          onClick={addOne}
          style={{
            backgroundColor: "#3b82f6",
            color: "white",
            border: "none",
            padding: "8px 22px",
            borderRadius: "6px",
            fontSize: "14px",
            cursor: "pointer",
          }}
        >
          Add 1
        </button>

        <button
          onClick={subtractOne}
          style={{
            backgroundColor: "#3b82f6",
            color: "white",
            border: "none",
            padding: "8px 22px",
            borderRadius: "6px",
            fontSize: "14px",
            cursor: "pointer",
          }}
        >
          Subtract 1
        </button>
      </div>
    </div>
  );
}