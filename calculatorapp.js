let calcDisplay = document.getElementById("calc-display");
let currentInput = "";
let lastInput = "";

function updateDisplay(value) {
    calcDisplay.innerText = value;
}

function appendNumber(num) {
    currentInput += num;
    updateDisplay(currentInput);
}

function appendOperator(op) {
    if (currentInput === "") return;
    currentInput += " " + op + " ";
    updateDisplay(currentInput);
}

function appendDecimal() {
    let parts = currentInput.split(" ");
    let last = parts[parts.length - 1];

    if (!last.includes(".")) {
        currentInput += ".";
        updateDisplay(currentInput);
    }
}

function clearCalc() {
    currentInput = "";
    updateDisplay("0");
}

function deleteLast() {
    currentInput = currentInput.trim().slice(0, -1);
    updateDisplay(currentInput || "0");
}

function calculateResult() {
    try {
        let result = eval(currentInput);
        updateDisplay(result);
        currentInput = result.toString();
    } catch {
        updateDisplay("Error");
        currentInput = "";
    }
}
document.addEventListener("keydown", function (e) {

    if (
        e.target.tagName === "INPUT" ||
        e.target.tagName === "TEXTAREA"
    ) {
        return;
    }

    if (!calculatorActive) return;

    if (e.key >= "0" && e.key <= "9") {
        appendNumber(e.key);
    }

    if (["+", "-", "*", "/"].includes(e.key)) {
        appendOperator(e.key);
    }

    if (e.key === ".") {
        appendDecimal();
    }

    if (e.key === "Enter") {
        e.preventDefault();
        calculateResult();
    }

    if (e.key === "Backspace") {
        e.preventDefault();
        deleteLast();
    }

    if (e.key === "Escape") {
        clearCalc();
    }
});
