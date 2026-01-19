const alumnos = [
  "jose",
  "kaleff",
  "marlon",
  "marc",
  "alejo",
  "julia",
  "cesar",
]; // array inicial

const agregar_alumnos = "aaaaaa"; // se añadirá al final
const agregar_primero = "bbbbb"; // se añadirá al inicio (aún no usado)

const eultimo = document.getElementById("Eultimo"); // botón eliminar último
const aultimo = document.getElementById("Aultimo"); // botón agregar al final
const eprimero = document.getElementById("Eprimero"); // botón eliminar primero
const aprimero = document.getElementById("Aprimero"); // botón agregar al inicio

eultimo.addEventListener("click", () => {
  console.log("eultimo"); // prueba de click
});

aultimo.addEventListener("click", () => {
  console.log("antes: ", alumnos); // array antes
  alumnos.push(agregar_alumnos); // push -> añade al final
  // alumnos[alumnos.length] = agregar_alumnos; // alternativa manual
  console.log("despues: ", alumnos); // array después
});

eprimero.addEventListener("click", () => {
  console.log("eprimero"); // prueba de click
});

aprimero.addEventListener("click", () => {
  console.log("aprimero"); // prueba de click
});
