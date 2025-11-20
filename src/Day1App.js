import React from "react";
import LikeButton from "./LikeButton";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center", color: "#2563eb", marginTop: "20px" }}>
        My Like & Comment App
      </h1>

      {/* Passing props to LikeButton */}
      <LikeButton
        postTitle="Learning React Basics"
        author="Sathi Pranathi"
      />
    </div>
  );
}

export default App;
