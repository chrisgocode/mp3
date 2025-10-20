import { useState } from "react";

export function useCalculator() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<number | null>(null);
  const [op, setOp] = useState<string | null>(null);
  const [isNewInput, setIsNewInput] = useState(false);

  function handleNumberPress(value: string) {
    if (isNewInput) {
      setInput(value);
      setIsNewInput(false);
    } else {
      setInput((prevInput) => prevInput + value);
    }
  }

  function handleOpPress(op: string) {
    if (!input) return;

    setResult(parseFloat(input));
    setOp(op);
    setIsNewInput(true);
  }

  function handleEqualsPress() {
    if (result === null || op === null) return;

    const newResult = calculate(result, parseFloat(input), op);
    setInput(String(newResult));
    setResult(null);
    setOp(null);
    setIsNewInput(true);
  }

  function handleClear() {
    setInput("");
    setResult(null);
    setOp(null);
    setIsNewInput(false);
  }
  function handleBackspace() {
    const newInput = input.slice(0, -1);
    setInput(newInput);
  }

  function calculate(a: number, b: number, op: string) {
    switch (op) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "*":
        return a * b;
      case "/":
        return b !== 0 ? a / b : NaN;
      case "^":
        if (b === 0) return 1;
        let res = 1;
        for (let i = 0; i < b; i++) {
          res *= a;
        }
        return b < 0 ? 1 / res : res;
      default:
        return b;
    }
  }

  return {
    input,
    handleNumberPress,
    handleOpPress,
    handleEqualsPress,
    handleClear,
    handleBackspace,
  };
}
