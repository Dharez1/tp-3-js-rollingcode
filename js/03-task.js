/* 
3- Escribir un script que simule el lanzamiento de dos dados. Hacer uso de la función Math.random
para obtener números aleatorios entre 1 y 6 para cada uno de los lanzamientos de los dados.
Sumar el resultado de lanzar dos dados y anotar en un array el número de apariciones de dicha suma,
repitiendo 50 veces esta operación.
*/

const appearances = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
const tableContainer = document.getElementById("tableContainer");
let contentHTML = "";

const diceRoll = () => {
  for (let i = 0; i < 50; i++) {
    let num1 = Math.floor(Math.random() * 6) + 1;
    let num2 = Math.floor(Math.random() * 6) + 1;

    let result = num1 + num2;

    appearances[result]++;
  }

  for (let i = 2; i <= 12; i++) {
    contentHTML += `<tr>
                     <td>${i}</td>
                     <td>${appearances[i]}</td>
                    </tr>`;
  }
  tableContainer.innerHTML += contentHTML;
};

diceRoll();
