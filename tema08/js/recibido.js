/*
  Tarea 8 · DWEC · David Martín Martí
  recibido.html: lee lo que ha llegado por GET y lo pinta en la tabla.
  En una web real esto lo haría el servidor; aquí lo hacemos en el navegador para verlo.
*/

console.log("recibido.js cargado");

// location.search es la parte de la URL desde el ?, por ejemplo "?nombre=Luc%C3%ADa&taller=html"
console.log("Ha llegado:", location.search);

// URLSearchParams la separa en pares nombre → valor y decodifica las tildes y los espacios.
// El modelo: un dato suelto, por su name
const parametros = new URLSearchParams(location.search);
console.log("nombre =", parametros.get("nombre"));

// Se escribe la consulta tal cual llega (o «(nada)» si está vacía)
document.querySelector("#consulta").textContent = location.search === "" ? "(nada)" : location.search;

// Cuerpo de la tabla y número de datos pintados
const datos = document.querySelector("#datos");
let total = 0;

// Una fila por cada par: el name en un <th> y el valor en un <td> (textContent: son datos de fuera)
for (const [campo, valor] of parametros) {
  const fila = document.createElement("tr");

  const celdaCampo = document.createElement("th");
  celdaCampo.textContent = campo;

  const celdaValor = document.createElement("td");
  celdaValor.textContent = valor === "" ? "(vacío)" : valor;

  fila.append(celdaCampo, celdaValor);
  datos.append(fila);
  total++;
}

// Sin datos: se muestra el aviso; si no, se deja rastro de cuántos han llegado
if (total === 0) {
  document.querySelector("#aviso").classList.remove("d-none");
  console.warn("Recibido: No ha llegado ningún dato.");
} else {
  console.log(`Recibido: ${total} datos pintados en la tabla.`);
}
