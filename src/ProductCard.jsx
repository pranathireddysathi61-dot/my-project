import React from "react";
import Title from "../atoms/Title";
import Button from "../atoms/Button";


function ProductCard({ product }) {
return (
<div
style={{
border: "1px solid #ddd",
padding: "16px",
borderRadius: "8px",
width: "200px",
}}
>
<Title text={product.name} />
<p style={{ margin: "8px 0", color: "gray" }}>{product.description}</p>
<p style={{ fontWeight: "bold" }}>${product.price}</p>


<Button
label="Buy Now"
style={{ marginTop: "10px", width: "100%" }}
onClick={() => alert(`You bought ${product.name}`)}
/>
</div>
);
}


export default ProductCard;