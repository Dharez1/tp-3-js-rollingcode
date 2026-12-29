/* 
4- Escribir el código de una función a la que se pasa como parámetro un número entero 
y devuelve como resultado una cadena de texto que indica si el número es par o impar.
Mostrar por pantalla el resultado devuelto por la función.
*/

const containerNumber = document.getElementById("containerNumber");
const numberUser = parseInt(prompt("Ingresa un numero para saber si es par o impar."));

const numberPar = (num) => {
  if (num % 2 === 0) {
    return `El numero ${num} es par.`;
  } else {
    return `El numero ${num} es impar.`;
  }
};

if (!isNaN(numberUser)) {
  containerNumber.innerHTML = `<h3>${numberPar(numberUser)}</h3>`;
} else {
  alert("Debes de ingresar un numero valido.");
}
