
const Display = document.getElementById("display");
const historylist = document.getElementById("history");

const expression = document.querySelector(".expression");
const resultDisplay = document.querySelector(".result");

let currentInput = "";

// All Clear
function clearDisplay() {
    currentInput = "";
    expression.textContent = "";
    resultDisplay.textContent = "0";
}

// Delete last number
function deleteNumber() {
    currentInput = currentInput.slice(0, -1);
    resultDisplay.textContent = currentInput || "0";
}

// Add value
function appendvalue(value) {
    currentInput += value;
    resultDisplay.textContent = currentInput;
}

// Calculate
function calculate() {
    try {
        if (currentInput === "") {
            return;
        }

        const result = Function("return " + currentInput)();

        if (!Number.isFinite(result)) {
            resultDisplay.textContent = "Error";
            return;
        }

        expression.textContent = currentInput + " =";
        resultDisplay.textContent = result;

        currentInput = String(result);

    } catch (error) {
        resultDisplay.textContent = "Error";
    }
}
