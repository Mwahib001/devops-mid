let display = document.getElementById('display');
let currentInput = '0';
let operator = '';
let previousInput = '';
let resultMessage = document.getElementById('resultMessage');

function updateDisplay() {
    display.value = currentInput;
}

function clearDisplay() {
    currentInput = '0';
    operator = '';
    previousInput = '';
    updateDisplay();
    resultMessage.textContent = '';
}

function deleteLast() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

function appendNumber(number) {
    if (currentInput === '0' && number !== '.') {
        currentInput = number;
    } else if (number === '.' && currentInput.includes('.')) {
        return;
    } else {
        currentInput += number;
    }
    updateDisplay();
}

function appendOperator(op) {
    if (operator && previousInput) {
        calculate();
    }
    operator = op;
    previousInput = currentInput;
    currentInput = '0';
}

async function calculate() {
    if (!operator || !previousInput) return;

    const num1 = parseFloat(previousInput);
    const num2 = parseFloat(currentInput);
    let result;

    switch (operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                resultMessage.textContent = 'Error: Cannot divide by zero!';
                resultMessage.style.backgroundColor = '#e74c3c';
                currentInput = '0';
                operator = '';
                previousInput = '';
                updateDisplay();
                return;
            }
            result = num1 / num2;
            break;
        default:
            return;
    }

    // Round to 8 decimal places to avoid floating point issues
    result = Math.round(result * 100000000) / 100000000;

    const operation = `${previousInput} ${operator} ${currentInput}`;
    
    // Save to backend
    try {
        const response = await fetch('/api/calculations', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                operation: operation,
                result: result
            })
        });

        if (response.ok) {
            resultMessage.textContent = `✓ Saved: ${operation} = ${result}`;
            resultMessage.style.backgroundColor = '#27ae60';
        } else {
            resultMessage.textContent = 'Warning: Could not save to history';
            resultMessage.style.backgroundColor = '#f39c12';
        }
    } catch (error) {
        console.error('Error saving calculation:', error);
        resultMessage.textContent = 'Warning: Could not save to history';
        resultMessage.style.backgroundColor = '#f39c12';
    }

    currentInput = result.toString();
    operator = '';
    previousInput = '';
    updateDisplay();

    // Clear message after 3 seconds
    setTimeout(() => {
        resultMessage.textContent = '';
        resultMessage.style.backgroundColor = '';
    }, 3000);
}

// Keyboard support
document.addEventListener('keydown', (event) => {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    } else if (key === '.') {
        appendNumber(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendOperator(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    } else if (key === 'Backspace') {
        event.preventDefault();
        deleteLast();
    }
});
