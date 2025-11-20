import React, { useState } from "react";
import ColorButton from "./ColorButton";

function App() {
  // State to store the current color
  const [color, setColor] = useState("lightgray");

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>Color Changer</h1>

      {/* Box whose color changes */}
      <div
        style={{
          width: "250px",
          height: "150px",
          margin: "20px auto",
          backgroundColor: color,
          border: "2px solid #000",
          borderRadius: "8px",
        }}
      ></div>

      {/* Buttons – each button receives a color as a prop */}
      <ColorButton color="red" setColor={setColor} />
      <ColorButton color="blue" setColor={setColor} />
      <ColorButton color="green" setColor={setColor} />
      <ColorButton color="orange" setColor={setColor} />
    </div>
  );
}

export default App;
