// Get display element
let display = document.getElementById("display");

// Append character to display
function append(value) {
    display.value += value;
}

// Clear display
function clearScreen() {
    display.value = "";
}

// Delete last character
function deleteChar() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

// Keyboard support
document.addEventListener("keydown", (event) => {
    if (/[0-9+\-*/%.]/.test(event.key)) append(event.key);
    else if (event.key === "Enter") calculate();
    else if (event.key === "Backspace") deleteChar();
    else if (event.key === "Escape") clearScreen();
});

