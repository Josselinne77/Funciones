function arimeticOperations(numberOne, numberTwo, op) {
    switch (op) {
        case "sum":
            return numberOne + numberTwo;

        case "subtract":
            return numberOne - numberTwo;

        case "multiply":
            return numberOne * numberTwo;

        case "divide":
            return numberTwo !== 0 
                ? numberOne / numberTwo 
                : "Error (division by 0)";

        default:
            return "Invalid operation";
    }
}

function calculate() {
    let number1 = Number(document.getElementById("num1").value);
    let number2 = Number(document.getElementById("num2").value);
    let operation = document.getElementById("operation").value;

    let result = arimeticOperations(number1, number2, operation);

    document.getElementById("result").textContent = "Result: " + result;
}