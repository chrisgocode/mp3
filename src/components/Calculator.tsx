import styled from "styled-components";
import { useCalculator } from "../hooks/useCalculator.tsx";

const btnValues = [
  ["C", "^", "/", "⌫"],
  [7, 8, 9, "*"],
  [4, 5, 6, "-"],
  [1, 2, 3, "+"],
  [0, ".", "="],
];

const operators = ["^", "/", "*", "-", "+"];

const StyledCalculatorContainer = styled.div`
  display: flex;
  justify-content: center;
  margin: 2.5vh 0;
`;

const StyledCalculator = styled.div`
  background-color: grey;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  padding: 2%;
  width: calc(20px + 20vw);

  @media screen and (max-width: 750px) {
    width: calc(25px + 50vw);
  }
`;

const StyledDisplay = styled.div`
  margin-bottom: 1vh;
`;

const StyledDisplayInput = styled.input<{ negative?: boolean }>`
  background-color: #adb6c4;
  border: none;
  border-radius: 5px;
  color: ${(props) => (props.negative ? "darkred" : "#001b2e")};
  font-size: calc(10px + 1.5vw);
  height: 50px;
  padding: 10px;
  text-align: right;
  width: 100%;
  user-select: none;
  cursor: default;
`;

const StyledKeypad = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
`;

const StyledButton = styled.button`
  background-color: #294c60;
  border: none;
  border-radius: 5px;
  color: #adb6c4;
  cursor: pointer;
  font-size: calc(10px + 1vw);
  height: 50px;
  transition: all 0.2s;
`;

const StyledClear = styled(StyledButton)`
  background-color: #6b0504;
`;

const StyledOperator = styled(StyledButton)`
  background-color: #152836;
`;

const StyledEquals = styled(StyledButton)`
  grid-column: span 2;
`;

const StyledBackspace = styled(StyledButton)`
  background-color: #35605a;
`;

export default function Calculator() {
  const {
    input,
    handleNumberPress,
    handleBackspace,
    handleClear,
    handleEqualsPress,
    handleOpPress,
  } = useCalculator();
  return (
    <StyledCalculatorContainer>
      <StyledCalculator>
        <StyledDisplay>
          <StyledDisplayInput
            type="text"
            id="result"
            value={input}
            negative={input.startsWith("-")}
            disabled
          />
        </StyledDisplay>
        <StyledKeypad>
          {btnValues.flat().map((value, index) =>
            typeof value === "number" || value == "." ? (
              <StyledButton
                key={index}
                onClick={() => handleNumberPress(String(value))}
              >
                {value}
              </StyledButton>
            ) : operators.includes(value) ? (
              <StyledOperator key={index} onClick={() => handleOpPress(value)}>
                {value}
              </StyledOperator>
            ) : value === "C" ? (
              <StyledClear key={index} onClick={handleClear}>
                {value}
              </StyledClear>
            ) : value === "⌫" ? (
              <StyledBackspace key={index} onClick={handleBackspace}>
                {value}
              </StyledBackspace>
            ) : (
              <StyledEquals key={index} onClick={handleEqualsPress}>
                {value}
              </StyledEquals>
            )
          )}
        </StyledKeypad>
      </StyledCalculator>
    </StyledCalculatorContainer>
  );
}
