function calculate(operator) {
  const first = document.getElementById("num1").value;
  const second = document.getElementById("num2").value;
  const output = document.getElementById("result");

  // Check that both boxes have numbers
  if (first === "" || second === "") {
    output.textContent = "Please enter both numbers.";
    return;
  }

  // Convert the text to numbers
  const a = Number(first);
  const b = Number(second);
  let result;

  if (operator === "+") {
    result = a + b;
  } else if (operator === "-") {
    result = a - b;
  } else if (operator === "*") {
    result = a * b;
  } else {
    if (b === 0) {
      output.textContent = "Cannot divide by zero.";
      return;
    }
    result = a / b;
  }

  // Round to hide tiny decimal errors, such as 0.1 + 0.2
  output.textContent = "Result: " + Number(result.toPrecision(12));
}
