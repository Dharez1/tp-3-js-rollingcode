/* 
1- Crear un array llamado meses y que almacene el nombre de los doce meses del año.
Mostrar por pantalla en forma de lista los doce nombres del arreglo.

LISTA DE MESES
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre"
*/

const showMonths = () => {
  contentHTML += `<h3 class="my-3">Lista de meses</h3>`;
  contentHTML += `<ul class="list-group">`;
  for (let i = 0; i < months.length; i++) {
    contentHTML += `<li class="list-group-item">${months[i]}</li>`;
  }
  contentHTML += `</ul>`;
};

const monthsContainer = document.getElementById("monthsContainer");
let contentHTML = "";

const months = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

showMonths();

monthsContainer.innerHTML += contentHTML;
