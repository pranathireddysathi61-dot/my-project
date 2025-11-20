import React from "react";
import ProductCard from "../molecules/ProductCard";


function ProductsPage() {
const products = [
{ id: 1, name: "Laptop", description: "Powerful device", price: 999 },
{ id: 2, name: "Headphones", description: "Noise cancelling", price: 199 },
{ id: 3, name: "Keyboard", description: "Mechanical keys", price: 89 },
];


return (
<div style={{ padding: "20px" }}>
<h1 style={{ marginBottom: "20px" }}>Products</h1>


<div style={{ display: "flex", gap: "20px" }}>
{products.map((item) => (
<ProductCard key={item.id} product={item} />
))}
</div>
</div>
);
}


export default ProductsPage;