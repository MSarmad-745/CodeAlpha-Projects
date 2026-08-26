let display = document.getElementById("display");


// Add value to display
function appendValue(value) {

    if (display.value === "Error") {
        display.value = "";
    }

    display.value += value;
}


// Clear display
function clearDisplay() {
    display.value = "";
}


// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}


// Calculate result
function calculate() {

    try {

        if (display.value === "") {
            return;
        }

        display.value = eval(display.value);

    } catch (error) {

        display.value = "Error";

    }
}