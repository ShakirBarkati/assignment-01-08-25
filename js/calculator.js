// Display elements
let operationDisplayEl = document.querySelector("#operation-display");
let resultDisplayEl = document.querySelector("#result-display");

// Operation buttons
let clearBtn = document.querySelector("#clear-btn");
let signToggleBtn = document.querySelector("#sign-toggle-btn");
let percentageBtn = document.querySelector("#percentage-btn");
let divideBtn = document.querySelector("#divide-btn");
let multiplyBtn = document.querySelector("#multiply-btn");
let subtractBtn = document.querySelector("#subtract-btn");
let addBtn = document.querySelector("#add-btn");
let equalsBtn = document.querySelector("#equals-btn");

// Number buttons
let zeroBtn = document.querySelector("#zero-btn");
let oneBtn = document.querySelector("#one-btn");
let twoBtn = document.querySelector("#two-btn");
let threeBtn = document.querySelector("#three-btn");
let fourBtn = document.querySelector("#four-btn");
let fiveBtn = document.querySelector("#five-btn");
let sixBtn = document.querySelector("#six-btn");
let sevenBtn = document.querySelector("#seven-btn");
let eightBtn = document.querySelector("#eight-btn");
let nineBtn = document.querySelector("#nine-btn");
let decimalBtn = document.querySelector("#decimal-btn");

// Variables
let currentOperator = null;
let displayOnHtml = "";
let valOne;
let valTwo;

// Event listener
document.addEventListener("click", (e) => {
  // Number click
  let displayNum = Number(e.target.dataset.num);
  if (!isNaN(displayNum)) {
    displayOnHtml += displayNum;
    resultDisplayEl.innerHTML = displayOnHtml;

    if (
      valOne !== undefined &&
      currentOperator !== null &&
      !operationDisplayEl.innerHTML.includes("=")
    ) {
      operationDisplayEl.innerHTML =
        valOne + " " + getOperatorSymbol(currentOperator) + " " + displayOnHtml;
    }
  } else if (e.target.dataset.oper === "clear") {
    // Clear all
    resultDisplayEl.innerHTML = "0";
    operationDisplayEl.innerHTML = "";
    displayOnHtml = "";
    valOne = undefined;
    valTwo = undefined;
    currentOperator = null;
  } else if (
    ["add", "subtract", "multiply", "divide"].includes(e.target.dataset.oper)
  ) {
    // Operator button clicked
    currentOperator = e.target.dataset.oper;
    let currentNumber = Number(resultDisplayEl.innerHTML);

    if (valOne === undefined) {
      valOne = currentNumber;
      resultDisplayEl.innerHTML = "0";
      displayOnHtml = "";
      operationDisplayEl.innerHTML =
        valOne + " " + getOperatorSymbol(currentOperator) + " ";
    } else if (valTwo === undefined) {
      valTwo = currentNumber;
      let symbol = getOperatorSymbol(currentOperator);
      let result = doCalculation(valOne, valTwo, currentOperator);

      resultDisplayEl.innerHTML = result;
      operationDisplayEl.innerHTML =
        valOne + " " + symbol + " " + valTwo + " =";

      // Reset
      valOne = undefined;
      valTwo = undefined;
      displayOnHtml = "";
      currentOperator = null;
    }
  } else if (e.target.dataset.oper === "equals") {
    // Equals button clicked
    if (valOne !== undefined && currentOperator !== null) {
      valTwo = Number(resultDisplayEl.innerHTML);
      let symbol = getOperatorSymbol(currentOperator);
      let result = doCalculation(valOne, valTwo, currentOperator);

      resultDisplayEl.innerHTML = result;
      operationDisplayEl.innerHTML =
        valOne + " " + symbol + " " + valTwo + " =";

      // Reset
      valOne = undefined;
      valTwo = undefined;
      displayOnHtml = "";
      currentOperator = null;
    }
  }
});

// Helper: Get operator symbol
function getOperatorSymbol(op) {
  switch (op) {
    case "add":
      return "+";
    case "subtract":
      return "-";
    case "multiply":
      return "×";
    case "divide":
      return "÷";
    default:
      return "";
  }
}

// Helper: Perform calculation
function doCalculation(a, b, op) {
  switch (op) {
    case "add":
      return a + b;
    case "subtract":
      return a - b;
    case "multiply":
      return a * b;
    case "divide":
      return b !== 0 ? a / b : "Error";
    default:
      return null;
  }
}
