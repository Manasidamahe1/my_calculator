import React from "react";

function Button({ value, onClick }) {
  return (
    <button
      onClick={() => onClick(value)}
      style={{
        width: "60px",
        height: "45px",
        margin: "5px",
        fontSize: "18px",
        borderRadius: "6px",
        border: "none",
        backgroundColor: "#444",
        color: "white",
        cursor: "pointer"
      }}
    >
      {value}
    </button>
  );
}

export default Button;