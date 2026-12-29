/* 
7- Escriba un script que muestre la tabla de multiplicar de un número ingresado
por pantalla, la creación de la tabla debe ser realizada con una función y mostrar
solo los resultados del 1 al 10 del número elegido por el usuario.
*/

const containerTable = document.getElementById("containerTable");
let contentHTML = "";

let numberUser = parseInt(prompt("Ingresa un numero para ver su tabla"));

const multiplicationTable = (number) => {
  contentHTML += `<h3>Tabla de multiplicar del ${number}</h3>`;
  contentHTML += `<ul class="list-group">`;
  for (let i = 1; i <= 10; i++) {
    contentHTML += `<li class="list-group-item">${number} X ${i} = ${number * i}</li>`;
  }
  contentHTML += `</ul>`;

  containerTable.innerHTML += contentHTML;
};

if (!isNaN(numberUser)) {
  multiplicationTable(numberUser);
} else {
  console.log("Debes de ingresar un numero valido.");
}
