/* 
6- Solicitar por pantalla al usuario ingresar el valor de los lados de un rectángulo,
luego crear una función para calcular su perímetro y mostrarlo por pantalla.

La fórmula del perímetro  es p = 2*(a +b)

Ejemplo:

Input:
lado A = 24
                       Output: 58           
lado B = 5

*/

const containerPerimeter = document.getElementById("containerPerimeter");

const calculatePerimeter = () => {
  const sideA = parseInt(prompt("Ingresa el primer lado de un rectangulo."));
  const sideB = parseInt(prompt("Ingresa el segundo lado de un rectangulo."));

  if (!isNaN(sideA) && !isNaN(sideB)) {
    const perimeter = 2 * (sideA + sideB);

    containerPerimeter.innerHTML += `<h3>El perimento del rectangulo es: ${perimeter}</h3>`;
    containerPerimeter.innerHTML += `<p>Lado A: ${sideA} | Lado B: ${sideB}</p>`;
  } else {
    alert("Debes de ingresar valores validos.");
  }
};
calculatePerimeter();
