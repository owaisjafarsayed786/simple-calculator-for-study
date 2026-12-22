
const inputs = document.querySelectorAll('input[type="number"]');
const buttons = document.querySelectorAll('input[type="button"]');
const result = document.getElementById('result');

function calculate(operator) {
    let num1 = parseFloat(inputs[0].value);
    let num2 = parseFloat(inputs[1].value);
    let answer;

    // Validate inputs
    if (
        inputs[0].value.trim() === "" ||
        inputs[1].value.trim() === "" ||
        isNaN(num1) || isNaN(num2)
    ) {
        result.innerHTML = "Please enter valid numbers!";
        return;
    }

    // Perform calculation
    switch (operator) {
        case "+":
            answer = num1 + num2;
            break;

        case "-":
            answer = num1 - num2;
            break;

        case "*":
            answer = num1 * num2;
            break;

        case "/":
            if (num2 === 0) {
                result.innerHTML = "Cannot divide by zero!";
                return;
            }
            answer = num1 / num2;
            break;
    }

    result.innerHTML = "Result: " + answer;
}

// Operation buttons
buttons.forEach(button => {
    if (["+", "-", "*", "/"].includes(button.value)) {
        button.addEventListener("click", () => {
            calculate(button.value);
        });
    }
});

// Clear button
document.getElementById("Clear").addEventListener("click", () => {
    inputs[0].value = "";
    inputs[1].value = "";
    result.innerHTML = "Result";
});
