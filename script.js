let currentNumber = "";
let previousNumber = "";
let operator = "";

const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

function appendNumber(number) {

    // Don't allow multiple decimal points
    if (number === "." && currentNumber.includes(".")) {
        return;
    }

    // Don't allow 0 as the first number
    if (currentNumber === "0" && number !== ".") {
        currentNumber = "";
    }

    currentNumber += number;

    updateDisplay();
}

function chooseOperator(selectedOperator) {

    if (currentNumber === "" && previousNumber === "") {
        return;
    }

    if (currentNumber !== "" && previousNumber !== "") {
        calculate();
    }

    if (currentNumber !== "") {
        previousNumber = currentNumber;
        currentNumber = "";
    }

    operator = selectedOperator;

    previousDisplay.textContent =
        previousNumber + " " + getOperatorSymbol(operator);

    updateDisplay();
}

function calculate() {

    if (previousNumber === "" || currentNumber === "" || operator === "") {
        return;
    }

    const num1 = parseFloat(previousNumber);
    const num2 = parseFloat(currentNumber);

    let result;

    switch (operator) {

        case "+":
            result = num1 + num2;
            break;

        case "-":
            result = num1 - num2;
            break;

        case "*":
            result = num1 * num2;
            break;

        case "/":
            if (num2 === 0) {
                currentDisplay.textContent = "Error";
                previousNumber = "";
                currentNumber = "";
                operator = "";
                return;
            }

            result = num1 / num2;
            break;
    }

    currentNumber = String(
        Math.round((result + Number.EPSILON) * 100000000) / 100000000
    );

    previousNumber = "";
    operator = "";

    previousDisplay.textContent = "";

    updateDisplay();
}

function clearDisplay() {

    currentNumber = "";
    previousNumber = "";
    operator = "";

    currentDisplay.textContent = "0";
    previousDisplay.textContent = "";
}

function deleteLast() {

    currentNumber = currentNumber.slice(0, -1);

    updateDisplay();
}

function updateDisplay() {

    currentDisplay.textContent =
        currentNumber || "0";
}

function getOperatorSymbol(operator) {

    switch (operator) {

        case "+":
            return "+";

        case "-":
            return "−";

        case "*":
            return "×";

        case "/":
            return "÷";

        default:
            return "";
    }
}


// Keyboard support
document.addEventListener("keydown", function(event) {

    const key = event.key;

    // Numbers
    if (key >= "0" && key <= "9") {
        appendNumber(key);
    }

    // Decimal
    else if (key === ".") {
        appendNumber(".");
    }

    // Operators
    else if (key === "+" || key === "-" || key === "*" || key === "/") {
        chooseOperator(key);
    }

    // Enter or =
    else if (key === "Enter" || key === "=") {
        calculate();
    }

    // Backspace
    else if (key === "Backspace") {
        deleteLast();
    }

    // Escape
    else if (key === "Escape") {
        clearDisplay();
    }

});