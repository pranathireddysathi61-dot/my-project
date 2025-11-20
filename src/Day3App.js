import React from "react";
function Button({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "10px 15px",
        background: "black",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        marginTop: "10px",
      }}
    >
      {label}
    </button>
  );
}
function Image({ src, alt }) {
  return (
    <img
      src={src}
      alt={alt}
      style={{ width: "100%", height: "180px", borderRadius: "10px" }}
    />
  );
}
function Card({ title, price, image, onBuy }) {
  return (
    <div
      style={{
        width: "250px",
        padding: "15px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        margin: "10px",
      }}
    >
      <Image src={image} alt={title} />

      <h3>{title}</h3>
      <p>₹ {price}</p>
      <Button label="Buy Now" onClick={onBuy} />
    </div>
  );
}
function ProductList({ products, handleBuy }) {
  return (
    <div>
      <h1>Product Listing Page</h1>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {products.map((item) => (
          <Card
            key={item.id}
            title={item.title}
            price={item.price}
            image={item.image}
            onBuy={() => handleBuy(item)} 
          />
        ))}
      </div>
      <button> click me </button>
    </div>
   
  
  );
}

export default function App() {
  // Product Data
  const products = [
    {
      id: 1,
      title: "Wireless Headphones",
      price: 1999,
      image:
        "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=600",
    },
    {
      id: 2,
      title: "Smart Watch",
      price: 2499,
      image:
        "C:\Users\Dell\Downloads\mouse.jpgw=600",
    },
    {
      id: 3,
      title: "Gaming Mouse",
      price: 899,
      image:
        "C:\Users\Dell\Downloads\mouse.jpg",
    },
  ];
  const handleBuy = (item) => {
    alert(`You clicked BUY for: ${item.title}`);
  };

  return <ProductList products={products} handleBuy={handleBuy} />;
}
