/*
  Tarea 9 · DWEC · David Martín Martí
  Laboratorio de eventos.
*/

console.log("app.js cargado");


// ============================================================
// Ejercicio 1 · Tres formas de enganchar un evento
// ============================================================

const registro1 = document.querySelector("#registro1");

function anotar1(forma, texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "py-1");
  const negrita = document.createElement("strong");
  negrita.textContent = forma;
  li.append(negrita, `: ${texto}`);
  registro1.append(li);
  console.log(`Ejercicio 1 · ${forma}: ${texto}`);
}

function formaAtributo() {
  anotar1("atributo onclick", "mezcla HTML y JavaScript; solo se ve en código antiguo");
}

const btnPropiedad = document.getElementById("btnPropiedad");
btnPropiedad.onclick = () => anotar1("propiedad onclick", "primer manejador");
btnPropiedad.onclick = () => anotar1("propiedad onclick", "segundo manejador");

const btnListener = document.getElementById("btnListener");
btnListener.addEventListener("click", () => {
  anotar1("addEventListener", "primer manejador");
});

btnListener.addEventListener("click", () => {
  anotar1("addEventListener", "segundo manejador");
});

const btnUnaVez = document.getElementById("btnUnaVez");
btnUnaVez.addEventListener("click", (e) => {
  anotar1("solo una vez",e.currentTarget.id);
  e.currentTarget.textContent = "Ya no responde";
  console.log(e.target, e.currentTarget);
}, { once : true });

function limpiarRegistro1() {
  registro1.textContent = "";
}

const limpiar1 = document.getElementById("limpiar1");
limpiar1.addEventListener("click", () => {
  limpiarRegistro1();
  console.log("Ejercicio 1: Registro limpiado.");
});

// ============================================================
// Ejercicio 2 · Teclado
// ============================================================

const teclas = document.querySelector("#teclas");
const tecla = document.querySelector("#tecla");
const codigo = document.querySelector("#codigo");

function marcar(etiqueta, pulsada) {
  etiqueta.classList.toggle("text-bg-success", pulsada);
  etiqueta.classList.toggle("text-bg-light", !pulsada);
}

teclas.addEventListener("keydown", (e) => {
  tecla.textContent = e.key;
  codigo.textContent = e.code;
  
  const mayus = document.getElementById("mayus");
  const ctrl = document.getElementById("ctrl");
  const alt = document.getElementById("alt");

  marcar(mayus, e.shiftKey);
  marcar(ctrl, e.ctrlKey);
  marcar(alt, e.altKey);

  console.log(`Tecla: ${e.key}; Código: ${e.code};`);
});

document.getElementById("soloCifras").addEventListener("keydown", (e) => {
  if (e.key.length === 1 && !/^[0-9]$/.test(e.key) && !e.ctrlKey) {
    e.preventDefault();
    document.getElementById("aviso2").textContent = `«${e.key}» no es una cifra: no se escribe.`;
    console.warn(`Ejercicio 2: Tecla ${e.key} bloqueada`);
  } else {
    document.getElementById("aviso2").textContent = "";
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    teclas.value = "";
    tecla.textContent = "-";
    codigo.textContent = "-";
    limpiarRegistro1();
    registro3.textContent = "";
    console.log("Ejercicio 2: Todo limpiado al pulsar Esc");
  }
});

// ============================================================
// Ejercicio 3 · Captura y burbujeo
// ============================================================

const registro3 = document.querySelector("#registro3");
const verCaptura = document.querySelector("#verCaptura");
const pararEnMedio = document.querySelector("#pararEnMedio");
let ultimoEvento = null;

function anotar3(e, fase) {
  if (e !== ultimoEvento) {
    registro3.textContent = "";
    ultimoEvento = e;
  }
  const li = document.createElement("li");
  li.textContent = `${fase} en ${e.currentTarget.id} (target: ${e.target.id})`;
  registro3.append(li);
  console.log(`Ejercicio 3 · ${li.textContent}`);
}

document.querySelectorAll("#exterior, #medio, #interior").forEach((elemento) => {
  elemento.addEventListener("click", (e) => {
    if (verCaptura.checked) {
      anotar3(e, "captura");
    }
  }, true);
  elemento.addEventListener("click", (e) => {
    anotar3(e, "burbujeo");
    if (pararEnMedio.checked && e.currentTarget.id === "medio") {
      e.stopPropagation();
      registro3.lastElementChild.append(" → stopPropagation()");
      console.log("Ejercicio 3: Propagación parada en 'medio'");
    }
  });
});

// ============================================================
// Ejercicio 4 · Delegación: un solo manejador para toda la lista
// ============================================================

const ideas = document.querySelector("#ideas");
const idea = document.querySelector("#idea");

function actualizarTotal() {
  const hechas = ideas.querySelectorAll(".text-decoration-line-through").length;
  document.querySelector("#totalIdeas").textContent = `${hechas} de ${ideas.children.length}`;
}

function crearIdea(texto) {
  const nuevoLi = document.createElement("li");
  nuevoLi.classList.add("list-group-item","d-flex","align-items-center","gap-2");
  
  const textoSpan = document.createElement("span");
  textoSpan.classList.add("flex-grow-1");
  textoSpan.textContent = texto;

  const boton = document.createElement("button");
  boton.classList.add("btn-close");
  boton.setAttribute("type","button");
  boton.setAttribute("aria-label","Borrar");

  nuevoLi.append(textoSpan);
  nuevoLi.append(boton);

  ideas.append(nuevoLi);
  console.log("Crear Idea: Idea creada y añadida a la lista");
}

document.getElementById("formIdea").addEventListener("submit",(e) => {
  e.preventDefault();

  if (idea.value.trim() === "") {
    idea.classList.add("is-invalid");
    console.warn("Ejercicio 4: Idea vacía.");
  } else {
    idea.classList.remove("is-invalid");
    crearIdea(idea.value.trim());
    e.target.reset();
    actualizarTotal();
    console.log("Ejercicio 4: Texto de la idea añadido.");
  }
});

idea.addEventListener("input", () => {
  idea.classList.remove("is-invalid");
});

ideas.addEventListener("click", (e) => {
  const li = e.target.closest("li");

  if (li === null) return;

  if (e.target.classList.contains("btn-close")) {
    li.remove();
    console.log("Ejercicio 4: Idea borrada.");
  } else {
    li.classList.toggle("text-decoration-line-through");
    li.classList.toggle("text-body-secondary");
    console.log("Ejercicio 4: Idea tachada o destachada.");
  }
  actualizarTotal();
});

actualizarTotal();


// ============================================================
// Ejercicio 5 · Comprobador con expresiones regulares
// ============================================================

const REGLAS = {
  dni: /^[0-9]{8}[A-Z]$/i,
  cp: /^(0[1-9]|[1-4][0-9]|5[0-2])[0-9]{3}$/,
  telefono: /^[6-9][0-9]{8}$/,
  matricula: /^[0-9]{4} ?[BCDFGHJKLMNPRSTVWXYZ]{3}$/i,
  correo: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i
};

document.getElementById("comprobador").addEventListener("input", (e) => {

  const regla = REGLAS[e.target.id];

  if (!regla) return;

  document.getElementById("patron").textContent = String(regla);

  if (e.target.value.trim() === "") {
    e.target.classList.remove("is-valid","is-invalid");
    console.warn("Ejercicio 5: Campo vacío.");
    return;
  }

  const valido = regla.test(e.target.value);
  console.log(`Ejercicio 5: Campo ${e.target.id} → Valor ${e.target.value}: Válido ${valido}`);

  e.target.classList.toggle("is-valid", valido);
  e.target.classList.toggle("is-invalid", !valido);
});

document.getElementById("ocultar").addEventListener("click", () => {
  const expresion = /[6789][0-9]{8}/g;
  const textarea = document.getElementById("texto5");
  const texto = textarea.value.trim();
  const telefonos = texto.match(expresion);

  const textoReplace = texto.replace(expresion, "*********");

  document.getElementById("resultado5").textContent = textoReplace;
  document.getElementById("aviso5").textContent = `Teléfonos ocultados: ${(telefonos ?? []).length}.`;
  console.log(`Ejercicio 5: Teléfonos ocultados → ${(telefonos ?? []).length}`);
});

// ============================================================
// Ejercicio 6 · Preferencias en cookies
// ============================================================

const TREINTA_DIAS = 60 * 60 * 24 * 30;
const formPrefs = document.querySelector("#formPrefs");
const nombre6 = document.querySelector("#nombre6");

function guardarCookie(nombre, valor) {
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; max-age=${TREINTA_DIAS}; path=/; SameSite=Lax`;
}

function leerCookie(nombre) {
  const cookies = document.cookie.split("; ");
  const cookieLeida = cookies.find((c) => c.startsWith(`${nombre}=`));
  
  if (cookieLeida === undefined) return null;
  
  return decodeURIComponent(cookieLeida.substring(nombre.length + 1));
}

function borrarCookie(nombre) {
  document.cookie = `${nombre}=; max-age=0; path=/; SameSite=Lax`;
}

function aplicarTema(tema) {
  document.documentElement.setAttribute("data-bs-theme", tema === "oscuro" ? "dark" : "light");
}

function mostrarPreferencias() {
  const cookieTema = leerCookie("tema");
  const cookieNombre = leerCookie("nombre");
  console.log(`Ejercicio 6: Cookies leídas → ${cookieTema} y ${cookieNombre}`);

  aplicarTema(cookieTema);

  if (cookieTema === "oscuro") {
    document.getElementById("temaOscuro").checked = true;
  } else {
    document.getElementById("temaClaro").checked = true;
  }

  nombre6.value = cookieNombre ?? "";

  document.getElementById("saludo").textContent = cookieNombre !== null
    ? `Hola, ${cookieNombre}. Tu tema es el ${cookieTema}.`
    : `No hay preferencias guardadas.`;

  document.getElementById("verCookies").textContent = document.cookie || "(vacío)";
}

formPrefs.addEventListener("submit", (e) => {
  e.preventDefault();

  if (nombre6.value.trim() === "") {
    nombre6.classList.add("is-invalid");
    return;
  }

  nombre6.classList.remove("is-invalid");
  const tema = document.querySelector("input[name='tema']:checked").value;

  guardarCookie("nombre",nombre6.value.trim()); // Cookie Nombre
  guardarCookie("tema",tema); // Cookie Tema
  console.log(`Ejercicio 6: Cookies guardadas → Tema ${tema} y Nombre ${nombre6.value.trim()}`);

  mostrarPreferencias();
});

document.getElementById("borrarPrefs").addEventListener("click", () => {
  borrarCookie("nombre");
  borrarCookie("tema");
  console.log("Ejercicio 6: Cookies Nombre y Tema borradas");

  formPrefs.reset();
  mostrarPreferencias();
});

mostrarPreferencias();
