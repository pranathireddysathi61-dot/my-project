import React from "react";

function ColorButton({ color, setColor }) {
  return (
    <button
      onClick={() => setColor(color)}
      style={{
        backgroundColor: color,
        color: "white",
        border: "none",
        padding: "10px 20px",
        margin: "5px",
        borderRadius: "5px",
        cursor: "pointer",
      }}
    >
      {color}
    </button>
  );
}

export default ColorButton;
