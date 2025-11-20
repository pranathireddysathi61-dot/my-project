import React from "react";


function Button({ label, onClick, style }) {
return (
<button
onClick={onClick}
style={{
padding: "10px 16px",
background: "#2563eb",
color: "white",
border: "none",
borderRadius: "6px",
cursor: "pointer",
...style,
}}
>
{label}
</button>
);
}


export default Button;