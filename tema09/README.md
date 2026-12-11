# Tarea 9 · Laboratorio de eventos

**Autor:** David Martín Martí · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27


Página con seis ejercicios sobre eventos, expresiones regulares y cookies; todo el código está en js/app.js.

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

Se aprecia mi nombre en el navbar, el título "Laboratorio de eventos" y las cards diferentes abajo.

### b) Ejercicios 1 y 2: formas de enganchar un evento y teclado

<img src="capturas/b-ej1-ej2.png" alt="El registro de los cuatro botones y las teclas pulsadas" width="600">

Con `.onclick` sale una sola línea porque es una propiedad: la segunda asignación sustituye a la primera. `addEventListener` añade los manejadores a una lista, así que se ejecutan los dos. Con Mayús, `e.key` es «B» (el carácter que se escribe) y `e.code` es «KeyB» (la tecla física, que no cambia).

### c) Ejercicios 3 y 4: captura, burbujeo y delegación

<img src="capturas/c-ej3-ej4.png" alt="El orden de los manejadores al pulsar en interior y la lista de ideas" width="600">

Primero va la captura, de fuera hacia dentro (exterior, medio, interior), y luego el burbujeo, de dentro hacia fuera. Como «medio» llama a `stopPropagation()`, «exterior» ya no se entera. `e.target` siempre es «interior», donde hice clic, y `e.currentTarget` es la caja cuyo manejador se está ejecutando. La idea nueva se tacha sin tener manejador propio porque el clic sube hasta `#ideas`, donde está el único manejador.

### d) Ejercicio 5: expresiones regulares

<img src="capturas/d-ej5-regex.png" alt="Los cinco campos comprobados y el texto con los teléfonos ocultos" width="600">

El teléfono «12313» falla porque tiene cinco cifras y empieza por 1, y la matrícula «BD 2131» porque tiene las letras delante. `^` y `$` obligan a que la expresión cubra todo el texto. Sin la `g`, `replace()` solo oculta el primer teléfono y `match()` devuelve solo la primera coincidencia.

### e) Ejercicio 6: preferencias en cookies

<img src="capturas/e-ej6-cookies.png" alt="La página en tema oscuro con el saludo leído de las cookies" width="600">

Tras guardar y recargar, el tema y el saludo se leen de las cookies; el nombre aparece codificado con `encodeURIComponent()`. `max-age` es la duración en segundos (30 días), `path=/` hace que valgan para todo el sitio y `SameSite=Lax` evita que se envíen en peticiones de otros sitios. Para borrarlas, se reescriben con `max-age=0` y el mismo `path`.

## Reflexión

La delegación funciona gracias al burbujeo: el clic en un `<li>` sube hasta la lista, así que basta un manejador en el padre. Gano menos código y que los elementos nuevos funcionan solos. Comprobar un formato con una expresión regular en el navegador no basta, porque el usuario puede saltarse el JavaScript o enviar los datos directamente; hay que volver a validarlos en el servidor. En una cookie guardaría preferencias como el tema o el idioma, pero nunca contraseñas ni datos personales o bancarios, porque se pueden leer desde el navegador y viajan en cada petición.

## Fuentes

- Presentación Tema 9

## Uso de IA

He usado Claude (Anthropic) para revisar `app.js`: me indicó los errores y en qué línea estaban, y los corregí yo. También me ayudó a redactar un borrador de este README, que revisé y adapté a lo que vi en mis pruebas. También la he usado para resolver dudas pequeñas, como hacer expresiones regulares, y más.