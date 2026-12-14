/*
  Tarea 10 · DWEC · David Martín Martí
  bebidas.js: la FACTORÍA y los DECORADORES (parte del modelo).
*/

// ============================================================
// Las bebidas y su fábrica (vienen hechas)
// ============================================================

class Cafe {
  constructor() {
    this.nombre = "Café";
  }

  precio() {
    return 1.2;
  }
}

class Te {
  constructor() {
    this.nombre = "Té";
  }

  precio() {
    return 1;
  }
}

class Chocolate {
  constructor() {
    this.nombre = "Chocolate";
  }

  precio() {
    return 1.5;
  }
}

class Especial {
  constructor() {
    this.nombre = "Especial David";
  }

  precio() {
    return 1.5;
  }
}

// La Factoría: recibe el tipo como texto (el value de la carta) y devuelve la bebida.
// Quien la llama no conoce las clases.
export function crearBebida(tipo) {
  switch (tipo) {
    case "cafe":
      return new Cafe();
    case "te":
      return new Te();
    case "chocolate":
      return new Chocolate();
    case "especial":
      return new Especial();
    default:
      console.error(`crearBebida: no tenemos «${tipo}» en la carta`);
      return null;
  }
}


// ============================================================
// Los decoradores
// Cada uno envuelve una bebida y devuelve otra con el mismo aspecto (nombre y precio()),
// pero con algo más. Como devuelven lo mismo que reciben, se pueden encadenar.
// ============================================================

export function conLeche(bebida) {
  return {
    nombre: `${bebida.nombre} con leche`,
    precio() {
      return bebida.precio() + 0.2;            // el precio de la bebida envuelta, más el extra
    }
  };
}

export function conAzucar(bebida) {
  return {
    nombre: `${bebida.nombre} con azúcar`,
    precio() {
      return bebida.precio() + 0.1;
    }
  };
}

export function conNata(bebida) {
  return {
    nombre: `${bebida.nombre} con nata`,
    precio() {
      return bebida.precio() + 0.4;
    }
  };
}

export function conMatcha(bebida) {
  return {
    nombre: `${bebida.nombre} con té matcha`,
    precio() {
      return bebida.precio() + 0.5;
    }
  };
}


// Aplica el decorador de un extra por su nombre (el value de la casilla de la carta)
export function anadirExtra(bebida, extra) {
  const DECORADORES = { leche: conLeche, azucar: conAzucar, nata: conNata, matcha: conMatcha };
  return DECORADORES[extra](bebida);
}
