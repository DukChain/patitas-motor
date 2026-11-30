const assert = require("assert")
const ListaEnlazada = require("../src/ListaEnlazada")


function verificarEstado(lista, datosEsperados, desc) {
  const actualArr = lista.aArreglo();
  assert.deepStrictEqual(actualArr, datosEsperados, `Falló arreglo en: ${desc}`);
  assert.strictEqual(lista.obtenerTamanio(), datosEsperados.length, `Falló tamaño en: ${desc}`);

  if (datosEsperados.length === 0) {
    assert.strictEqual(lista.cabeza, null, `cabeza debe ser null en: ${desc}`);
    assert.strictEqual(lista.cola, null, `cola debe ser null en: ${desc}`);
  } else {
    assert.strictEqual(lista.cabeza.dato, datosEsperados[0], `cabeza incorrecta en: ${desc}`);
    assert.strictEqual(
      lista.cola.dato,
      datosEsperados[datosEsperados.length - 1],
      `cola incorrecta en: ${desc}`
    );
    assert.strictEqual(lista.cola.siguiente, null, `cola.siguiente debe ser null en: ${desc}`);
  }
}

console.log("=== Pruebas MiniReto 2: 6 casos de inserción ===");
const l1 = new ListaEnlazada();
verificarEstado(l1, [], "Lista vacía inicial");

// 1. Agregar al final en lista vacía
l1.agregarAlFinal("A");
assert.strictEqual(l1.cabeza, l1.cola);
verificarEstado(l1, ["A"], "Agregar al final en lista vacía");

// 2. Agregar al final en lista con 1 nodo
l1.agregarAlFinal("B");
verificarEstado(l1, ["A", "B"], "Agregar al final en lista con 1 nodo");

// 3. Agregar al final en lista con varios nodos
l1.agregarAlFinal("C");
verificarEstado(l1, ["A", "B", "C"], "Agregar al final en lista con varios nodos");

// 4. Agregar al inicio en lista vacía
const l2 = new ListaEnlazada();
l2.agregarAlInicio("X");
assert.strictEqual(l2.cabeza, l2.cola);
verificarEstado(l2, ["X"], "Agregar al inicio en lista vacía");

// 5. Agregar al inicio en lista con 1 nodo
l2.agregarAlInicio("Y");
verificarEstado(l2, ["Y", "X"], "Agregar al inicio en lista con 1 nodo");

// 6. Agregar al inicio en lista con varios nodos
l2.agregarAlInicio("Z");
verificarEstado(l2, ["Z", "Y", "X"], "Agregar al inicio en lista con varios nodos");

console.log("Pruebas de MINI RETO 2 pasaron");