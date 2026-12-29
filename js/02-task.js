/* 
2- Crear un script que solicite al usuario mediante un prompt el nombre de ciudades
y almacenarlas en un arreglo, cuando el usuario selecciona cancelar se debe mostrar
el arreglo generado, luego realizar las siguientes acciones:

- Mostrar la longitud del arreglo.
- Mostrar en el documento web los ítems de las posiciones primera, tercera y última.
- Añade en última posición la ciudad de París.
- Escribe por pantalla el elemento que ocupa la segunda posición.
- Sustituye el elemento que ocupa la segunda posición por la ciudad de 'Barcelona'.
*/

const citiesContainer = document.getElementById("citiesContainer");
let contentHTML = "";

const cities = [];

const requestCities = () => {
  do {
    let citie = prompt("Ingresa el nombre de una ciudad");

    if (citie !== null && citie.trim() !== "") {
      cities.push(citie);
    } else {
      alert("Debes de ingresar un nombre valido de ciudad.");
    }
  } while (confirm("¿Quieres seguir agregando ciudades?"));
};

const showCities = () => {
  contentHTML += `<h3 class="my-3">Lista de ciudades - ${cities.length}</h3>`;
  contentHTML += `<ul class="list-group">`;
  for (let i = 0; i < cities.length; i++) {
    contentHTML += `<li class="list-group-item">${cities[i]}</li>`;
  }
  contentHTML += `</ul>`;
};

requestCities()

if (cities.length > 0) {
  showCities();
  if (cities.length >= 3) {
    contentHTML += `<hr class="my-4">`;
    contentHTML += `<ul class="list-group">`;
    contentHTML += `<li class="list-group-item">La primera ciudad: ${cities[0]}</li>`;
    contentHTML += `<li class="list-group-item">La segunda ciudad: ${cities[1]}</li>`;
    contentHTML += `<li class="list-group-item">La tercera ciudad: ${cities[2]}</li>`;
    contentHTML += `<li class="list-group-item">Y la ultima ciudad: ${cities[cities.length - 1]}</li>`;
    contentHTML += `</ul>`;
    cities.push("París");
    cities.splice(1, 1, "Barcelona");
    showCities();
  }
}

citiesContainer.innerHTML += contentHTML;
