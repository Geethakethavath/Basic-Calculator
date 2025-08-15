const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";


buttons.forEach(button => {
    button.addEventListener("click", () => {
        let value = button.getAttribute("data-value");

        if (value === "clear") {
            currentInput = "";
            display.value = "";
        } 
        else if (value === "backspace") {
            currentInput = currentInput.slice(0, -1);
            display.value = currentInput;
        } 
        else if (value === "=") {
            try {
              
                if (currentInput.trim() !== "") {
                    let result = eval(currentInput);
                    if (!isFinite(result)) throw new Error("Math Error");
                    display.value = result;
                    currentInput = result.toString();
                }
            } catch (error) {
                display.value = "Error";
                currentInput = "";
            }
        } 
        else {
            currentInput += value;
            display.value = currentInput;
        }
    });
});


document.addEventListener("keydown", (event) => {
    if (!isNaN(event.key) || "+-*/.".includes(event.key)) {
        currentInput += event.key;
        display.value = currentInput;
    } 
    else if (event.key === "Enter") {
        try {
            let result = eval(currentInput);
            if (!isFinite(result)) throw new Error("Math Error");
            display.value = result;
            currentInput = result.toString();
        } catch {
            display.value = "Error";
            currentInput = "";
        }
    }
    else if (event.key === "Backspace") {
        currentInput = currentInput.slice(0, -1);
        display.value = currentInput;
    }
    else if (event.key === "Escape") {
        currentInput = "";
        display.value = "";
    }
});
