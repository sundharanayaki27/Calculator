const display = document.getElementById('display');
const keys = document.querySelector('.keys');

let firstValue = '';
let operator = null;
let secondValue = '';
let resetDisplay = false;

keys.addEventListener('click', event => {
  const key = event.target;
  const action = key.dataset.action;
  const keyContent = key.textContent;

  if (!key.matches('button')) return;

  if (!action) {
    // Number key
    if (display.textContent === '0' || resetDisplay) {
      display.textContent = keyContent;
      resetDisplay = false;
    } else {
      display.textContent += keyContent;
    }
  } else if (action === 'decimal') {
    if (!display.textContent.includes('.')) {
      display.textContent += '.';
    }
  } else if (action === 'clear') {
    firstValue = '';
    operator = null;
    secondValue = '';
    display.textContent = '0';
    resetDisplay = false;
  } else if (action === 'calculate') {
    if (!firstValue || !operator) return;
    secondValue = display.textContent;
    const result = calculate(firstValue, operator, secondValue);
    display.textContent = result;
    firstValue = result;
    operator = null;
    resetDisplay = true;
  } else if (['add','subtract','multiply','divide'].includes(action)) {
    operator = action;
    firstValue = display.textContent;
    resetDisplay = true;
  }
});

function calculate(n1, op, n2) {
  const a = parseFloat(n1);
  const b = parseFloat(n2);
  let result = 0;

  if (op === 'add') result = a + b;
  else if (op === 'subtract') result = a - b;
  else if (op === 'multiply') result = a * b;
  else if (op === 'divide') result = b !== 0 ? a / b : 'Error';

  return result.toString();
}
