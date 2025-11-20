import React from "react";

// Reusable Button
export function Button({ label, onClick, type = "primary" }) {
  const styles = {
    primary: {
      padding: "10px 16px",
      background: "#2563eb",
      border: "none",
      color: "white",
      borderRadius: "6px",
      cursor: "pointer",
      marginTop: "10px",
    },
    secondary: {
      padding: "10px 16px",
      background: "#6b7280",
      border: "none",
      color: "white",
      borderRadius: "6px",
      cursor: "pointer",
      marginTop: "10px",
    },
  };

  return (
    <button style={styles[type]} onClick={onClick}>
      {label}
    </button>
  );
}

// Reusable Card
export function Card({ title, price, image }) {
  const cardStyles = {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "16px",
    width: "220px",
    textAlign: "center",
    boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
    margin: "15px",
  };

  const imgStyle = {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "10px",
  };

  return (
    <div style={cardStyles}>
      <img src={image} alt={title} style={imgStyle} />
      <h3>{title}</h3>
      <p>₹{price}</p>
      <Button label="Buy Now" type="primary" onClick={() => alert(title)} />
    </div>
  );
}
