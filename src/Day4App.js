import React, { useState } from "react";
import styles from "./App.module.css";   // (1) CSS MODULES IMPORT

function App() {
  const [darkMode, setDarkMode] = useState(false);  // (2) STATE FOR CONDITIONAL RENDERING

  // (3) CONDITIONAL CLASS NAME USING JS & CSS MODULE
  const containerClass = `
    ${styles.container} 
    ${darkMode ? styles.dark : styles.light}
  `;

  return (
    // (4) CONDITIONAL CLASS NAMES APPLIED HERE
    <div className={containerClass}>
      <h1 className="text-3xl font-bold mb-4">Theme Switcher</h1> {/* (5) TAILWIND USAGE */}

      {/* (6) CONDITIONAL RENDERING */}
      <p>{darkMode ? "Dark Mode is ON 🌙" : "Light Mode is ON ☀️"}</p>

      {/* (7) BUTTON USING CSS MODULE + INLINE STYLING FOR DEMO */}
      <button
        className={styles.button}
        style={{
          backgroundColor: darkMode ? "#4f46e5" : "#2563eb",  // CONDITIONAL INLINE STYLE
          color: "white",
        }}
        onClick={() => setDarkMode(!darkMode)}  // (8) STATE TOGGLE (DEBUG USING DEVTOOLS)
      >
        Toggle Theme
      </button>
    </div>
  );
}

export default App;

