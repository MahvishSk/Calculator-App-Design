document.addEventListener('DOMContentLoaded', () => {
    const displayElement = document.getElementById('display-value');
    const buttons = document.querySelectorAll('.btn');

    let currentInput = '0';
    let operator = null;
    let firstInput = null;
    let shouldResetDisplay = false;

    // Updates the display with the current input value
    function updateDisplay() {
        displayElement.textContent = currentInput;
    }

    // Handles number button clicks
    function handleNumber(value) {
        if (currentInput === '0' || shouldResetDisplay) {
            currentInput = value;
            shouldResetDisplay = false;
        } else {
            currentInput += value;
        }
    }

    // Handles decimal point clicks
    function handleDecimal() {
        if (shouldResetDisplay) {
            currentInput = '0.';
            shouldResetDisplay = false;
            return;
        }
        if (!currentInput.includes('.')) {
            currentInput += '.';
        }
    }

    // Handles operator button clicks
    function handleOperator(nextOperator) {
        const value = parseFloat(currentInput);

        if (operator && !shouldResetDisplay) {
            const result = calculate(firstInput, value, operator);
            currentInput = String(result);
            firstInput = result;
        } else {
            firstInput = value;
        }
        
        operator = nextOperator;
        shouldResetDisplay = true;
    }

    // Performs the calculation
    function calculate(n1, n2, op) {
        if (op === '+') return n1 + n2;
        if (op === '-') return n1 - n2;
        if (op === '*') return n1 * n2;
        if (op === '/') return n1 / n2;
        return n2;
    }
    
    // Handles function buttons like C, +/-, %
    function handleFunction(value) {
        switch (value) {
            case 'C':
                currentInput = '0';
                operator = null;
                firstInput = null;
                shouldResetDisplay = false;
                break;
            case '+/-':
                currentInput = String(parseFloat(currentInput) * -1);
                break;
            case '%':
                currentInput = String(parseFloat(currentInput) / 100);
                break;
        }
    }

    // Main event listener for all button clicks
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.dataset.value;
            const type = button.classList;

            if (type.contains('number')) {
                handleNumber(value);
            } else if (type.contains('operator')) {
                handleOperator(value);
            } else if (type.contains('function')) {
                handleFunction(value);
            } else if (type.contains('equals')) {
                if (operator && firstInput !== null) {
                    const result = calculate(firstInput, parseFloat(currentInput), operator);
                    currentInput = String(result);
                    operator = null;
                    firstInput = null;
                    shouldResetDisplay = true;
                }
            } else if (value === '.') {
                 handleDecimal();
            }

            updateDisplay();
        });
    });

    updateDisplay(); // Initial display update
});
