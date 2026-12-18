# Bitácora — Patitas Motor v0.1

---

## Día 1 · MiniReto 1

Para este primer minireto se implemento la skill de la AI dandome completa guia dandome unicamente la estructura base de esta bitacora para que tenga un orden mas visual pero todo su contenido a sido manual.

la dificultad fue entender el como recorrer el cilo while mostrando la informacion pero con ayuda de otros coders pude entender como hacerlo.

### 1. Diagrama de nodos y flechas

```
cabeza -> n1
dato: {fecha:"02/02", motivo:"Vacunación", veterinario:"Dra. Ríos", costo:85000}
siguiente: n2

n2 -> n3

dato:{fecha:"15/03", motivo:"Control de peso", veterinario:"Dr. Gómez",costo:40000}
siguiente: n3

n3 -> null
dato: {fecha:"20/05", motivo:"Limpieza Dental", veterinario:"Dra. Ríos",costo:150000}
siguiente: null

```
---

### 2. Predicción del recorrido (antes de ejecutar)

**Orden en que se imprimen las atenciones:**

cabeza = n1
cabeza -> n2 -> n3 -> fin

**Costo total esperado:**

275000

**Resultado real al ejecutar `node pruebas/nodos.js`:**

```
===== Historial de Lola =====
02/02 | Vacunación | Dra. Ríos | $85.000
15/03 | Control de peso | Dr. Gómez | $40.000
20/05 | Limpieza Dental | Dra. Ríos | $150.000

 ===== Costo total registrado =====
Total: $275.000

```

**¿Coincidió con mi predicción?**

Si, es logica basica

---

### 3. Experimento: el enlace perdido

**Cambio que hice a propósito:**

```js
n1.siguiente = null
```

#### 3.1 Diagrama: antes

```
cabeza = n1
cabeza -> n2 -> n3 -> fin
```

#### 3.2 Diagrama: después

```
cabeza = n1
cabeza -> fin
```

#### 3.3 Mi predicción

| Pregunta | Mi predicción |
|---|---|
| ¿Qué imprime el primer recorrido? | Se imprimen todos los valores existentes |
| ¿Qué total da el segundo recorrido? | Imprime unicamente el primer registro ya que al ingresar null despues de n1 el ciclo termina |
| ¿Qué pasa con `n2` y `n3`? | no se llegan a usar en el ciclo ya que no estan conectadas al mismo |

#### 3.4 Qué ocurrió realmente

```
===== Historial de Lola =====
02/02 | Vacunación | Dra. Ríos | $85.000

 ===== Costo total registrado =====
Total: $85.000

```

#### 3.5 Explicación: ¿qué pasa y por qué?

<!-- ¿Por qué el recorrido ya no llega a los demás nodos?
     ¿Los nodos siguen existiendo? ¿Qué relación tiene con la frase de la directora médica? -->

Porque se el reasigno a sigueite el valor a null

los nodos existen pero no pueden ser usados al romper la cadena con null, la relación con el problema de la directora es algo parecido ya que asignarle a n1.siguiente el valor de null es como si estuviera sacando el archivo n1 desconectando la demas información.

---

## Día 1 · MiniReto 2

En este minireto para la seccion de lista.js me guie de un compañero, me costo mucho entender el proceso mas que todo por el uso de asset pero logre entender su funcionamiento y utilidad.

### 1. Que sucede si empezamos con Agregar al FINAL

### A. Lista vacia (`tamanio === 0`)

**Estado Inicial:**

```
cabeza ──► null
cola   ──► null

```

**Proceso:**

1. Se crea `nuevoNodo` (con `siguiente = null`).

2. Como la lista está vacía, tanto el inicio como el fin son el mismo nodo.

**Referencias que cambian:**

* `this.cabeza = nuevoNodo`

* `this.cola = nuevoNodo`

* `this.tamanio++` (pasa a `1`)

**Estado Final:**

```
cabeza ──┐
         ▼
      [ N1 ] ──► null
         ▲
cola   ──┘

```


### B. Lista con un nodo (`tamanio === 1`)


**Estado Inicial:**

```
cabeza ──┐
         ▼
      [ N1 ] ──► null
         ▲
cola   ──┘

```

**Proceso:**

1. Se crea `nuevoNodo` (`N2`).

2. El nodo que actualmente es la `cola` (`N1`) debe apuntar hacia `N2`.

3. La referencia `cola` se actualiza para apuntar al nuevo último elemento (`N2`).

**Referencias que cambian:**

* `this.cola.siguiente = nuevoNodo` *(es decir, `N1.siguiente = N2`)*

* `this.cola = nuevoNodo`

* `this.tamanio++` (pasa a `2`)
  *(Nota: `this.cabeza` **no** cambia).*

**Estado Final:**

```
cabeza ──► [ N1 ] ──► [ N2 ] ──► null
                        ▲
cola   ─────────────────┘

```


### C. Lista con varios nodos (`tamanio > 1`)


**Estado Inicial:**

```
cabeza ──► [ N1 ] ──► [ N2 ] ──► null
                        ▲
cola   ─────────────────┘

```

**Proceso:**

1. Se crea `nuevoNodo` (`N3`).

2. Gracias al puntero `cola`, no es necesario recorrer la lista; enlazamos directamente desde `N2`.

3. Movemos `cola` al nuevo nodo `N3`.

**Referencias que cambian:**

* `this.cola.siguiente = nuevoNodo` *(es decir, `N2.siguiente = N3`)*

* `this.cola = nuevoNodo`

* `this.tamanio++` (pasa a `3`)
  *(Nota: `this.cabeza` y `N1.siguiente` **no** cambian).*

**Estado Final:**

```
cabeza ──► [ N1 ] ──► [ N2 ] ──► [ N3 ] ──► null
                                   ▲
cola   ────────────────────────────┘

```


## 2. Que sucede si empezamos con Agregar al INICIO

### A. Lista vacía (`tamanio === 0`)

**Estado Inicial:**

```
cabeza ──► null
cola   ──► null

```

**Proceso:**

1. Se crea `nuevoNodo` (`N1`).

2. Al estar vacía, el comportamiento es idéntico a agregar al final.

**Referencias que cambian:**

* `this.cabeza = nuevoNodo`

* `this.cola = nuevoNodo`

* `this.tamanio++` (pasa a `1`)

**Estado Final:**

```
cabeza ──┐
         ▼
      [ N1 ] ──► null
         ▲
cola   ──┘

```

### B. Lista con un nodo (`tamanio === 1`)

**Estado Inicial:**

```
cabeza ──┐
         ▼
      [ N1 ] ──► null
         ▲
cola   ──┘

```

**Proceso:**

1. Se crea `nuevoNodo` (`N0`).

2. El nuevo nodo debe apuntar a la antigua `cabeza` (`N1`) para no perder la referencia de la lista.

3. La `cabeza` se mueve hacia `N0`.

**Referencias que cambian:**

* `nuevoNodo.siguiente = this.cabeza` *(es decir, `N0.siguiente = N1`)*

* `this.cabeza = nuevoNodo`

* `this.tamanio++` (pasa a `2`)
  *(Nota: `this.cola` **no** cambia, sigue apuntando a `N1`).*

**Estado Final:**

```
cabeza ──► [ N0 ] ──► [ N1 ] ──► null
                        ▲
cola   ─────────────────┘

```

### C. Lista con varios nodos (`tamanio > 1`)

**Estado Inicial:**

```
cabeza ──► [ N1 ] ──► [ N2 ] ──► null
                        ▲
cola   ─────────────────┘

```

**Proceso:**

1. Se crea `nuevoNodo` (`N0`).

2. `N0.siguiente` apunta a `N1` (donde apunta `cabeza` actualmente).

3. `cabeza` se actualiza para apuntar a `N0`.

**Referencias que cambian:**

* `nuevoNodo.siguiente = this.cabeza` *(es decir, `N0.siguiente = N1`)*

* `this.cabeza = nuevoNodo`

* `this.tamanio++` (pasa a `3`)
  *(Nota: `this.cola` y los enlaces internos posteriores **no** cambian).*

**Estado Final:**

```
cabeza ──► [ N0 ] ──► [ N1 ] ──► [ N2 ] ──► null
                                   ▲
cola   ────────────────────────────┘

```

### Complejidad de la lista

agregarAlFinal, agregarAlInicio, estaVacia y obtenerTamanio son O(1). recorrer y aArreglo son O(n).

---

## MiniReto 3: corregir el historial

```
Eliminar la cabeza:      cabeza -> [A] -> [B] -> [C]     queda cabeza -> [B] -> [C]
Eliminar uno del medio:  [A] -> [B] -> [C]               queda [A] -> [C]
Eliminar la cola:        [A] -> [B] -> [C] (cola)        queda [A] -> [B] (cola) -> null
```

buscar, insertarDespuesDe y eliminar son O(n) en el peor caso. Eliminar la cola obliga a recorrer porque en una lista simple cada nodo solo conoce al siguiente, y para mover la cola necesito el penúltimo.

Probado en pruebas/lista.js: lista vacía, único nodo, cabeza, cola, dato inexistente e insertar después de la cola.

---

## MiniReto 4: historiales

Totales: Lola $275.000, Toby $265.000, Mía $280.000. La última vacunación se saca con buscar: la condición anota cada vacunación y devuelve false para seguir hasta el final.

| Operación | ListaEnlazada | Arreglo |
|---|---|---|
| Agregar al final | O(1) | O(1) amortizado |
| Agregar al inicio | O(1) | O(n) |
| Acceder a la atención k | O(k) | O(1) |
| Buscar | O(n) | O(n) |
| Eliminar la primera | O(1) | O(n) |

---

## MiniReto 5: la cola

```
encolar Lola, Toby, Mía:   frente -> [Lola] -> [Toby] -> [Mía] <- final
desencolar una vez:        frente -> [Toby] -> [Mía] <- final
```

Con 100.000 turnos (encolar y desencolar): la Cola tardó entre 2 y 22 ms en cinco intentos, y el arreglo con push y shift unos 735 ms.

| Operación | Cola | Arreglo |
|---|---|---|
| Encolar | O(1) | O(1) amortizado |
| Desencolar | O(1) | O(n) |
| Ver el frente | O(1) | O(1) |
| estaVacia y tamaño | O(1) | O(1) |

En la Cola todo es O(1) porque guarda referencias al frente y al final y un contador, así que nunca recorre los nodos. En el arreglo, push y leer una posición van directo.

La diferencia está en shift: al sacar el primero tiene que correr los demás. En la cola solo se mueve la referencia frente.

---

## MiniReto 6: urgencias

Cálculo a mano (consultas de 20 minutos)

| Orden | Mascota | Llegada | Atención | Espera | Por qué |
|---|---|---|---|---|---|
| 1 | Toby | 8:00 | 8:00 | 0 | es el único |
| 2 | Luna | 8:10 | 8:20 | 10 | urgencia antes que Max |
| 3 | Kira | 8:25 | 8:40 | 15 | urgencia |
| 4 | Rocky | 9:00 | 9:00 | 0 | urgencia que llega justo al quedar libre |
| 5 | Max | 8:05 | 9:20 | 75 | primer general en espera |
| 6 | Simón | 8:20 | 9:40 | 80 | |
| 7 | Nala | 8:40 | 10:00 | 80 | |

Promedio urgencias: (10 + 15 + 0) / 3 = 8,33 min. Generales: (0 + 75 + 80 + 80) / 4 = 58,75 min. Coincide con simulacion.js.

---

## MiniReto 7: deshacer y rehacer

La Pila la hice con nodos: apilar y desapilar son O(1) y reutilizo la clase Nodo.

El tope de cada pila es el elemento de la izquierda.

| Paso | Historial | Deshacer | Rehacer |
|---|---|---|---|
| agregar A | A | +A | vacía |
| agregar B | A, B | +B, +A | vacía |
| eliminar A | B | -A, +B, +A | vacía |
| deshacer | A, B | +B, +A | -A |
| deshacer | A | +A | +B, -A |
| rehacer | A, B | +B, +A | -A |
| agregar C | A, B, C | +C, +B, +A | vacía |
| rehacer | A, B, C | +C, +B, +A | vacía |

Error corregido: al deshacer una eliminación, la atención volvía al final (quedaba B, A). Ahora la acción guarda cuál iba antes y la devuelve a su sitio.

---

## MiniReto 8: recepción completa

En la simulación la atención de Kira se registra por error en Toby, se deshace y se registra en Kira. Quedan las siete atenciones en su historial. Con la sala vacía se muestra un aviso.

| Estructura | Principio | Uso | Operaciones principales |
|---|---|---|---|
| ListaEnlazada | secuencial | historiales | agregar O(1), buscar y eliminar O(n) |
| Cola | FIFO | sala de espera | encolar y desencolar O(1) |
| Pila | LIFO | deshacer y rehacer | apilar y desapilar O(1) |

---

## MiniReto 9: catálogo

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| contarServicios | sin subcategorías | cada subcategoría | suma |
| listarCatalogo | sin subcategorías | cada subcategoría, nivel + 1 | imprime con sangría |
| profundidad | sin subcategorías devuelve 1 | cada subcategoría | 1 + la mayor |

Con el catálogo original hay 9 servicios y 3 niveles. Al agregar Oftalmología dentro de Especializada quedan 10 y 4, sin cambiar las funciones. El servicio nuevo (Fondo de ojo) lo dejé en $160.000.

Pila de llamadas de contarServicios("Cirugías")

```
contar(Cirugías)          0 propios
  contar(Esterilización)  devuelve 2
  contar(Limpieza dental) devuelve 1
devuelve 0 + 2 + 1 = 3
```

---

## MiniReto 10: rutas y paquetes

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| buscarServicio | está aquí, o no hay más ramas (null) | cada subcategoría | primer resultado |
| rutaDeServicio | está aquí, o null | cada subcategoría | antepone el nombre |
| precioPaquete | sin subcategorías | suma recursiva | descuento una sola vez |
| serviciosEnRango | sin subcategorías | cada subcategoría | junta en un arreglo |

Pruebas

| Caso | buscarServicio | rutaDeServicio |
|---|---|---|
| Consulta general (primer nivel con servicios) | $60.000 | Patitas > Consultas > Consulta general |
| Fondo de ojo (el más profundo) | $160.000 | Patitas > Consultas > Especializada > Oftalmología > Fondo de ojo |
| Peluquería (no existe) | null | null |

precioPaquete: Consultas $495.000, Oftalmología $144.000, Cirugías $702.000 y una categoría vacía $0.

Entre 80.000 y 150.000 salen cinco: Consulta a domicilio, Dermatología, Cardiología, Con anestesia y Triple felina.

El error del descuento repetido: en Cirugías, si aplico el 10 % en cada llamada, Esterilización da 567.000 y Limpieza dental 135.000; la suma (702.000) vuelve a recibir el 10 % y queda en 631.800. Lo correcto es 780.000 - 10 % = 702.000.

---

## MiniReto 11: recursión sobre la lista

Las versiones recursivas dan lo mismo que las iterativas con Lola, Toby y Mía. imprimirAlReves no necesita arreglos: cada llamada espera a la siguiente antes de imprimir, así que la pila de llamadas guarda el camino de vuelta.

Con 100.000 atenciones, tamanioRecursivo lanza RangeError: Maximum call stack size exceeded. En mi prueba aguantó unos 9.300 nodos. Cada nodo deja una llamada abierta, o sea memoria O(n).

| Operación | Iterativa (tiempo / memoria) | Recursiva (tiempo / memoria) | Oficial |
|---|---|---|---|
| Tamaño | O(1) / O(1), usa el contador | O(n) / O(n) | contador |
| Costo total | O(n) / O(1) | O(n) / O(n) | iterativa |
| Buscar | O(n) / O(1) | O(n) / O(n) | iterativa |
| Imprimir al revés | necesitaría un arreglo, O(n) / O(n) | O(n) / O(n) | recursiva, solo para historiales cortos |

Las iterativas quedan como oficiales porque no se rompen con historiales largos.

---

## MiniReto 12: cierre

| MiniReto | Qué construí | Estructura y por qué |
|---|---|---|
| 1 | Nodo y recorrido | nodos enlazados, la base |
| 2 | ListaEnlazada | historial que crece sin moverse |
| 3 | buscar, insertar, eliminar | cambiar referencias sin correr datos |
| 4 | RegistroClinico | Map para llegar a cada mascota |
| 5 | Cola | atender en orden de llegada |
| 6 | urgencias | dos colas para la prioridad |
| 7 | deshacer y rehacer | pila, la última acción sale primero |
| 8 | simulación completa | todo integrado |
| 9 | catálogo | árbol con recursión |
| 10 | rutas y paquetes | recursión que devuelve valores |
| 11 | lista recursiva | comparar costo en memoria |
| 12 | demo, pruebas y README | entrega |
