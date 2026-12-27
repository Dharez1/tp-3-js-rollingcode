/* 
5- Definir una función que muestre información sobre una cadena de texto que se le
pasa como argumento. A partir de la cadena que se le pasa, la función determina si
esa cadena está formada sólo por mayúsculas, sólo por minúsculas o por una mezcla de ambas.
*/

const fraseUser = prompt("Ingresa una frase.")

const verificarTexto = (cadenaTexto) => {
  if (cadenaTexto !== null && cadenaTexto.trim() !== "") {
    if (cadenaTexto === cadenaTexto.toUpperCase()) {
      console.log("La cadena esta compuesto solo por mayúsculas.");
    } else if (cadenaTexto === cadenaTexto.toLowerCase()) {
      console.log("La cadena esta compuesto solo por minúsculas.");
    } else {
      console.log("La cadena esta compuesto por una mezcla de mayúsculas y minúsculas.");
    }
  } else {
    console.log("Debes de ingresa una frase valida.");
  }
};

verificarTexto(fraseUser);

