function add(number1, number2) {
    return number1 + number2;
}
function sub(number1, number2) {
    return number1 - number2;
}
function multi(number1, number2) {
    return number1 * number2;
}
function divide(number1, number2) {
    return number1  / number2;
}


const number1 = document.getElementById("number1");
const number2 = document.getElementById("number2");
const resultSpan = document.getElementById("calculation-result");


document.getElementById('add').addEventListener('click', function() {
    const number1 = parseFloat(document.getElementById('number1').value) || 0;
    const number2 = parseFloat(document.getElementById('number2').value) || 0;
    const result = add(number1, number2);
    document.getElementById('calculation-result').textContent = result;
});
document.getElementById('sub').addEventListener('click', function() {
    const number1 = parseFloat(document.getElementById('number1').value) || 0;
    const number2 = parseFloat(document.getElementById('number2').value) || 0;
    const result = add(number1, number2);
    document.getElementById('calculation-result').textContent = result;
});

document.getElementById('multi').addEventListener('click', function() {
    const number1 = parseFloat(document.getElementById('number1').value) || 0;
    const number2 = parseFloat(document.getElementById('number2').value) || 0;
    const result = add(number1, number2);
    document.getElementById('calculation-result').textContent = result;
});
document.getElementById('divide').addEventListener('click', function() {
    const number1 = parseFloat(document.getElementById('number1').value) || 0;
    const number2 = parseFloat(document.getElementById('number2').value) || 0;
    const result = add(number1, number2);
    document.getElementById('calculation-result').textContent = result;
});

function getInputs() {
  return [parseFloat(number1.value), parseFloat(number2.value)];
}

document.getElementById("add").addEventListener("click", () => {
  const [n1, n2] = getInputs();
  resultSpan.textContent = add(n1, n2);
});

document.getElementById("sub").addEventListener("click", () => {
  const [n1, n2] = getInputs();
  resultSpan.textContent = subtract(n1, n2);
});

document.getElementById("multi").addEventListener("click", () => {
  const [n1, n2] = getInputs();
  resultSpan.textContent = multiply(n1, n2);
});

document.getElementById("divide").addEventListener("click", () => {
  const [n1, n2] = getInputs();
  resultSpan.textContent = divide(n1, n2);
});
