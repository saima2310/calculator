import { useState } from "react";

function Calculator() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [operation, setOperation] = useState("Add");
  const [results, setResults] = useState([]);

  const handleCalculate = () => {
    let result = 0;

    if (operation === "Add") {
      result = num1 + num2;
    } else if (operation === "Subtract") {
      result = num1 - num2;
    } else if (operation === "Multiply") {
      result = num1 * num2;
    }

    setResults([...results, result]);
  };

  return (
    <div>
      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(Number(e.target.value))}
      />

      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(Number(e.target.value))}
      />

      <select
        value={operation}
        onChange={(e) => setOperation(e.target.value)}
      >
        <option value="Add">Add</option>
        <option value="Subtract">Subtract</option>
        <option value="Multiply">Multiply</option>
      </select>

      <button onClick={handleCalculate}>Perform Action</button>

      {results.map((res, index) => (
        <p key={index}>Result: {res}</p>
      ))}
    </div>
  );
}

export default Calculator;
