let display = document.querySelector('#display');

let actualValue = '';
let firstNumber = null;
let pendingOperator = null;

function appendNumber(num) {
	if (actualValue === '0') 
		actualValue = '';

	actualValue += num;
	display.value = actualValue;
}

function setOperator(oper) {
	if (actualValue === '') 
		return ;
	
	firstNumber = parseFloat(actualValue);
	pendingOperator = oper;
	actualValue = '';
	display.value = ''
}

function clearDisplay() {
	actualValue = '';
	firstNumber = null;
	pendingOperator = null;
	display.value = '0';
}

const add = function(num1, num2) {
	return num1 + num2;
};

const subtract = function(num1 , num2) {
	return num1 - num2;
};

const multiply = function(num1, num2) {
	return num1 * num2;
};

const divide = function(num1 , num2) {
	return num1 / num2;
};

function calculate() {
	const secondNumber = parseFloat(actualValue);
	let result = 0;

	if (firstNumber === null || actualValue === '')
		return ;

	if (pendingOperator === 'add') {
		result = add(firstNumber, secondNumber);
	} else if (pendingOperator === 'substract') {
		result = subtract(firstNumber, secondNumber);
	} else if (pendingOperator === 'multiply') {
		result = multiply(firstNumber, secondNumber);
    } else if (pendingOperator === 'divide') {
		result = divide(firstNumber, secondNumber);
	} 
    
	display.value = result;
    actualValue = result.toString();
	firstNumber = null;
	pendingOperator = null;
}




