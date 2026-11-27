/*
  Tarea 8 · DWEC · David Martín Martí
  Formulario de inscripción.
*/

console.log("app.js cargado");

// Formulario y casillas que se usan en varios ejercicios
const form = document.querySelector("#inscripcion");
const emailCasilla = document.querySelector("#email");
const email2Casilla = document.querySelector("#email2");
const nivelCasilla = document.querySelector("#nivel");
const comentariosCasilla = document.querySelector("#comentarios");


// ============================================================
// Mostrar y quitar los errores junto al campo
// Cada campo está en un <div class="mb-3"> con su <div class="invalid-feedback">
// ============================================================

// Pone el borde rojo al campo y escribe el mensaje en su aviso
function mostrarError(campo, mensaje) {
  campo.classList.add("is-invalid");                         // borde rojo de Bootstrap
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block");                            // visible también en los radio
}

// Lo contrario de mostrarError(): quita el borde rojo y vacía el aviso del campo
function quitarError(campo) {
  // En los radio el error es de todo el grupo: se quita a todos los del mismo name
  if (campo.type === "radio") {
    form.querySelectorAll(`[name="${campo.name}"]`).forEach((radio) => radio.classList.remove("is-invalid"));
  } else {
    campo.classList.remove("is-invalid");
  }

  // Se vacía el aviso y se vuelve a ocultar
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = "";
  aviso.classList.remove("d-block");
}


// ============================================================
// Ejercicio 4 · El mensaje de cada error
// ============================================================

// El texto de cada campo obligatorio cuando está vacío. La clave es el name (o el id, si no tiene name)
const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  email: "Escribe tu correo electrónico.",
  email2: "Repite tu correo electrónico.",
  nacimiento: "Indica tu fecha de nacimiento.",
  modalidad: "Elige una modalidad.",
  taller: "Elige un taller para la tarde.",
  condiciones: "Tienes que aceptar las condiciones para inscribirte."
};

// Devuelve el texto del error según el validity del campo
function mensajeDe(campo) {
  const validez = campo.validity;

  // Campo obligatorio vacío: texto del objeto OBLIGATORIOS
  if (validez.valueMissing) {
    return OBLIGATORIOS[campo.name || campo.id];
  }

  // Correo mal escrito
  if (validez.typeMismatch) {
    return "Escribe un correo válido, por ejemplo nombre@correo.es.";
  }

  // Menos caracteres de los que pide minlength
  if (validez.tooShort) {
    return `Escribe al menos ${campo.minLength} caracteres.`;
  }

  // Pattern o fecha fuera de rango: se usa el title del campo
  if (validez.patternMismatch || validez.rangeUnderflow || validez.rangeOverflow) {
    return campo.title;
  }

  // customError: el mensaje puesto con setCustomValidity()
  return campo.validationMessage;
}


// ============================================================
// Ejercicio 4 · La validación al enviar
// ============================================================

// Botón «Enviar inscripción»: valida todos los campos y solo envía si están bien
form.addEventListener("submit", (e) => {
  // Se para el envío para validar primero
  e.preventDefault();

  // Antes de validar se comprueba que los correos coinciden
  comprobarCorreos();

  // Todos los campos del formulario y el primero que falle
  const campos = e.target.querySelectorAll("input, select, textarea");
  let primerError = null;

  // Se recorren los campos: si es válido se quita el error, si no se muestra
  campos.forEach((campo) => {
    if (campo.checkValidity()) {
      quitarError(campo);
    } else {
      mostrarError(campo, mensajeDe(campo));
      console.warn(`Enviar: Error en ${campo.name || campo.id} → ${mensajeDe(campo)}`);

      // Se guarda solo el primero que falla
      if (primerError === null) {
        primerError = campo;
      }
    }
  });

  // Hay errores: foco en el primero y se sale sin enviar
  if (primerError !== null) {
    primerError.focus();
    console.warn("Enviar: Hay campos con errores, el formulario no se envía.");
    return;
  }

  // Todo correcto: se envía de verdad
  console.log("Enviar: Formulario correcto, se envía.");
  e.target.submit();
});


// ============================================================
// Ejercicio 5 · Eventos de los campos
// ============================================================

// Contador de la textarea: se actualiza con cada letra escrita
comentariosCasilla.addEventListener("input", () => {
  const contador = document.querySelector("#contador");
  contador.textContent = `${comentariosCasilla.value.length} de ${comentariosCasilla.maxLength} caracteres`;
  console.log("Contador:", contador.textContent);
});

// Nivel de JavaScript: el valor del range se escribe en su <output>
nivelCasilla.addEventListener("input", () => {
  document.querySelector("#valorNivel").textContent = nivelCasilla.value;
  console.log("Nivel:", nivelCasilla.value);
});

// Pone un error propio en «Repite el correo» si no coincide con el primero; si coincide, lo quita
function comprobarCorreos() {
  const emailValor = emailCasilla.value.trim();
  const email2Valor = email2Casilla.value.trim();

  // Segundo correo escrito y distinto del primero: error propio
  if (email2Valor !== "" && email2Valor !== emailValor) {
    email2Casilla.setCustomValidity("Los dos correos no coinciden.");
    console.warn("Comprobar Correos: Los dos correos no coinciden.");
  } else {
    email2Casilla.setCustomValidity("");
  }
}

// Al escribir en el primer correo se comprueban los dos y, si ya coinciden, se quita el error del segundo
emailCasilla.addEventListener("input", () => {
  comprobarCorreos();
  if (email2Casilla.checkValidity()) {
    quitarError(email2Casilla);
  }
});

// Al escribir en el segundo correo también se comprueban
email2Casilla.addEventListener("input", () => comprobarCorreos());

// Cada campo quita su error en cuanto se corrige
form.querySelectorAll("input, select, textarea").forEach((campo) => {
  campo.addEventListener("input", () => {
    if (campo.checkValidity()) {
      quitarError(campo);
    }
  });
});

// Botón «Borrar»: quita todos los errores y vuelve a poner el contador a 0 y el nivel a 5
form.addEventListener("reset", () => {
  // Se quita también el error propio del segundo correo
  email2Casilla.setCustomValidity("");
  form.querySelectorAll("input, select, textarea").forEach((campo) => quitarError(campo));

  // Contador y nivel como al cargar la página
  document.querySelector("#contador").textContent = `0 de ${comentariosCasilla.maxLength} caracteres`;
  document.querySelector("#valorNivel").textContent = "5";
  console.log("Borrar: Formulario borrado.");
});


// ============================================================
// Ejercicio 6 · Resumen con FormData
// ============================================================

// Botón «Ver resumen»: pinta lo que el formulario enviaría ahora mismo
document.querySelector("#verResumen").addEventListener("click", () => {
  // Datos del formulario, lista y aviso del resumen
  const datos = new FormData(form);
  const resumen = document.querySelector("#resumen");
  const avisoResumen = document.querySelector("#avisoResumen");

  // Se vacía la lista antes de pintar
  resumen.textContent = "";
  let total = 0;

  // Un <li> por cada par name → valor
  for (const [campo, valor] of datos) {
    const li = document.createElement("li");
    li.classList.add("list-group-item", "d-flex", "justify-content-between");

    // El name a la izquierda y el valor a la derecha (si está vacío, «(vacío)»)
    const nombreCampo = document.createElement("strong");
    nombreCampo.textContent = campo;
    const valorCampo = document.createElement("span");
    valorCampo.textContent = valor === "" ? "(vacío)" : valor;

    li.append(nombreCampo, valorCampo);
    resumen.append(li);
    total++;
  }

  // Cuántos datos hay y por qué falta «Repite el correo»
  avisoResumen.textContent = `${total} datos. «Repite el correo» no sale porque no tiene name, y las condiciones solo salen si están marcadas.`;
  console.log(`Ver Resumen: ${total} datos con FormData.`);
});
