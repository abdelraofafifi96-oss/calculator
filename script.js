function calculate() {
  const firstNumber = document.querySelector(".firstNumber").value;
  const secondNumber = document.querySelector(".secondNumber").value;
  const operator = document.querySelector(".operator").value;
  const resultDiv = document.querySelector(".result");

  var result;
  if (firstNumber && operator && secondNumber) {
    if (operator === "+") {
      result = Number(firstNumber) + Number(secondNumber);
    } else if (operator === "-") {
      result = Number(firstNumber) - Number(secondNumber);
    } else if (operator === "*") {
      result = Number(firstNumber) * Number(secondNumber);
    } else if (operator === "%") {
      result = Number(firstNumber) % Number(secondNumber);
    } else if (operator === "/") {
      result =
        Number(secondNumber) !== 0
          ? Number(firstNumber) / Number(secondNumber)
          : "Error: divide by 0";
    } else {
      result = "Invalid expression!";
    }
    resultDiv.innerHTML = `${firstNumber} ${operator} ${secondNumber} = ${result}`;
  } else {
    resultDiv.innerHTML = "Please Fill All Fields";
  }
}
