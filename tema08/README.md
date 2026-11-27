# Tarea 8 · Formulario de inscripción

**Autor:** David Martín Martí · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Formulario de inscripción a las «Jornadas de Desarrollo Web 2026» (`index.html`) y la página a la que llega por GET (`recibido.html`). En la carpeta están también la de js, con `app.js` (validación, eventos y resumen) y `recibido.js` (lectura de la URL), la de capturas y este `README.md`.

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="El formulario vacío con mi nombre en la navbar" width="600">

Mi nombre en la navbar y el formulario vacío con sus dos fieldset, «Tus datos» y «Tu inscripción», con dos campos por fila en la rejilla. A la derecha, la tarjeta del resumen.

### b) Ejercicio 2: el mensaje del navegador

<img src="capturas/b-ej2-navegador.png" alt="El mensaje del navegador sobre un campo" width="600">

Sin `novalidate`, al enviar con el nombre vacío el navegador para el envío y muestra «Rellene este campo.» en el primer campo que falla. Si con F12 quito el `required` del nombre, el formulario se envía sin nombre y llega `nombre=` vacío a `recibido.html`. Cualquiera puede cambiar el HTML o mandar la petición sin pasar por el formulario, así que el servidor tiene que validar siempre.

### c) Ejercicio 3: lo que llega por GET

<img src="capturas/c-ej3-recibido.png" alt="recibido.html con los datos en la URL y en una tabla" width="600">

Por GET los datos viajan en la URL, después del `?`, como pares `name=valor` separados por `&` y codificados (la @ del correo es `%40` y el espacio de «Llego tarde.» es `+`). «Repite el correo» no llega porque no tiene `name`, y el teléfono llega vacío. Una contraseña nunca iría por GET, porque se quedaría a la vista en la barra, en el historial y en los registros del servidor.

### d) Ejercicio 4: los errores, junto a cada campo

<img src="capturas/d-ej4-errores.png" alt="Los errores debajo de cada campo" width="600">

Cada mensaje sale de `mensajeDe()` según `validity`. Los correos sin @ dan `typeMismatch`, el teléfono de 5 cifras da `patternMismatch` y la fecha de 2015 da `rangeOverflow`; estos dos últimos usan el `title` del campo. La modalidad, el taller y las condiciones vacíos dan `valueMissing`, con el texto de `OBLIGATORIOS`. En la consola queda el rastro de cada error.

### e) Ejercicios 5 y 6: eventos y resumen

<img src="capturas/e-ej5-ej6.png" alt="El contador, el nivel, los correos que no coinciden y el resumen" width="600">

Con el evento `input`, el contador marca «12 de 200 caracteres» y el nivel está en 6. Los correos son distintos, así que `comprobarCorreos()` pone el error con `setCustomValidity`. El resumen con `FormData` da 9 datos, sin «Repite el correo», que no tiene `name`.

## Reflexión

Validando con JavaScript decido yo el texto de cada error y lo enseño debajo de su campo, todos a la vez y con el estilo de Bootstrap, mientras que el navegador solo enseña un globo cada vez y con su texto. Pero las dos validaciones se hacen en el equipo del usuario: se pueden saltar quitando atributos con F12, desactivando JavaScript o mandando la petición directamente, por eso el servidor tiene que validar siempre. Si el manejador del submit es una flecha, `this` no es el formulario sino `window`, porque la flecha no tiene `this` propio; por eso uso `e.target`.

## Fuentes

- Presentación del Tema 8.

## Uso de IA

He usado Claude (Anthropic) para revisar la práctica en caso de tener fallos, y posteriormente corregirlos. Tambien lo he usado para el comentado de todo el proyecto, y la redacción de un borrador de este README.md, que he adaptado y editado.