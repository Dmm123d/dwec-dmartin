# Tarea 10 · Cafetería con patrones

**Autor:** David Martín Martí · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

En esta carpeta está la Cafetería de David: una carta, un pedido con su total y un registro de avisos, repartidos en cuatro módulos (`bebidas.js`, `pedido.js`, `vista.js` y `app.js`) que usan los patrones Factoría, Decorador, Singleton y Observador organizados como MVC. Para probarla hay que abrir `index.html` con Live Server y la consola abierta (F12).

## Capturas

### a) Ejercicio 1: los módulos

<img src="capturas/a-modulos.png" alt="La cafetería con mi nombre y la consola con el error de crearBebida" width="600">

Al escribir `crearBebida("cafe")` en la consola sale `ReferenceError: crearBebida is not defined`.

La función existe en `bebidas.js`, pero ahora el código se carga como módulo (`type="module"`), y lo que se declara en un módulo no es global: solo existe dentro de ese archivo. Para usarla desde otro sitio hay que exportarla e importarla, como hace `app.js`. La consola no es un módulo y no ha importado nada, así que no la encuentra. Con un `<script>` normal sí sería global y funcionaría.

### b) Ejercicio 2: mi bebida y mi extra

<img src="capturas/b-especial.png" alt="La carta con mi bebida especial y mi extra, y un pedido con ellas" width="600">

En la carta aparecen mi bebida «Especial David» y mi extra, el té matcha. Mi bebida cuesta 1,50 €: 1 € más 0,10 € por cada letra de David, que tiene 5 letras. Con el té matcha (+0,50 €) sale en el pedido como «Especial David con té matcha» y cuesta 2,00 €.

### c) Ejercicio 3: el pedido avisa

<img src="capturas/c-firma.png" alt="El pedido después de quitar una bebida, con mi firma y el registro" width="600">

Al quitar una bebida con su ×, el pedido avisa a sus cuatro observadores: `pintarPedido` vuelve a pintar la lista y el total, `pintarContador` actualiza el número de bebidas, `anotar` añade una línea nueva en el registro con la hora y `firmar` cambia la firma a «Te atiende David» con el número de bebidas que quedan.

## Uso de IA

He usado Claude para redactar el borrador del README y posteriormente adaptarlo. Tambíen lo he usado para revisar la práctica y comprobar que no hay errores.