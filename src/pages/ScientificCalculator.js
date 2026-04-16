import React, { useState } from "react";
import { evaluate } from "mathjs";

function ScientificCalculator() {

  const [input, setInput] = useState("");

  const addValue = (value) => {
    setInput(input + value);
  };

  const calculate = () => {
    try {
      setInput(evaluate(input).toString());
    } catch {
      setInput("Error");
    }
  };

  const clear = () => {
    setInput("");
  };

  return (

    <div className="calculator">

      <h2>Scientific Calculator</h2>

      <input value={input} readOnly />

      <div>

        <button onClick={()=>addValue("sin(")}>sin</button>
        <button onClick={()=>addValue("cos(")}>cos</button>
        <button onClick={()=>addValue("tan(")}>tan</button>
        <button onClick={()=>addValue("sqrt(")}>√</button>

        <button onClick={()=>addValue("log(")}>log</button>
        <button onClick={()=>addValue("^")}>^</button>
        <button onClick={()=>addValue("(")}>(</button>
        <button onClick={()=>addValue(")")}>)</button>

        <button onClick={()=>addValue("7")}>7</button>
        <button onClick={()=>addValue("8")}>8</button>
        <button onClick={()=>addValue("9")}>9</button>
        <button onClick={()=>addValue("/")}>/</button>

        <button onClick={()=>addValue("4")}>4</button>
        <button onClick={()=>addValue("5")}>5</button>
        <button onClick={()=>addValue("6")}>6</button>
        <button onClick={()=>addValue("*")}>*</button>

        <button onClick={()=>addValue("1")}>1</button>
        <button onClick={()=>addValue("2")}>2</button>
        <button onClick={()=>addValue("3")}>3</button>
        <button onClick={()=>addValue("-")}>-</button>

        <button onClick={()=>addValue("0")}>0</button>
        <button onClick={clear}>C</button>
        <button onClick={calculate}>=</button>
        <button onClick={()=>addValue("+")}>+</button>

      </div>

    </div>
  );
}

export default ScientificCalculator;